/* BIOSPECTRA R46 — conceptual oak enclosure, 100 × 160 × 45 mm. */
(()=>{
"use strict";
const en=()=>document.documentElement.lang.startsWith('en');
const tr=(sr,english)=>en()?english:sr;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const svgURI=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
const leaf='M0 0 H0.5 A39 39 0 0 1 39 39 A39 39 0 0 1 0 0 Z';
// Two complementary quarter-circle lens shapes, three rows. No extra ribs.
function drawLeaf(ctx,x,y,w,h,flip){
 ctx.save();ctx.translate(x+(flip?w:0),y);ctx.scale(flip?-w:w,h);
 ctx.beginPath();ctx.moveTo(0,1);ctx.bezierCurveTo(0,.43,.43,0,1,0);ctx.bezierCurveTo(1,.57,.57,1,0,1);ctx.closePath();
 const g=ctx.createLinearGradient(0,0,1,1);g.addColorStop(0,'#a31d13');g.addColorStop(.34,'#e63d24');g.addColorStop(.76,'#f76a40');g.addColorStop(1,'#ff9b6b');
 ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(255,209,168,.65)';ctx.lineWidth=.009;ctx.stroke();ctx.restore();
}
function texture(w,h,kind){
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,w,h*.1);g.addColorStop(0,'#be966d');g.addColorStop(.22,'#d8b38b');g.addColorStop(.61,'#e3c29b');g.addColorStop(1,'#c79d72');x.fillStyle=g;x.fillRect(0,0,w,h);
 let seed=473;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<w*2;i++){let p=rnd()*w; x.beginPath();x.moveTo(p,-8);x.bezierCurveTo(p+(rnd()-.5)*7,h*.32,p+(rnd()-.5)*8,h*.67,p+(rnd()-.5)*6,h+8);x.strokeStyle=rnd()>.48?'rgba(100,55,24,.10)':'rgba(255,235,196,.18)';x.lineWidth=.35+rnd()*.8;x.stroke();}
 if(kind==='front'){
  x.strokeStyle='#785034';x.lineWidth=1.4;x.beginPath();x.roundRect(w*.083,h*.047,w*.834,h*.906,19);x.stroke();
  x.strokeStyle='rgba(255,232,195,.65)';x.lineWidth=1;x.beginPath();x.roundRect(w*.083+2,h*.047+2,w*.834-4,h*.906-4,18);x.stroke();
  const a=w*.36,b=h*.225,gap=w*.025,l=w*.127;
  for(let i=0;i<3;i++){let y=h*.077+i*(b+h*.014);drawLeaf(x,l,y,a,b,i!==0);drawLeaf(x,l+a+gap,y,a,b,i===0);}
  x.fillStyle='#392b20';x.font='500 '+Math.round(w*.037)+'px sans-serif';x.textAlign='center';
  const chars='B I O S P E C T R A';x.fillText(chars,w/2,h*.887);
  x.shadowBlur=12;x.shadowColor='#ff9d45';x.fillStyle='#fff2c4';x.beginPath();x.roundRect(w*.35,h*.922,w*.3,h*.014,5);x.fill();x.shadowBlur=0;
 }
 if(kind==='back'){
  x.strokeStyle='#85603d';x.lineWidth=1.5;x.beginPath();x.roundRect(w*.075,h*.046,w*.85,h*.908,20);x.stroke();
  x.fillStyle='#423429';for(const yy of [.048,.944]){x.beginPath();x.roundRect(w*.16,h*yy,w*.68,h*.012,3);x.fill();}
 }
 return c;
}
const front=texture(500,800,'front'),back=texture(500,800,'back'),side=texture(225,800,'side');
function model(ctx,W,H,angle,scale=1){
 ctx.clearRect(0,0,W,H);const s=Math.min(W/150,H/185)*scale;const ca=Math.cos(angle),sa=Math.sin(angle),tilt=.11,ct=Math.cos(tilt),st=Math.sin(tilt);
 const P=(x,y,z)=>[W*.5+(x*ca+z*sa)*s,H*.48+(y*ct+(-x*sa+z*ca)*st)*s,(-x*sa+z*ca)*ct-y*st];
 const outline=[];const r=7;for(let k=0;k<4;k++){let cx=k===0||k===3?-50+r:50-r,cy=k<2?-80+r:80-r;for(let j=0;j<=10;j++){let a=(-Math.PI+k*Math.PI/2)+j*Math.PI/20;outline.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}}
 // ordered rounded rectangle starts at top-left left edge, then top, right, bottom.
 const poly=pts=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();};
 // A transparent studio shadow and subtle reflected light; no rectangular backdrop.
 const floor=H*.48+80*s;
 function pool(cx,cy,rx,ry,stops){
  ctx.save();ctx.translate(cx,cy);ctx.scale(rx,ry);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);
  stops.forEach(([p,c])=>g.addColorStop(p,c));
  ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 pool(W*.5+Math.sin(angle)*12*s,floor+4*s,77*s,16*s,[[0,'rgba(210,79,49,.13)'],[.4,'rgba(210,79,49,.07)'],[1,'rgba(210,79,49,0)']]);
 pool(W*.5,floor+2*s,59*s,9*s,[[0,'rgba(65,43,30,.24)'],[.35,'rgba(65,43,30,.12)'],[1,'rgba(65,43,30,0)']]);
 const faces=[];
 for(let i=0;i<outline.length;i++){const a=outline[i],b=outline[(i+1)%outline.length];if(Math.hypot(a[0]-b[0],a[1]-b[1])<.001)continue;const pts=[P(...a,-22.5),P(...b,-22.5),P(...b,22.5),P(...a,22.5)];faces.push({pts,z:pts.reduce((n,p)=>n+p[2],0)/4,side:true,a,b});}
 for(const z of [-22.5,22.5]){const pts=outline.map(p=>P(...p,z));faces.push({pts,z:pts.reduce((n,p)=>n+p[2],0)/pts.length,face:z>0?front:back,zz:z});}
 faces.sort((a,b)=>a.z-b.z);
 for(const f of faces){ctx.save();poly(f.pts);ctx.clip();if(f.face){const a=P(-50,-80,f.zz),b=P(50,-80,f.zz),d=P(-50,80,f.zz);ctx.transform((b[0]-a[0])/500,(b[1]-a[1])/500,(d[0]-a[0])/800,(d[1]-a[1])/800,a[0],a[1]);if(f.zz<0){ctx.translate(500,0);ctx.scale(-1,1);}ctx.drawImage(f.face,0,0);}
 else {const [a,b,c,d]=f.pts;ctx.transform((d[0]-a[0])/225,(d[1]-a[1])/225,(b[0]-a[0])/800,(b[1]-a[1])/800,a[0],a[1]);ctx.drawImage(side,0,0);const dx=f.b[0]-f.a[0],dy=f.b[1]-f.a[1],n=Math.hypot(dx,dy)||1;const tone=Math.max(0,Math.min(1,(dy*.55-dx*.65)/n*.5+.5));ctx.fillStyle='rgba(73,39,13,'+(.045+tone*.13)+')';ctx.fillRect(0,0,225,800);}
 ctx.restore();}
}
const defs='<defs><linearGradient id="wood"><stop stop-color="#c49a6d"/><stop offset=".5" stop-color="#e4bf95"/><stop offset="1" stop-color="#b48556"/></linearGradient><marker id="cold" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#427e9d"/></marker><marker id="hot" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#b84c36"/></marker></defs>';
function diagram(isDetail=false){
 const T=(x,y,t,size=16)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="#292925">'+esc(t)+'</text>';
 const header='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 570" font-family="Arial,sans-serif">'+defs+'<rect width="900" height="570" fill="#f6f4ef"/>'+T(38,40,'B I O S P E C T R A',17)+'<path d="M38 53h38" stroke="#bc3429" stroke-width="2"/>';
 if(isDetail)return svgURI(header+T(38,94,tr('Uklapanje frontalnog panela','Flush-fitted front panel'),28)+'<rect x="120" y="150" width="300" height="330" rx="36" fill="url(#wood)"/><rect x="152" y="182" width="236" height="268" rx="22" fill="#8e6240"/><rect x="152" y="182" width="236" height="268" rx="22" fill="#e4bf95" stroke="#6f4b2f" stroke-width="2"/><path d="M172 420V204H366" fill="none" stroke="#f7dbb5" stroke-width="2"/><path d="M388 230H490" stroke="#6f4b2f"/>'+T(505,226,tr('Zaseban panel · 2 mm','Separate panel · 2 mm'))+T(505,249,tr('U ravni sa obodom','Flush with housing'))+'<path d="M420 382H490" stroke="#6f4b2f"/>'+T(505,378,tr('CNC glodano ležište','CNC-milled seat'))+T(38,540,tr('Konceptualni detalj · tolerancije se definišu na prototipu','Concept detail · tolerances to be confirmed on prototype'),13)+'</svg>');
 return svgURI(header+T(38,94,tr('Integrisana pasivna ventilacija','Integrated passive ventilation'),28)+T(90,135,tr('Poleđina','Rear view'))+T(390,135,tr('Bočni presek','Side section'))+'<rect x="90" y="155" width="185" height="325" rx="24" fill="url(#wood)"/><rect x="107" y="173" width="151" height="289" rx="13" fill="#d8b38a" stroke="#80603e"/><path d="M122 172H243M122 462H243" stroke="#443629" stroke-width="5" stroke-linecap="round"/><rect x="395" y="155" width="98" height="325" rx="14" fill="url(#wood)"/><rect x="407" y="172" width="69" height="290" rx="3" fill="#f1e8db"/><rect x="410" y="200" width="5" height="235" fill="#bd392a"/><rect x="420" y="198" width="8" height="240" fill="#808585"/>'+Array.from({length:14},(_,i)=>'<path d="M428 '+(205+i*16)+'h19" stroke="#808585" stroke-width="4"/>').join('')+'<rect x="477" y="185" width="16" height="264" fill="#c49a6d"/><path d="M525 453H459V425" stroke="#427e9d" stroke-width="3" fill="none" marker-end="url(#cold)"/><path d="M459 410V322" stroke="#427e9d" stroke-width="3" fill="none" marker-end="url(#cold)"/><path d="M459 310V185H525" stroke="#b84c36" stroke-width="3" fill="none" marker-end="url(#hot)"/>'+T(540,183,tr('Izlaz toplog vazduha','Warm air outlet'))+T(540,207,tr('Gornji zadnji spoj','Upper rear seam'),13)+'<path d="M440 285H525" stroke="#7b7973"/>'+T(540,281,tr('Aluminijumski hladnjak','Aluminium heat sink'))+T(540,305,tr('Vertikalna rebra','Vertical fins'),13)+T(540,451,tr('Ulaz hladnog vazduha','Cool air intake'))+T(540,475,tr('Donji zadnji spoj','Lower rear seam'),13)+T(38,540,tr('Koncept prirodne konvekcije · termička provera na prototipu','Natural convection concept · prototype thermal validation required'),13)+'</svg>');
}
function assembly(){
 const T=(x,y,t,size=16)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="#292925">'+esc(t)+'</text>';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 570" font-family="Arial,sans-serif">'+defs+'<rect width="900" height="570" fill="#f6f4ef"/>'+T(38,40,'B I O S P E C T R A',17)+'<path d="M38 53h38" stroke="#bc3429" stroke-width="2"/>'+T(38,94,tr('Optički i termički sklop','Optical and thermal assembly'),28);
 const labels=[tr('Panel 2 mm','2 mm panel'),tr('Difuzor','Diffuser'),tr('LED nosač','LED carrier'),tr('Hladnjak','Heat sink'),tr('Kućište','Housing')];
 const cols=['#d7af82','#ece9e1','#777d76','#a3a5a1','#c59a6e'];
 for(let i=4;i>=0;i--){let x=70+i*150,y=165-i*5;
 s+='<g transform="translate('+x+' '+y+')"><path d="M0 28Q0 15 14 12L91 0Q108 -2 108 14V244Q108 257 94 260L14 273Q0 275 0 260Z" fill="'+cols[i]+'" stroke="#756c60" stroke-width="1.2"/>';
 if(i===0){for(let row=0;row<3;row++){let yy=32+row*65;for(let j=0;j<2;j++){let xx=9+j*49;s+='<path d="M'+xx+' '+(yy+52)+'q0 -40 39 -52q0 40 -39 52Z" fill="#706e67" transform="'+(j===1?'translate('+(2*xx+39)+' 0) scale(-1 1)':'')+'"/>';}}}
 if(i===2){for(let a=0;a<3;a++)for(let b=0;b<5;b++)s+='<rect x="'+(15+a*28)+'" y="'+(32+b*43)+'" width="12" height="12" rx="2" fill="#e5dfce" stroke="#8c877f"/>';}
 if(i===3){for(let a=0;a<7;a++)s+='<path d="M'+(10+a*13)+' 25v216" stroke="#626760" stroke-width="5"/>';}
 if(i===4)s+='<path d="M14 36L95 23V235L14 248Z" fill="#efe5d7" stroke="#8f6e4a"/><path d="M20 35L90 24M20 246L90 235" stroke="#4a3828" stroke-width="4"/>';
 s+='</g>'+T(x,465,labels[i],15);
 }
 return svgURI(s+T(38,540,tr('Konceptualni raspored · LED modul isključen · nije radionički crtež','Concept layout · LEDs off · not a manufacturing drawing'),13)+'</svg>');
}
function gallery(){
 const c=document.createElement('canvas');c.width=960;c.height=720;const x=c.getContext('2d');x.fillStyle='#f6f4ef';x.fillRect(0,0,960,720);const tmp=document.createElement('canvas');tmp.width=960;tmp.height=720;model(tmp.getContext('2d'),960,720,-.38,.88);x.drawImage(tmp,0,0);window.imageAssets['/assets/v4-form.webp']=c.toDataURL('image/png');window.imageAssets['/assets/v4-hero.webp']=window.imageAssets['/assets/v4-form.webp'];window.imageAssets['/assets/v4-detail.webp']=diagram(true);window.imageAssets['/assets/v4-layers.webp']=assembly();window.imageAssets['/assets/r46-airflow.webp']=diagram();
}

