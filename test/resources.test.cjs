'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const {verifyResource,loadResources,SUPPORTED}=require('../src/resources.cjs');
test('accepts an exact bounded resource without changing bytes',()=>{
 const b=Buffer.from('owned offline fixture');
 assert.equal(verifyResource(b,{maximum:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex')}),b);
});
test('rejects changed source identity',()=>{
 assert.throws(()=>verifyResource(Buffer.from('other'),{maximum:20,sha256:'0'.repeat(64)}),/RESOURCE_IDENTITY_UNSUPPORTED/);
});
test('rejects resources above their independent byte allowance',()=>{
 assert.throws(()=>verifyResource(Buffer.alloc(8),{maximum:7,sha256:'0'.repeat(64)}),/RESOURCE_SIZE_INVALID/);
});
test('requires an explicit absolute local resource directory',()=>{
 assert.throws(()=>loadResources('relative/res'),/ABSOLUTE_RESOURCE_DIRECTORY_REQUIRED/);
});
test('supported manifest does not include credentials, media, native executable or archive',()=>{
 assert.deepEqual(Object.keys(SUPPORTED),['main.js','Assets/Splash/3PTV_TV_Outro_720.png','Assets/Splash/3PTV_TV_Outro.png']);
});
