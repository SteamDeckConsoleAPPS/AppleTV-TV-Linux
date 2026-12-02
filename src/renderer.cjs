'use strict';
// Independent Canvas2D adapter for selected Luna primitives. Original source and assets are supplied locally.
function installOriginalSplash(input){
 const canvas=document.getElementById('screen');canvas.width=innerWidth;canvas.height=innerHeight;
 const context=canvas.getContext('2d');const nativeImage=window.Image;
 const stats=window.__probe={format:'apple-tv-original-splash-proof-v1',renderer:'owned Canvas2D Luna subset',mainSha256:input.mainSha256,rootSet:0,drawImage:0,svgImages:0,frames:0,stage:'initializing',networkAllowed:false,bootstrapComplete:false,errors:[]};
 let root=null;
 class Color{constructor(...a){this.v=a.length===1?[...a[0].v]:a;}setAlpha(a){this.v[3]=a;}css(){return `rgba(${this.v[0]*255},${this.v[1]*255},${this.v[2]*255},${this.v[3]??1})`;}}
 class Style{constructor(){this.opacity=1;}setOpacity(v){this.opacity=v;}}
 class SvgRoot{constructor(view){this.view=view;this.paths=[];}path(path){const entry={path,color:new Color(1,1,1,1)};this.paths.push(entry);return {fill(c){entry.color=c;}};}setSize(w,h){this.width=w;this.height=h;}}
 class SvgImage{constructor(svg){this.svg=svg;stats.svgImages++;}}
 class AnimatedImage{constructor(frames,duration){this.frames=frames;this.duration=duration;}}
 class Image{static State={Idle:0,Loading:1,Ready:2,Error:3};constructor(name){this.name=name;this.state=0;this.element=new nativeImage();this.element.onload=()=>{this.state=2;this.onStateChanged?.({state:2});};this.element.onerror=()=>{this.state=3;this.onStateChanged?.({state:3});};}prefetch(){if(this.state!==0)return;this.state=1;const data=input.images[this.name];if(!data){this.state=3;return;}this.element.src=data;}getState(){return this.state;}}
 class DrawingContext{constructor(){this.commands=[];}beginDraw(){this.commands=[];}drawImage(image,rect,style){this.commands.push({op:'image',image,rect,style});stats.drawImage++;}drawDrawingContext(dc,offset){this.commands.push({op:'context',dc,offset});}endDraw(){}}
 const Application={WindowEvent:{Minimized:1,Maximized:2,Close:3},getUptime:()=>performance.now(),getDeviceProperties:()=>({dataPath:input.dataPath,platformSystem:'linux',platformArchitecture:input.arch}),getDisplayProperties:()=>({width:canvas.width,height:canvas.height}),setRoot(dc){root=dc;stats.rootSet++;stats.stage='original-splash-rooted';},mount(){throw Error('JETPACK_MOUNT_NOT_IMPLEMENTED');}};
 const luna={Application,Gfx:{DrawingContext,Image,Color,Style,SvgRoot,SvgImage,AnimatedImage}};
 function paint(dc){for(const c of dc.commands){context.save();if(c.op==='context'){context.translate(c.offset[0],c.offset[1]);paint(c.dc);}else{
  const [x,y,w,h]=c.rect;context.globalAlpha=c.style?.opacity??1;let im=c.image;if(im instanceof AnimatedImage)im=im.frames[Math.floor(performance.now()/im.duration)%im.frames.length];
  if(im instanceof Image&&im.state===2)context.drawImage(im.element,x,y,w,h);
  else if(im instanceof SvgImage){context.translate(x,y);context.scale(w/im.svg.view[2],h/im.svg.view[3]);for(const p of im.svg.paths){context.fillStyle=p.color.css();context.fill(new Path2D(p.path));}}
 }context.restore();}}
 let previous=performance.now();function frame(time){if(root){context.clearRect(0,0,canvas.width,canvas.height);paint(root);}const ft=time-previous;previous=time;try{Application.onFrame?.({time,frametime:ft});}catch(e){stats.errors.push(String(e.message));}stats.frames++;requestAnimationFrame(frame);}requestAnimationFrame(frame);
 const fsFacade={existsSync(){return false;},readFileSync(){throw Error('PRIVATE_FILE_NOT_PRESENT');},promises:{readFile:async()=>{throw Error('PRIVATE_FILE_NOT_PRESENT');},unlink:async()=>{throw Error('PRIVATE_FILE_NOT_PRESENT');},writeFile:async()=>{throw Error('PROBE_WRITES_BLOCKED');}}};
 const netFacade={request(){throw Error('PROBE_NETWORK_BLOCKED');}};
 const localRequire=name=>{if(name==='luna')return luna;if(name==='fs')return fsFacade;if(name==='http'||name==='https')return netFacade;if(name==='path')return {join:(...parts)=>parts.join('/')};if(name==='buffer')return {Buffer:{from:x=>new Uint8Array(x)}};if(name==='./bootstrap'){stats.stage='original-splash-bootstrap-native-gap';stats.errors.push('BOOTSTRAP_NATIVE_RUNTIME_NOT_IMPLEMENTED');throw Error('BOOTSTRAP_NATIVE_RUNTIME_NOT_IMPLEMENTED');}throw Error('MODULE_NOT_ALLOWED');};
 const targetConsole={log(){},warn(){},error(){stats.errors.push('ORIGINAL_BOOTSTRAP_REPORTED_ERROR');}};
 try{new Function('require','exports','__dirname','global','console',input.source)(localRequire,{},input.resourcePath,window,targetConsole);stats.mainEvaluated=true;}catch(e){stats.errors.push(String(e.message));}
}
module.exports={installOriginalSplash};
