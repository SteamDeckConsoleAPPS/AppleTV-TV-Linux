'use strict';
const TV='https://tv.apple.com';
const AUTH=new Set(['https://idmsa.apple.com','https://appleid.apple.com','https://account.apple.com','https://activate.apple.com','https://auth.tv.apple.com']);
function origin(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port?u.origin:null;}catch{return null;}}
function originRole(value){const o=origin(value);return o===TV?'TV':AUTH.has(o)?'APPLE_AUTH':'OTHER';}
function permissionAllowed({permission,requestingOrigin,topLevelUrl,embeddingOrigin}){
 const requesting=origin(requestingOrigin),top=origin(topLevelUrl),embedding=embeddingOrigin?origin(embeddingOrigin):null;
 if(['mediaKeySystem','fullscreen'].includes(permission))return requesting===TV&&top===TV;
 if(!['storage-access','top-level-storage-access'].includes(permission))return false;
 return AUTH.has(requesting)&&(top===TV||AUTH.has(top))&&(!embeddingOrigin||embedding===TV||AUTH.has(embedding));
}
function chromeUserAgent(chromeVersion){const major=/^\d+/.exec(chromeVersion)?.[0];if(!major)throw Error('CHROME_VERSION_UNAVAILABLE');return `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${major}.0.0.0 Safari/537.36`;}
module.exports={permissionAllowed,originRole,chromeUserAgent};
