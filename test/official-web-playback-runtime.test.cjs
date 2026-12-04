'use strict';
const test=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');
const {preparePlaybackRuntime}=require('../src/official-web/playback-runtime.cjs');
const tokenA='00000000-0000-4000-8000-000000000001',tokenB='00000000-0000-4000-8000-000000000002';
test('a newly installed Linux CDM needs a distinct process before reporting readiness',async t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'apple-tv-component-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const components={WIDEVINE_CDM_ID:'component',whenReady:async()=>{},status:()=>({component:{version:'4.10.3112.0'}})};
 const first=await preparePlaybackRuntime({components,configDir:root,runtimeVersion:'44.10.1',pid:100,processToken:tokenA});assert.equal(first.status,'restart-required');
 const second=await preparePlaybackRuntime({components,configDir:root,runtimeVersion:'44.10.1',pid:101,processToken:tokenB});assert.equal(second.status,'ready');
 assert.equal(fs.statSync(path.join(root,'playback-runtime.json')).mode&0o777,0o600);
});
test('invalid components and symlinked state cannot manufacture DRM readiness',async t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'apple-tv-component-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const missing=await preparePlaybackRuntime({components:null,configDir:root,runtimeVersion:'44.10.1'});assert.equal(missing.code,'PLAYBACK_RUNTIME_UNAVAILABLE');
 fs.writeFileSync(path.join(root,'other'),'{}',{mode:0o600});fs.symlinkSync(path.join(root,'other'),path.join(root,'playback-runtime.json'));
 let called=false;const components={WIDEVINE_CDM_ID:'component',whenReady:async()=>{called=true;},status:()=>({component:{version:'4.10.3112.0'}})};
 const result=await preparePlaybackRuntime({components,configDir:root,runtimeVersion:'44.10.1'});assert.equal(result.code,'PLAYBACK_STATE_INVALID');assert.equal(called,false);
});
