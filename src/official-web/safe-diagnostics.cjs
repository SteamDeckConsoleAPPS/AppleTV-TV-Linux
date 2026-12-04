'use strict';
const ORIGINS = Object.freeze({
 'https://tv.apple.com':'TV', 'https://idmsa.apple.com':'IDENTITY_AUTH',
 'https://appleid.apple.com':'IDENTITY_AUTH', 'https://account.apple.com':'IDENTITY_AUTH',
 'https://gsa-ws.apple.com':'IDENTITY_AUTH', 'https://auth.itunes.apple.com':'SERVICE_AUTH',
 'https://appleid.cdn-apple.com':'IDENTITY_ASSET', 'https://amp-account.tv.apple.com':'COMMERCE_ACCOUNT',
 'https://amp-account.itunes.apple.com':'COMMERCE_ACCOUNT', 'https://amsui.apple.com':'COMMERCE_UI',
 'https://buy.itunes.apple.com':'COMMERCE_SERVICE', 'https://p2-buy.itunes.apple.com':'COMMERCE_SERVICE',
 'https://buy.tv.apple.com':'COMMERCE_SERVICE', 'https://bag.itunes.apple.com':'BAG',
 'https://uts-api.itunes.apple.com':'MEDIAKIT_STATE', 'https://amp-api.media.apple.com':'MEDIAKIT_STATE',
 'https://amp-api.videos.apple.com':'MEDIAKIT_STATE'
});
const TYPES=new Set(['mainFrame','subFrame','stylesheet','script','image','font','object','xhr','ping','cspReport','media','webSocket','other']);
const ERRORS=new Set(['ERR_ABORTED','ERR_FAILED','ERR_TIMED_OUT','ERR_CONNECTION_TIMED_OUT','ERR_CONNECTION_CLOSED','ERR_CONNECTION_RESET','ERR_CONNECTION_REFUSED','ERR_NAME_NOT_RESOLVED','ERR_INTERNET_DISCONNECTED','ERR_NETWORK_CHANGED','ERR_BLOCKED_BY_CSP','ERR_BLOCKED_BY_CLIENT','ERR_BLOCKED_BY_RESPONSE','ERR_CERT_AUTHORITY_INVALID','ERR_CERT_DATE_INVALID','ERR_CERT_COMMON_NAME_INVALID','ERR_SSL_PROTOCOL_ERROR','ERR_TOO_MANY_REDIRECTS']);
function classify(value){try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port||!Object.hasOwn(ORIGINS,u.origin))return null;let category=ORIGINS[u.origin];if(category==='TV')category=u.pathname==='/includes/commerce/navigator'?'COMMERCE_FRAME':u.pathname.startsWith('/includes/commerce/')?'COMMERCE_RESOURCE':'PUBLIC_TV';
 if(u.origin==='https://idmsa.apple.com'){
  const paths={'/appleauth/auth/authorize/signin':'IDENTITY_SIGNIN_FRAME','/appleauth/auth/authorize':'IDENTITY_AUTHORIZE','/appleauth/auth/federate':'IDENTITY_FEDERATION','/appleauth/auth/signin/init':'IDENTITY_SRP_INIT','/appleauth/auth/signin/complete':'IDENTITY_SRP_COMPLETE','/appleauth/auth/signin':'IDENTITY_SIGNIN','/appleauth/auth/verify/trusteddevice/securitycode':'IDENTITY_DEVICE_VERIFICATION'};
  if(Object.hasOwn(paths,u.pathname))category=paths[u.pathname];
 }
 return{origin:u.origin,category};}catch{return null;}}
function pageRole(value){if(value==='about:blank')return'BLANK_POPUP';const row=classify(value);return row?row.category:'OTHER_ALLOWED_APPLE_PAGE';}
function errorEnum(value){if(typeof value!=='string')return'OTHER';const e=value.replace(/^net::/,'');return ERRORS.has(e)?e:'OTHER';}
function sanitizeUi(value){if(!value||typeof value!=='object')return{observationUnavailable:true};return{readyState:['loading','interactive','complete'].includes(value.readyState)?value.readyState:'unknown',signInVisible:value.signInVisible===true,unsupportedMessage:value.unsupportedMessage===true,authFramePresent:value.authFramePresent===true};}
function createDiagnostics(){
 const state={schemaVersion:1,events:[],droppedEvents:0,consoleSignals:{csp:0,cors:0},frameLoads:0,authFrameNavigations:0};const bins=new Map();const cap=n=>Math.min(1000000,n+1);
 function record(phase,details){const target=classify(details?.url);if(!target)return false;const resourceType=TYPES.has(details.resourceType)?details.resourceType:'other';if(target.category==='PUBLIC_TV'&&!['mainFrame','subFrame'].includes(resourceType))return false;if(!['started','completed','failed','response'].includes(phase))return false;const status=Number.isInteger(details.statusCode)&&details.statusCode>=100&&details.statusCode<=599?details.statusCode:0;const error=phase==='failed'?errorEnum(details.error):'NONE';const key=[target.origin,target.category,resourceType,phase,status,error].join('|');let row=bins.get(key);if(!row){if(bins.size>=128){state.droppedEvents=cap(state.droppedEvents);return false;}row={...target,resourceType,phase,status,error,count:0};bins.set(key,row);state.events.push(row);}row.count=cap(row.count);return true;}
 function consoleSignal(message){if(typeof message!=='string')return false;const text=message.slice(0,8192);let changed=false;if(/content security policy|violates.*(?:script-src|frame-src|connect-src)/i.test(text)){state.consoleSignals.csp=cap(state.consoleSignals.csp);changed=true;}if(/blocked by cors|cross-origin request blocked|access-control-allow-origin/i.test(text)){state.consoleSignals.cors=cap(state.consoleSignals.cors);changed=true;}return changed;}
 function frame(url){const row=classify(url);if(row?.category==='COMMERCE_FRAME')state.authFrameNavigations=cap(state.authFrameNavigations);}
 return{state,record,consoleSignal,frame};
}
function publicUiSnapshot(){
 const origin=location.origin;if(origin!=='https://tv.apple.com')return null;
 const visible=e=>e.getClientRects().length>0;
 return{readyState:document.readyState,signInVisible:[...document.querySelectorAll('button,a')].some(e=>/^(sign in|σύνδεση)$/i.test((e.textContent||'').trim())&&visible(e)),unsupportedMessage:/unsupported browser|browser is not supported/i.test(document.body?.innerText||''),authFramePresent:[...document.querySelectorAll('iframe')].some(f=>{try{const u=new URL(f.getAttribute('src')||'',location.href);return u.origin==='https://tv.apple.com'&&u.pathname==='/includes/commerce/navigator';}catch{return false;}})};
}
module.exports={classify,pageRole,errorEnum,sanitizeUi,createDiagnostics,publicUiSnapshot};
