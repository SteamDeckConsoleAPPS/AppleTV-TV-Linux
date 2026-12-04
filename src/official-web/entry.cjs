'use strict';
const {app, BrowserWindow, session, components} = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {appleNavigation} = require('./navigation.cjs');
const {createDiagnostics, pageRole, sanitizeUi, publicUiSnapshot} = require('./safe-diagnostics.cjs');
const {permissionAllowed,originRole,chromeUserAgent}=require('./auth-policy.cjs');
const {preparePlaybackRuntime} = require('./playback-runtime.cjs');
process.umask(0o077);
app.enableSandbox();
app.setName('Apple TV — official web sign-in test');
const userAgent=chromeUserAgent(process.versions.chrome);app.userAgentFallback=userAgent;
const configRoot=process.env.XDG_CONFIG_HOME&&path.isAbsolute(process.env.XDG_CONFIG_HOME)?process.env.XDG_CONFIG_HOME:path.join(os.homedir(),'.config');
const researchRoot=path.join(configRoot,'apple-tv-linux-research');
const profile=process.env.APPLE_TV_WEB_PROFILE||path.join(researchRoot,'official-web');
if (!profile || !path.isAbsolute(profile)) throw Error('EXPLICIT_PRIVATE_PROFILE_REQUIRED');
fs.mkdirSync(profile, {recursive:true, mode:0o700});
const profileStat = fs.lstatSync(profile);
if (!profileStat.isDirectory() || profileStat.isSymbolicLink() || profileStat.uid !== process.getuid() || profileStat.mode & 0o077)
  throw Error('PROFILE_PERMISSIONS_INVALID');
app.setPath('userData', profile);
app.setPath('crashDumps', path.join(profile, 'crashes'));
app.commandLine.appendSwitch('disable-logging');
app.commandLine.appendSwitch('log-level', '3');
const status = {schemaVersion:1, purpose:'official public web authentication experiment',
  originalNativeTvUi:false, nativeTvSessionAcquired:false, accountCopied:false,
  automaticCredentials:false, automaticAccountInput:false, timedClose:false,
  stage:'starting', popupCount:0, mainLoads:0, rendererCrashes:0};
