'use strict';
// Independent renderer for recorded original Luna drawing instructions. No original UI code or assets are included.
async function renderWelcomeScene(input){
 const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
 canvas.width=input.scene.dimensions[0];canvas.height=input.scene.dimensions[1];
 const stats=window.__probe={scope:input.scene.scope,source:'Original WelcomeScreenPage constructor, layout and drawing operations',draws:0,images:0,text:0,gradients:0,done:false,accountActions:false,mediaRequests:false};
 const faces=[];
 for(const [weight,source]of Object.entries(input.fonts)){
  const face=new FontFace('PrivateSFHello','url('+source+')',{weight});faces.push(face.load().then(f=>document.fonts.add(f)));
 }
 await Promise.all(faces);
 const images=new Map();
 function color(c){const v=c?.rgba||[1,1,1,1];return`rgba(${v[0]*255},${v[1]*255},${v[2]*255},${v[3]??1})`;}
 async function prepare(v){
  if(v?.type==='image'){
   const data=input.images[v.url];if(!data)throw Error('DECLARED_IMAGE_NOT_AVAILABLE');
   if(!images.has(v.url)){const im=new Image();im.src=data;await im.decode();images.set(v.url,im);}
  }else if(v?.type==='svg'){
   const key=JSON.stringify(v.svg);if(images.has(key))return;
   const svg=v.svg;
   let xml=svg.source;
   if(xml){
    if(/<script|\bon\w+\s*=|(?:href|url)\s*[:=(]/i.test(xml))throw Error('SVG_EXTERNAL_OR_EXECUTABLE_CONTENT');
    xml=xml.replace('<svg ',`<svg fill="${color(svg.color)}" `);
   }else xml=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${svg.view.join(' ')}">`+svg.paths.map(p=>`<path fill="${color(p.color)}" d="${p.path}"/>`).join('')+'</svg>';
   const im=new Image();im.src='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(xml)));await im.decode();images.set(key,im);
  }
 }
 for(const dc of input.scene.contexts)for(const command of dc.commands)for(const value of command.args)await prepare(value);
 const rect=r=>Array.isArray(r)?r:[r.x,r.y,r.w,r.h];
 function paint(id,depth=0){
  if(depth>32)throw Error('SCENE_DEPTH_LIMIT');
  const dc=input.scene.contexts[id];if(!dc)throw Error('SCENE_CONTEXT_MISSING');
  for(const {op,args}of dc.commands){
   ctx.save();stats.draws++;
   if(op==='drawDrawingContext'){
    const [target,offset,third]=args;
    if(!Array.isArray(offset))throw Error('TRANSFORM_NOT_IMPLEMENTED');
    ctx.translate(offset[0],offset[1]);
    if(typeof third==='number')ctx.globalAlpha*=third;
    else if(Array.isArray(third)){ctx.beginPath();ctx.rect(...third);ctx.clip();}
    paint(target.dc,depth+1);
   }else if(op==='drawImage'){
    const [image,box,style]=args;ctx.globalAlpha*=style?.values?.setOpacity?.[0]??1;
    const key=image.type==='svg'?JSON.stringify(image.svg):image.url;
    ctx.drawImage(images.get(key),...rect(box));stats.images++;
   }else if(op==='drawText'){
    const [text,position]=args;ctx.translate(position[0],position[1]);ctx.fillStyle=color(text.format.color);
    const weight={Regular:400,Semibold:600,Bold:700}[text.format.weight];
    ctx.font=`${weight} ${text.format.size}px PrivateSFHello`;ctx.textBaseline='alphabetic';
    for(const line of text.lines)ctx.fillText(line.text,line.bounds.x,line.bounds.y+line.ascent);
    stats.text++;
   }else if(op==='drawGradient'){
    const [gradient,start,end,box,style]=args;
    const g=ctx.createLinearGradient(start.x,start.y,end.x,end.y);
    for(const stop of gradient.stops)g.addColorStop(stop.offset,color(stop.color));
    ctx.globalAlpha*=style?.values?.setOpacity?.[0]??1;ctx.fillStyle=g;ctx.fillRect(...rect(box));stats.gradients++;
   }else throw Error('DRAWING_OPERATION_NOT_IMPLEMENTED');
   ctx.restore();
  }
 }
 paint(input.scene.root.dc);stats.done=true;
}
module.exports={renderWelcomeScene};