/* R49: photographic parallax from the approved product render.
   Original photo supplies the real grain, aperture geometry, edge lighting and wordmark.
   A restrained two-plane yaw approximation avoids inventing unseen surfaces. */
const photo=new Image();
let photoReady=false,cutout=null,dispose=()=>{},paused=matchMedia('(prefers-reduced-motion: reduce)').matches,serial=0;
function preparePhoto(){
 const c=document.createElement('canvas');c.width=1440;c.height=1018;
 const x=c.getContext('2d');x.save();
 x.beginPath();
 x.moveTo(137,309);x.bezierCurveTo(135,259,151,234,188,222);
 x.bezierCurveTo(214,211,235,207,272,204);
 x.lineTo(419,192);x.bezierCurveTo(449,189,463,196,490,202);
 x.lineTo(522,211);x.bezierCurveTo(550,219,563,237,563,270);
 x.lineTo(563,824);x.bezierCurveTo(563,854,554,874,529,883);
 x.lineTo(302,914);x.bezierCurveTo(274,924,247,920,220,910);
 x.lineTo(175,897);x.bezierCurveTo(146,887,137,861,137,827);x.closePath();
 x.clip();x.drawImage(photo,0,0,1440,1018);x.restore();return c;
}
function studio(ctx,w,h,yaw){
 ctx.clearRect(0,0,w,h);
 const bg=ctx.createLinearGradient(0,0,0,h);
 bg.addColorStop(0,'#eee4d9');bg.addColorStop(.69,'#e3d6c8');bg.addColorStop(1,'#cbb8a7');
 ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 function pool(cx,cy,rx,ry,stops){ctx.save();ctx.translate(cx,cy);ctx.scale(rx,ry);const g=ctx.createRadialGradient(0,0,0,0,0,1);stops.forEach(([p,c])=>g.addColorStop(p,c));ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();}
 pool(w*.36,h*.24,w*.76,h*.83,[[0,'rgba(255,252,244,.65)'],[1,'rgba(255,252,244,0)']]);
 const scale=h*.72/728,base=.41,side=Math.sin(yaw)/Math.sin(base),face=Math.cos(yaw)/Math.cos(base);
 const left=113*side,right=313*face,anchor=w*.5+(left-right)*scale*.5;
 const bottom=h*.85,top=bottom-728*scale;
 pool(w*.5-w*.07,bottom+h*.012,w*.42,h*.08,[[0,'rgba(207,57,36,.31)'],[.45,'rgba(231,94,61,.16)'],[1,'rgba(225,85,45,0)']]);
 pool(w*.5+w*.08,bottom+h*.008,w*.32,h*.052,[[0,'rgba(63,37,23,.28)'],[.6,'rgba(73,45,29,.12)'],[1,'rgba(73,45,29,0)']]);
 pool(w*.5,bottom-h*.005,(left+right)*scale*.53,h*.018,[[0,'rgba(50,30,19,.56)'],[.55,'rgba(50,30,19,.24)'],[1,'rgba(50,30,19,0)']]);
 if(!cutout)return;
 // Both projected surfaces share the same seam. Texture and all original details stay intact.
 const d=yaw-base;
 function plane(x0,x1,factor,shear){
  ctx.save();
  ctx.transform(scale*factor,scale*shear,0,scale,anchor,top);
  ctx.translate(-250,-192);
  ctx.beginPath();ctx.rect(x0,0,x1-x0,1018);ctx.clip();ctx.drawImage(cutout,0,0);ctx.restore();
 }
 plane(0,250.5,side,-d*.21);
 plane(250,1440,face,d*.12);
}
function mount(){
 dispose();const epoch=++serial;
 gallery();
 if(window.bsApprovedRenders&&!en()){
  window.imageAssets['/assets/v4-detail.webp']=window.bsApprovedRenders.concept;
  window.imageAssets['/assets/r46-airflow.webp']=window.bsApprovedRenders.airflow;
 }
 const stage=document.querySelector('#edition .hero-image .bs-turntable-stage');if(!stage)return;
 stage.replaceChildren();stage.classList.add('r46-stage','r49-photographic');
 const canvas=document.createElement('canvas');canvas.className='r46-model';canvas.setAttribute('aria-hidden','true');stage.appendChild(canvas);
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const bar=document.createElement('div');bar.className='r46-controls';const btn=document.createElement('button');btn.type='button';bar.appendChild(btn);stage.after(bar);
 let raf=0,visible=true,phase=0,last=0;
 const sync=()=>{btn.textContent=paused?tr('▶ Pokreni rotaciju','▶ Start rotation'):tr('Ⅱ Pauziraj rotaciju','Ⅱ Pause rotation');btn.setAttribute('aria-pressed',String(!paused));};
 function paint(){const w=Math.max(300,Math.min(1200,Math.round(stage.clientWidth*Math.min(devicePixelRatio||1,2))));const h=Math.round(w*.75);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}studio(ctx,w,h,.36+.12*Math.cos(phase));}
 function tick(t){raf=0;if(paused||!visible||document.hidden||!photoReady){last=0;return;}if(last)phase+=Math.min(t-last,100)*2*Math.PI/18000;last=t;paint();raf=requestAnimationFrame(tick);}
 function start(){if(!raf&&!paused&&visible&&!document.hidden&&photoReady)raf=requestAnimationFrame(tick);}
 btn.onclick=()=>{paused=!paused;last=0;sync();if(paused){cancelAnimationFrame(raf);raf=0;}else start();};
 const ro=typeof ResizeObserver==='function'?new ResizeObserver(paint):null;ro?.observe(stage);
 const io=typeof IntersectionObserver==='function'?new IntersectionObserver(e=>{visible=e[0].isIntersecting;last=0;if(visible)start();},{threshold:.02}):null;io?.observe(stage);
 const visibility=()=>{last=0;if(!document.hidden)start();};document.addEventListener('visibilitychange',visibility);
 function ready(){if(epoch!==serial)return;paint();
  const still=document.createElement('canvas');still.width=960;still.height=720;studio(still.getContext('2d'),960,720,.41);
  const url=still.toDataURL('image/jpeg',.94);window.imageAssets['/assets/v4-form.webp']=url;window.imageAssets['/assets/v4-hero.webp']=url;
  document.querySelectorAll('[data-image="/assets/v4-form.webp"]').forEach(img=>{img.src=url;});start();}
 if(photoReady)ready();else photo.addEventListener('load',ready,{once:true});
 paint();sync();
 dispose=()=>{cancelAnimationFrame(raf);ro?.disconnect();io?.disconnect();bar.remove();document.removeEventListener('visibilitychange',visibility);photo.removeEventListener('load',ready);};
}
photo.addEventListener('load',()=>{cutout=preparePhoto();photoReady=true;},{once:true});
photo.src=window.bsApprovedRenders.concept;
window.addEventListener('biospectra:edition-change',mount);
mount();
})();