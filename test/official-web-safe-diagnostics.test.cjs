'use strict';
const test=require('node:test');const assert=require('node:assert/strict');
const {classify,errorEnum,sanitizeUi,createDiagnostics}=require('../src/official-web/safe-diagnostics.cjs');
test('only fixed public Apple origins and enums survive classification',()=>{
 assert.equal(classify('https://tv.apple.com.evil.example/includes/commerce/navigator'),null);
 assert.equal(classify('https://test:secret@tv.apple.com/'),null);
 assert.equal(classify('http://tv.apple.com/'),null);
 assert.deepEqual(classify('https://tv.apple.com/includes/commerce/navigator?token=PRIVATE_SENTINEL'),{origin:'https://tv.apple.com',category:'COMMERCE_FRAME'});
 assert.equal(errorEnum('net::ERR_BLOCKED_BY_CSP'),'ERR_BLOCKED_BY_CSP');assert.equal(errorEnum('PRIVATE_SENTINEL'),'OTHER');
});
test('diagnostics discard URLs, queries, bodies, headers, raw console and account strings',()=>{
 const d=createDiagnostics();const secret='PRIVATE_SENTINEL';
 d.record('failed',{url:'https://idmsa.apple.com/auth/'+secret+'?email='+secret,resourceType:'xhr',statusCode:403,error:secret,headers:{cookie:secret},body:secret});
 d.consoleSignal('Content Security Policy blocks '+secret);d.consoleSignal('Blocked by CORS '+secret);
 d.frame('https://tv.apple.com/includes/commerce/navigator?code='+secret);
 assert.equal(JSON.stringify(d.state).includes(secret),false);assert.equal(d.state.events.length,1);
 assert.deepEqual(d.state.consoleSignals,{csp:1,cors:1});assert.equal(d.state.authFrameNavigations,1);
 assert.deepEqual(Object.keys(d.state.events[0]).sort(),['category','count','error','origin','phase','resourceType','status']);
});
test('event storage and counts are bounded; public assets ignored',()=>{
 const d=createDiagnostics();for(let statusCode=100;statusCode<500;statusCode++)d.record('response',{url:'https://idmsa.apple.com/',resourceType:'xhr',statusCode});
 assert.equal(d.state.events.length,128);assert.equal(d.state.droppedEvents,272);
 assert.equal(d.record('response',{url:'https://tv.apple.com/account-value',resourceType:'image'}),false);
 d.state.events[0].count=1000000;d.record('response',{url:'https://idmsa.apple.com/',resourceType:'xhr',statusCode:100});assert.equal(d.state.events[0].count,1000000);
});
test('UI snapshot sanitizer retains only readiness booleans and fixed enum',()=>{
 assert.deepEqual(sanitizeUi({readyState:'complete',signInVisible:true,authFramePresent:true,unsupportedMessage:false,email:'PRIVATE_SENTINEL',title:'PRIVATE_SENTINEL'}),{readyState:'complete',signInVisible:true,unsupportedMessage:false,authFramePresent:true});
 assert.deepEqual(sanitizeUi(null),{observationUnavailable:true});assert.equal(sanitizeUi({readyState:'PRIVATE_SENTINEL'}).readyState,'unknown');
});
test('auth stages are fixed enums and never retain suffixes, parameters or account values',()=>{
 assert.deepEqual(classify('https://idmsa.apple.com/appleauth/auth/federate?email=PRIVATE_SENTINEL'),{origin:'https://idmsa.apple.com',category:'IDENTITY_FEDERATION'});
 assert.deepEqual(classify('https://idmsa.apple.com/appleauth/auth/signin/init?account=PRIVATE_SENTINEL'),{origin:'https://idmsa.apple.com',category:'IDENTITY_SRP_INIT'});
 assert.deepEqual(classify('https://idmsa.apple.com/appleauth/auth/PRIVATE_SENTINEL'),{origin:'https://idmsa.apple.com',category:'IDENTITY_AUTH'});
});
