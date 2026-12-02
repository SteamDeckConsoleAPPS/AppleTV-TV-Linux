'use strict';
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const SUPPORTED=Object.freeze({
 'main.js':{maximum:131072,sha256:'d9c95106c263090df8b893d34f8c8f261b52d722bf7fd63923e9ed38b31be9c8'},
 'Assets/Splash/3PTV_TV_Outro_720.png':{maximum:1048576,sha256:'93c965cd8e34d013384a6b9bfb2a27678538dc02549b06c16bf5a08bb82549fe'},
 'Assets/Splash/3PTV_TV_Outro.png':{maximum:1048576,sha256:'69bef1f96fc54db708846ca5febc20708426f7464d2bcabbbdee036217eeb82d'}
});
function verifyResource(raw,expected){
 if(!Buffer.isBuffer(raw)||raw.length>expected.maximum)throw Error('RESOURCE_SIZE_INVALID');
 if(crypto.createHash('sha256').update(raw).digest('hex')!==expected.sha256)throw Error('RESOURCE_IDENTITY_UNSUPPORTED');
 return raw;
}
function loadResources(directory){
 if(!path.isAbsolute(directory))throw Error('ABSOLUTE_RESOURCE_DIRECTORY_REQUIRED');
 const loaded={};
 for(const [name,expected]of Object.entries(SUPPORTED)){
  const file=path.join(directory,name);const st=fs.statSync(file);
  if(!st.isFile()||st.size>expected.maximum)throw Error('RESOURCE_SIZE_INVALID');
  loaded[name]=verifyResource(fs.readFileSync(file),expected);
 }
 return {source:loaded['main.js'].toString('utf8'),mainSha256:SUPPORTED['main.js'].sha256,
  images:Object.fromEntries(Object.entries(loaded).filter(([name])=>name!=='main.js').map(([name,data])=>[name,'data:image/png;base64,'+data.toString('base64')]))};
}
module.exports={SUPPORTED,verifyResource,loadResources};
