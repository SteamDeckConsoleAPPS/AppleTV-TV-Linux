'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {renderWelcomeScene}=require('../src/welcome-canvas.cjs');
function harness(){
 const operations=[],stack=[],context={globalAlpha:1};
 for(const name of ['translate','beginPath','rect','clip','fillText','fillRect','drawImage'])context[name]=(...args)=>operations.push({name,args,alpha:context.globalAlpha,font:context.font});
 context.save=()=>stack.push({alpha:context.globalAlpha});context.restore=()=>{context.globalAlpha=stack.pop().alpha;};
 context.createLinearGradient=(...args)=>{operations.push({name:'gradient',args});return{addColorStop:(...args)=>operations.push({name:'stop',args})};};
 const globals={document:global.document,window:global.window,Image:global.Image,FontFace:global.FontFace};
 const canvas={getContext:()=>context};
 global.document={querySelector:()=>canvas,fonts:{add(){}}};global.window={};
 global.Image=class{async decode(){}};global.FontFace=class{async load(){return this;}};
 return{operations,canvas,close(){for(const[k,v]of Object.entries(globals))if(v===undefined)delete global[k];else global[k]=v;}};
}
function input(contexts){return{scene:{scope:'Owned offline test; no original resources',dimensions:[1280,720],root:{dc:0},contexts},fonts:{},images:{}};}
test('nested composition preserves translation, clipping and parent opacity for original text commands',async()=>{
 const h=harness();try{
  const text={type:'text',format:{size:42.5,weight:'Bold',color:{rgba:[1,1,1,1]}},lines:[{text:'Owned text fixture',bounds:{x:2,y:3},ascent:40}]};
  await renderWelcomeScene(input([{commands:[{op:'drawDrawingContext',args:[{dc:1},[60,100],0.5]}]},{commands:[{op:'drawDrawingContext',args:[{dc:2},[0,20],[0,0,500,200]]}]},{commands:[{op:'drawText',args:[text,[4,5]]}]}]));
  assert.deepEqual(h.operations.filter(o=>o.name==='translate').map(o=>o.args),[[60,100],[0,20],[4,5]]);
  assert.ok(h.operations.some(o=>o.name==='clip'));
  const draw=h.operations.find(o=>o.name==='fillText');assert.equal(draw.alpha,0.5);assert.deepEqual(draw.args,['Owned text fixture',2,43]);assert.equal(draw.font,'700 42.5px PrivateSFHello');
  assert.equal(global.window.__probe.done,true);assert.equal(global.window.__probe.accountActions,false);
 }finally{h.close();}
});
test('gradient vector and stops are taken from the supplied original drawing command',async()=>{
 const h=harness();try{
  await renderWelcomeScene(input([{commands:[{op:'drawGradient',args:[{stops:[{offset:0,color:{rgba:[0,0,0,0]}},{offset:1,color:{rgba:[0,0,0,1]}}]},{x:500,y:100},{x:200,y:500},{x:0,y:0,w:1280,h:720},{values:{setOpacity:[0.95]}}]}]}]));
  assert.deepEqual(h.operations.find(o=>o.name==='gradient').args,[500,100,200,500]);assert.equal(h.operations.find(o=>o.name==='fillRect').alpha,0.95);assert.equal(h.operations.filter(o=>o.name==='stop').length,2);
 }finally{h.close();}
});
test('unknown drawing operations stop instead of creating replacement UI',async()=>{
 const h=harness();try{await assert.rejects(renderWelcomeScene(input([{commands:[{op:'unsupported',args:[]}]}])),/DRAWING_OPERATION_NOT_IMPLEMENTED/);assert.notEqual(global.window.__probe.done,true);}finally{h.close();}
});
test('declared raster image without a supplied local image is rejected',async()=>{
 const h=harness();try{await assert.rejects(renderWelcomeScene(input([{commands:[{op:'drawImage',args:[{type:'image',url:'https://example.invalid/image'},[0,0,10,10]]}]}])),/DECLARED_IMAGE_NOT_AVAILABLE/);}finally{h.close();}
});
test('SVG external or executable content is rejected before image decoding',async()=>{
 const h=harness();try{await assert.rejects(renderWelcomeScene(input([{commands:[{op:'drawImage',args:[{type:'svg',svg:{source:'<svg><script>1</script></svg>'}},[0,0,10,10]]}]}])),/SVG_EXTERNAL_OR_EXECUTABLE_CONTENT/);}finally{h.close();}
});
