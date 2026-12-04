import hashlib,os,resource,signal,subprocess,sys,json
from pathlib import Path

def supervise(command,env):
    child=None
    interrupted=None
    previous={}

    def forward(signum,_frame):
        nonlocal interrupted
        interrupted=signum
        if child is not None and child.poll() is None:
            try: os.killpg(child.pid,signum)
            except ProcessLookupError: pass

    for signum in (signal.SIGINT,signal.SIGTERM):
        previous[signum]=signal.signal(signum,forward)
    try:
        for attempt in range(2):
            if interrupted is not None: return 128+interrupted
            child=subprocess.Popen(command,env=env,start_new_session=True)
            try:
                while True:
                    try:
                        result=child.wait(timeout=0.25)
                        break
                    except subprocess.TimeoutExpired:
                        if interrupted is None: continue
                        try: os.killpg(child.pid,signal.SIGTERM)
                        except ProcessLookupError: pass
                        try: result=child.wait(timeout=8)
                        except subprocess.TimeoutExpired:
                            try: os.killpg(child.pid,signal.SIGKILL)
                            except ProcessLookupError: pass
                            result=child.wait()
                        break
            finally:
                # The runtime and its helpers belong to this owned process group.
                try: os.killpg(child.pid,signal.SIGTERM)
                except ProcessLookupError: pass
            if interrupted is not None: return 128+interrupted
            if result!=75 or attempt: return result if result>=0 else 128-result
        return 75
    finally:
        if child is not None and child.poll() is None:
            try: os.killpg(child.pid,signal.SIGTERM)
            except ProcessLookupError: pass
            try: child.wait(timeout=8)
            except subprocess.TimeoutExpired:
                try: os.killpg(child.pid,signal.SIGKILL)
                except ProcessLookupError: pass
                child.wait()
        for signum,handler in previous.items(): signal.signal(signum,handler)

def main():
    resource.setrlimit(resource.RLIMIT_CORE,(0,0))
    os.umask(0o077)
    base=Path(__file__).resolve().parent
    configured=os.environ.get('APPLE_TV_ELECTRON_PATH')
    if not configured or not Path(configured).is_absolute():
        raise SystemExit('APPLE_TV_ELECTRON_PATH_REQUIRED')
    runtime=Path(configured)
    spec=json.loads((base/'official-web-runtime.json').read_text())
    with runtime.open('rb') as binary:
        digest=hashlib.file_digest(binary,'sha256').hexdigest()
    if digest!=spec['executableSha256'] or (runtime.parent/'version').read_text().strip()!=spec['version']:
        raise SystemExit('RUNTIME_IDENTITY_MISMATCH')
    with (runtime.parent/'libffmpeg.so').open('rb') as binary:
        if hashlib.file_digest(binary,'sha256').hexdigest()!=spec['ffmpegSha256']:
            raise SystemExit('RUNTIME_IDENTITY_MISMATCH')
    if sys.argv[1:]==['--check']:
        print('RUNTIME_IDENTITY_VERIFIED');return 0
    if sys.argv[1:]:raise SystemExit('ARGUMENT_INVALID')
    config=Path(os.environ.get('XDG_CONFIG_HOME',str(Path.home()/'.config')))
    if not config.is_absolute():raise SystemExit('ABSOLUTE_CONFIG_ROOT_REQUIRED')
    profile=config/'apple-tv-linux-research'/'official-web'
    profile.mkdir(mode=0o700,parents=True,exist_ok=True)
    env={key:os.environ[key] for key in ['PATH','HOME','LANG','LC_ALL','TZ','DISPLAY','XAUTHORITY','WAYLAND_DISPLAY','XDG_RUNTIME_DIR','DBUS_SESSION_BUS_ADDRESS','PULSE_SERVER','PIPEWIRE_REMOTE','XDG_SESSION_TYPE','XDG_CURRENT_DESKTOP','CHROME_DEVEL_SANDBOX'] if key in os.environ}
    for key in ['ELECTRON_RUN_AS_NODE','NODE_OPTIONS','LD_PRELOAD','LD_LIBRARY_PATH']:
        env.pop(key,None)
    helper_value=env.get('CHROME_DEVEL_SANDBOX')
    if not helper_value and Path('/opt/google/chrome/chrome-sandbox').is_file():
        helper_value='/opt/google/chrome/chrome-sandbox'
    if helper_value:
        helper=Path(helper_value);st=helper.lstat()
        if not helper.is_absolute() or not helper.is_file() or helper.is_symlink() or st.st_uid!=0 or st.st_mode & 0o7777 != 0o4755:
            raise SystemExit('EXISTING_ADMINISTRATOR_SANDBOX_HELPER_REQUIRED')
        env['CHROME_DEVEL_SANDBOX']=str(helper)
    env['APPLE_TV_WEB_PROFILE']=str(profile)
    backend='x11' if env.get('DISPLAY') else 'wayland' if env.get('WAYLAND_DISPLAY') and env.get('XDG_RUNTIME_DIR') else None
    if not backend:raise SystemExit('DISPLAY_UNAVAILABLE')
    return supervise([str(runtime),str(base.parent/'src/main.cjs'),'--official-web','--ozone-platform='+backend],env)

if __name__=='__main__': raise SystemExit(main())
