'use strict';
const test=require('node:test');const assert=require('node:assert/strict');
const {permissionAllowed,originRole,chromeUserAgent}=require('../src/official-web/auth-policy.cjs');
test('Apple account frame storage is allowed only in the expected Apple TV/auth context',()=>{
 for(const permission of ['storage-access','top-level-storage-access'])assert.equal(permissionAllowed({permission,requestingOrigin:'https://idmsa.apple.com/appleauth/auth',topLevelUrl:'https://tv.apple.com/',embeddingOrigin:'https://tv.apple.com'}),true);
 for(const requestingOrigin of ['https://idmsa.apple.com.evil.example','http://idmsa.apple.com','https://name:secret@idmsa.apple.com','https://idmsa.apple.com:444/'])assert.equal(permissionAllowed({permission:'storage-access',requestingOrigin,topLevelUrl:'https://tv.apple.com/'}),false);
 assert.equal(permissionAllowed({permission:'storage-access',requestingOrigin:'https://idmsa.apple.com',topLevelUrl:'https://attacker.example',embeddingOrigin:'https://tv.apple.com'}),false);
 assert.equal(permissionAllowed({permission:'storage-access',requestingOrigin:'https://idmsa.apple.com',topLevelUrl:'https://tv.apple.com',embeddingOrigin:'https://attacker.example'}),false);
});
test('DRM and fullscreen stay restricted and unrelated permissions remain denied',()=>{
 assert.equal(permissionAllowed({permission:'mediaKeySystem',requestingOrigin:'https://tv.apple.com',topLevelUrl:'https://tv.apple.com'}),true);
 assert.equal(permissionAllowed({permission:'mediaKeySystem',requestingOrigin:'https://attacker.example',topLevelUrl:'https://tv.apple.com'}),false);
 assert.equal(permissionAllowed({permission:'media',requestingOrigin:'https://idmsa.apple.com',topLevelUrl:'https://tv.apple.com'}),false);
 assert.equal(permissionAllowed({permission:'clipboard-read',requestingOrigin:'https://idmsa.apple.com',topLevelUrl:'https://tv.apple.com'}),false);
});
test('compatibility UA remains Linux and origin diagnostics never preserve account strings',()=>{
 const ua=chromeUserAgent('152.0.7977.169');assert(ua.includes('Linux x86_64'));assert(ua.includes('Chrome/152.0.0.0'));assert(!ua.includes('Electron'));assert(!ua.includes('Windows'));
 assert.equal(originRole('https://idmsa.apple.com/account?email=PRIVATE_SENTINEL'),'APPLE_AUTH');assert.equal(originRole('https://PRIVATE_SENTINEL.example'),'OTHER');
});