fs.mkdirSync(researchRoot,{recursive:true,mode:0o700});
const statusFile = path.join(researchRoot, 'official-web-status.json');
function save() { try { fs.writeFileSync(statusFile, JSON.stringify(status, null, 2)+'\n', {mode:0o600}); } catch {} }
const diagnostics=createDiagnostics(); status.network=diagnostics.state;
status.authentication='UNCONFIRMED'; status.pages=[];
status.clientCompatibility={profile:'platform-accurate-chrome-linux',chromeMajor:process.versions.chrome.split('.')[0],webSecurityDisabled:false};
const windows = new Set();
function protect(window, role='popup') {
  windows.add(window);
  const contents = window.webContents;
  const title=role==='main'?'Apple TV — official web sign-in test':'Apple Account — official sign-in popup';
  window.setTitle(title);
  window.on('page-title-updated', event=>{event.preventDefault();if(!window.isDestroyed())window.setTitle(title);});
  const page={role,pageRole:'STARTING',loads:0,inPageNavigations:0,closed:false};
  if(status.pages.length<8)status.pages.push(page);
  let observations=0,observing=false;
  async function observe(){
    if(observing||observations>=150||contents.isDestroyed())return;observing=true;observations++;
    try{page.pageRole=pageRole(contents.getURL());if(role==='main'&&contents.getURL().startsWith('https://tv.apple.com/')){
      const value=await contents.executeJavaScript('('+publicUiSnapshot.toString()+')()');
      if(!contents.isDestroyed()){status.publicUi=sanitizeUi(value);status.publicUiObservations=observations;}
    }}catch{page.observationUnavailable=true;}finally{observing=false;save();}
  }
  contents.on('did-finish-load',()=>{page.loads=Math.min(1000000,page.loads+1);if(role==='main'&&contents.getURL().startsWith('https://tv.apple.com/')){status.mainLoads++;status.stage='official-web-page-loaded';}observe();});
  contents.on('did-navigate-in-page',()=>{page.inPageNavigations=Math.min(1000000,page.inPageNavigations+1);observe();});
  contents.on('did-frame-navigate',(_event,url)=>{diagnostics.frame(url);save();});
  contents.on('did-frame-finish-load',()=>{diagnostics.state.frameLoads=Math.min(1000000,diagnostics.state.frameLoads+1);save();});
  const observer=setInterval(()=>{if(observations>=150)clearInterval(observer);else observe();},2000);observer.unref();
  window.once('closed',()=>{clearInterval(observer);page.closed=true;save();});
  for (const event of ['will-navigate','will-redirect']) contents.on(event, (e, url) => {
    if (!appleNavigation(url)) e.preventDefault();
  });
  contents.on('will-attach-webview', event => event.preventDefault());
  contents.setWindowOpenHandler(({url}) => appleNavigation(url, {blankPopup:true}) ? {
    action:'allow', overrideBrowserWindowOptions:{x:110,y:100,width:850,height:780,autoHideMenuBar:true,
      webPreferences:{session:contents.session,sandbox:true,contextIsolation:true,nodeIntegration:false,webviewTag:false,devTools:false}}
  } : {action:'deny'});
  contents.on('did-create-window', popup => {status.popupCount++;save();protect(popup);});
  contents.on('console-message', event => {if(diagnostics.consoleSignal(event.message))save();event.preventDefault();});
  contents.on('render-process-gone', () => {status.rendererCrashes++;save();});
  contents.on('before-input-event', (event,input) => {
    if (input.type==='keyDown' && input.key==='F11' && !window.isDestroyed()) {
      event.preventDefault();window.setFullScreen(!window.isFullScreen());
    }
  });
  window.setMenu(null);
  window.on('closed', () => windows.delete(window));
}
app.whenReady().then(async () => {
  const isolated = session.fromPartition('persist:apple-web-auth-test');
  isolated.setUserAgent(userAgent);session.defaultSession.setUserAgent(userAgent);
  const permission = (contents,name,requestingOrigin,details={}) => {
    const topLevelUrl=contents&&!contents.isDestroyed()?contents.getURL():'';
    const requestor=requestingOrigin||details.requestingUrl||topLevelUrl;
    const allowed=permissionAllowed({permission:name,requestingOrigin:requestor,topLevelUrl,embeddingOrigin:details.embeddingOrigin});
    if(['storage-access','top-level-storage-access'].includes(name)) {
      status.storagePermissionChecks ??= {'storage-access':0,'top-level-storage-access':0};
      status.storagePermissionChecks[name]=Math.min(1000000,status.storagePermissionChecks[name]+1);save();
      status.storagePermissionDecisions??=[];
      if(status.storagePermissionDecisions.length<32)status.storagePermissionDecisions.push({permission:name,allowed,requestor:originRole(requestor),embedding:originRole(details.embeddingOrigin||topLevelUrl)});
      save();
    }
    return allowed;
  };
  isolated.setPermissionCheckHandler((contents,name,origin,details) => permission(contents,name,origin,details));
  isolated.setPermissionRequestHandler((contents,name,done,details) => done(permission(contents,name,details?.requestingUrl,details)));
  isolated.on('will-download', event => event.preventDefault());
  const filter={urls:['https://*.apple.com/*','https://apple.com/*','https://appleid.cdn-apple.com/*']};
  isolated.webRequest.onBeforeRequest(filter,(details,callback)=>{try{if(diagnostics.record('started',details))save();}finally{callback({});}});
  isolated.webRequest.onResponseStarted(filter,details=>{if(diagnostics.record('response',details))save();});
  isolated.webRequest.onCompleted(filter,details=>{if(diagnostics.record('completed',details))save();});
  isolated.webRequest.onErrorOccurred(filter,details=>{if(diagnostics.record('failed',details))save();});
  const window = new BrowserWindow({x:80,y:80,width:1280,height:800,minWidth:800,minHeight:600,
    title:'Apple TV — official web sign-in test',backgroundColor:'#101010',autoHideMenuBar:true,
    webPreferences:{session:isolated,sandbox:true,contextIsolation:true,nodeIntegration:false,webviewTag:false,devTools:false}});
  protect(window,'main');
  await window.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent('<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><title>Apple TV — official web sign-in test</title><style>body{margin:0;background:#101010;color:white;font:22px sans-serif;display:grid;place-items:center;height:100vh}</style><p>Preparing Apple TV…</p>'));
  const ready = await preparePlaybackRuntime({components, configDir:profile, runtimeVersion:process.versions.electron,
    onProgress:code=>{status.stage=code;save();}});
  status.components = {status:ready.status,code:ready.code};save();
  if (ready.status==='restart-required') {app.exit(75);return;}
  if (ready.status!=='ready') {status.stage='component-unavailable';save();app.exit(78);return;}
  await window.loadURL('https://tv.apple.com/',{userAgent});
}).catch(()=>{status.stage='web-host-start-failed';save();app.exit(1);});
app.on('window-all-closed',()=>app.quit());
for (const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>app.quit());
app.on('quit',(_event,code)=>{status.exitCode=code;save();});
save();
