// © 2026 Maison, AgStella. All rights reserved. Bulk copying and automated extraction are not permitted. See #terms.
(async()=>{
const {R,aliases,redirects,SUBS}=await(async d=>{
 if(!Array.isArray(d))return d
 let [k,s]=d,b=Uint8Array.from(atob(s),c=>c.charCodeAt(0));for(let i=0;i<b.length;i++){k^=k<<13;k^=k>>>17;k^=k<<5;b[i]^=k&255}
 return JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text())
})(self.ATLAS);delete self.ATLAS
// English editorial copy. Field IDs and resource IDs are language independent.
const F=[
['1','Agricultural Remote Sensing','\u519c\u4e1a\u9065\u611f GIS RS','Choose a sensor, compare satellite scenes and interpret canopy reflectance.','Match the image date to the crop stage. A change in reflectance can follow rain, soil exposure or a change in leaf area. Compare with a field observation before attributing it to stress.',[41,37,32],'M4 31L18 17M8 15L15 8L23 16L16 23ZM23 30L30 23L38 31L31 38ZM17 25L25 17L30 22L22 30ZM27 8Q37 8 37 18M27 3Q42 3 42 18M3 40L18 35L28 40'],
['2','Crop Modeling','\u4f5c\u7269\u6a21\u578b \u4f5c\u7269\u6a21\u62df','Compare crop growth, water balance and yield under different management scenarios.','Start with crop growth models for phenology, biomass and yield. Supporting models answer related questions about soil, water, weather or canopy reflectance. Choose a role to narrow the list.',[37,22,35],'M5 4V39H41M9 33C22 33 18 10 40 10M9 29C20 29 17 5 35 5M9 36Q23 36 28 27T41 20M22 10V38'],
['4','Computer Vision','\u8ba1\u7b97\u673a\u89c6\u89c9 CV \u56fe\u50cf\u8bc6\u522b','Detect fruit, segment weeds and measure plant traits from images.','An image label can identify a weed species. A box locates a candidate, while a mask follows its outline. Choose labels for the intended action and test on a farm excluded from training.',[40,94,32],'M4 15V5H15M29 5H40V15M40 29V39H29M15 39H4V29M11 33L27 17M16 28Q9 14 32 12Q32 33 16 28Z'],
['6','Large Language Models','\u5927\u8bed\u8a00\u6a21\u578b \u667a\u80fd\u4f53 LLM VLM','Explore agricultural question answering, visual reasoning and language-guided robots.','AgriGPT studies agricultural questions. AgroGPT adds images, while LHRS-Bot works with remote sensing scenes. Check what information each evaluation supplies and whether the answer can be traced to evidence.',[66,40,48],'M4 6H40V31H21L11 39V31H4ZM11 18H16L20 12L25 25L29 18H34'],
['3','Crop Management & Decision Support','\u4f5c\u7269\u7ba1\u7406\u4e0e\u51b3\u7b56\u652f\u6301 \u519c\u4e8b DSS','Connect weather, soil and crop records to irrigation and nutrient planning.','A regional water map can flag a dry area. Field scheduling also needs the crop stage, root-zone moisture and the date of the last irrigation. Compare CropManage with CROPWAT to see how inputs differ.',[22,17,70],'M3 13H41M3 31H41M12 9V17H18V9ZM27 27V35H33V27ZM3 22H41M23 18V26'],
['5','Agricultural Robotics','\u519c\u4e1a\u673a\u5668\u4eba \u519c\u673a \u65e0\u4eba\u673a','Follow a target from the camera to a sprayer, gripper or weeding tool.','For a moving tool, measure the time between imaging and actuation. Even a correct detection can miss if the machine travels too far during processing. Compare image targeting with seed-location records.',[12,89,4],'M6 39H38L33 33H11ZM16 33L10 15L17 11L25 32M16 10L29 5L33 11L19 18M33 11L36 21L30 25L26 20M36 21L41 16M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12'],
['7','Climate, Soil & Water','\u6c14\u8c61 \u6c34\u6587 \u571f\u58e4 \u751f\u6001 \u73af\u5883','Find weather series, soil profiles, river networks and climate scenarios.','Match the spatial unit to the process. HYDRUS follows water in soil, SWAP represents a field and SWAT links management to catchment runoff. Check units and observation depth before combining data.',[37,19,47],'M22 3Q7 20 10 28A13 13 0 0 0 35 28Q37 21 22 3ZM16 26Q16 32 22 33'],
['8','Phenotyping & Bioinformatics','\u8868\u578b \u57fa\u56e0\u7ec4 \u751f\u7269\u4fe1\u606f','Move from a measured trait to a gene, protein or biological pathway.','Record the measurement scale and growth stage alongside each image. Use PlantCV to derive traits, then align plot identifiers with genotype records before testing an association.',[81,49,80],'M9 3C9 23 35 21 35 41M35 3C35 23 9 21 9 41M10 8H34M15 15H29M15 29H29M10 36H34'],
['9','Research & Data Networks','\u673a\u6784 \u79d1\u7814 \u6570\u636e\u5e73\u53f0','Locate research centers, observation networks and public archives.','A center, a portal and a dataset have different roles. USGS EROS is a center, EarthExplorer is a search interface and a Landsat scene is a data product. Cite the product and collection used. Institutions in mainland China have their own group and appear under their Chinese names.',[20,18,21],'M3 16L22 5L41 16ZM6 38H38M10 20V34M18 20V34M26 20V34M34 20V34'],
['a','Agricultural Industry','\u4f01\u4e1a \u4ea7\u4e1a \u5e02\u573a','Compare equipment suppliers, farm software and market information.','When comparing vendors, separate hardware, software and support. A field service, an implement and a robot platform may address the same task with very different operating costs.',[23,69,93],'M4 39V18L17 11V19L29 12V20L39 14V39ZM10 28H15V33H10ZM24 28H29V33H24Z'],
['b','Learning & Publications','\u5b66\u4e60 \u671f\u520a \u4f1a\u8bae \u5b66\u672f','Find guided tutorials, research literature and specialist societies.','Start with one reproducible task. Clip a raster to a plot in QGIS, repeat it on another field and record the coordinate system. Then compare the same operation in a cloud notebook.',[74,97,68],'M22 12Q12 5 3 9V34Q12 30 22 38Q32 30 41 34V9Q32 5 22 12V38'],
['c','Digital Twins & IoT','\u6570\u5b57\u5b6a\u751f \u7269\u8054\u7f51 \u4f20\u611f\u5668','Connect field sensing, simulation and machinery control.','Track the timestamp, location and calibration of each sensor reading. A digital twin needs a way to update its state as observations arrive. Test simulated actions before using live equipment.',[42,56,70],'M22 3L39 13V32L22 41L5 32V13ZM5 13L22 23L39 13M22 23V41M13 8L31 18V28'],
['d','Statistics & Analytics','\u7edf\u8ba1 \u5206\u6790 \u8bd5\u9a8c\u8bbe\u8ba1','Design trials, analyze repeated measurements and quantify uncertainty.','Keep repeated observations from one plot together when testing predictions. A random split by row can put the same plot in both training and evaluation. Compare performance on an unseen site or season.',[95,96,34],'M5 5V39H40M12 32V24H17V32ZM22 32V15H27V32ZM32 32V6H37V32Z']
]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const field=id=>F.find(f=>f[0]==id), by=id=>R.find(x=>x.id===id), external=(url,s)=>'<a class="ext" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(s)+' ↗</a>'
const icon=f=>`<svg viewBox="0 0 44 44" aria-hidden="true"><path pathLength="1" d="${f[6]}"/></svg>`
const main=document.querySelector('main'),q=document.querySelector('#q'),search=document.querySelector('form'),all=R.length
const link=(h,t,c='pill')=>`<a class="${c}" href="#${esc(h)}">${esc(t)}</a>`
const LAND='400000000000000000000000000 1ffdfffff0000000000000000000000000 3ffffffff8000ff0000000000000000000 7f7ffffff8000f80000000004000000000 1fc1ffffff80000000004001ff800000000 e0000c007ffff0000000007001ffffe0000000 1efc07fc03fffe000000000e0e7fffffe7f0000 7ffff1ff3bff81fffe00001fc0000effffffffffff0 c1ffffffffff87c1fff800007ffc7ffffffffffffffff fbffffffffff07e1ff03e000fffdfffffffffffffffff 31fffffffffc03c0fc03e003f7ffffffffffffffffffe 1fffffffff01c007800000fefffffffffffffffffffe ffbfffffe01e401000000ff7fffffffffffffffe3f0 3803fffff01fe000000187e3ffffffffffffff80700 6000fffffe1ff0000001c3cffffffffffffffe01f00 7fffffbff8000006c3ffffffffffffffff40c00 3ffffffffc000007efffffffffffffffffc0800 1ffffffff6000000bfffffffffffffffffc0000 1fffffffce000000ffffffffffffffffffc0000 ffffffff00000007ffff7cffffffffffe00000 fffffff600000007fff87cffffffffffce0000 ffffffe00000007f0df33cfffffffffe0c0000 ffffff800000007e06dffe7ffffffffe080000 ffffff800000007c00dffe7fffffffc6180000 7fffff000000001ff003ffffffffffe6f80000 3fffff000000003ff001ffffffffffc1e00000 1ffffc000000007ffef1ffffffffffe1000000 ffffc000000007fffffffffffffffe0000000 ffc0400000001ffffffffffffffffe0000000 7fc0400000001ffffffff1fffffffc0000000 2fc0000000003ffffffffe0ffffffa0000000 7c1f00000007fffffffff0ffffff20000000 7ce1f0000007ffffffbfe03f8ff000000000 3fc070000007ffffff9fe03f07f020000000 ff000000007ffffffdf803e07f020000000 f800000007fffffffe001c01f830000000 3860000003fffffff3001c017800000000 18ff000001ffffffff000c013000000000 fff800000fffffffe0002018018000000 1ffe000007ffffffe0002008188000000 1fff80000307ffffc000002c3c0000000 3fff80000003ffff8000001c780000000 7fffc0000003ffff0000000cfb0000000 7ffff0000003fffe0000000c7e0c00000 7fffff000001fffc00000006170fc0000 7fffff800000fffc000000000003f0000 3fffff800000fffc00000001f001f8000 1fffff000000fffc00000000000018000 1fffff000000fffe20000000001c40000 ffffe000000fffe20000000005cc0000 7fffe000000fffce000000000fee0000 3fffe000000fff8e000000001ffe0000 1fffc000000fff0e000000007fff0000 1fffc0000007ff1c00000001ffff8000 3ffe00000007ff0c00000001ffffc000 3ffc00000003fe0000000001ffffe000 3ffc00000003fe0000000001ffffe000 3ff800000003fc0000000001ffffe000 3ff800000001f80000000000ffffc000 3ff000000001e00000000001f07fc000 7fc000000000000000000000001fc004 7f8000000000000000000000000f8006 7e000000000000000000000000000006 7c000000000000000000000000030018 7c000000000000000000000000010030 f8000000000000000000000000000070 f8000000000000000000000000000000 f0000000000000000000000000000000 70000000000000000000000000000000 38000000000000000000000000000000 0 0 0 0 1000000000000000000000000000000 380000000000000003ffffff8000000 f800000000000fffffffffffffe0000 3f80000007fffffffffffffffffffc00 7fffc00003ffffffffffffffffffffffe0 1fffffffffc001fffffffffffffffffffffffc0 3ffffffffffffffc1ffffffffffffffffffffffffc0 fffffffffffffffffffffffffffffffffffffffffffff fffffffffffffffffffffffffffffffffffffffffffff fffffffffffffffffffffffffffffffffffffffffffff fffffffffffffffffffffffffffffffffffffffffffff fffffffffffffffffffffffffffffffffffffffffffff fffffffffffffffffffffffffffffffffffffffffffff'.split(' ').map(h=>BigInt('0x'+h).toString(2).padStart(180,'0'))
const CITIES=[['Beijing','Asia/Shanghai',39.9,116.4],['New Delhi','Asia/Kolkata',28.6,77.2],['Nairobi','Africa/Nairobi',-1.3,36.8],['Amsterdam','Europe/Amsterdam',52.4,4.9],['São Paulo','America/Sao_Paulo',-23.5,-46.6],['Chicago','America/Chicago',41.9,-87.6]]
const clockOf=zone=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())
const dayOf=zone=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,weekday:'short'}).format(new Date())
const feature=()=>`<section class="world" aria-label="World clock"><canvas role="img" aria-label="Rotating globe showing where it is day and night now"></canvas><div class="cap"><div class="caphead"><h3>Local time around the world</h3><p>Drag the globe or choose a city.</p><button type="button"></button></div><dl>${CITIES.map((c,i)=>`<div><dt><button type="button" data-city="${i}" aria-pressed="false">${c[0]}</button></dt><dd><time data-zone="${c[1]}"></time><span></span></dd></div>`).join('')}</dl></div></section>`
const RAD=Math.PI/180,vec=(lat,lon)=>[Math.cos(lat*RAD)*Math.sin(lon*RAD),Math.sin(lat*RAD),Math.cos(lat*RAD)*Math.cos(lon*RAD)]
const DOTS=LAND.flatMap((row,y)=>{let lat=84-y*2,n=Math.max(1,Math.round(180*Math.cos(lat*RAD)));return Array.from({length:n},(_,i)=>i*360/n).filter(a=>row[Math.floor(a/2)]==='1').map(a=>vec(lat,a-179))})
const PINS=CITIES.map(c=>vec(c[2],c[3]))
function sunNow(){let d=new Date(),day=(d-Date.UTC(d.getUTCFullYear(),0,0))/864e5;return vec(-23.44*Math.cos(2*Math.PI*(day+10)/365.25),(12-d.getUTCHours()-d.getUTCMinutes()/60)*15)}
// 液态背景：低分辨率 WebGL 着色器，指针会推开液体；不支持时保留静态渐变
const FLOW=`precision highp float;uniform vec2 r,v;uniform float t;uniform vec3 m;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy*2.-r)/min(r.x,r.y*1.6);
 vec2 q=p-m.xy;float d=dot(q,q);p-=v*exp(-d*3.5)*1.1;p+=q*exp(-d*7.)*m.z*.5;
 p*=.92;
 for(float i=1.;i<6.;i++){p.x+=.62/i*cos(i*1.25*p.y+t*.23+i*1.7);p.y+=.56/i*cos(i*1.35*p.x+t*.19+i*.6);}
 float a=.5+.5*sin(p.x*1.1+p.y*.9),b=.5+.5*sin(p.x*1.5-p.y*1.2+1.4),c=.5+.5*cos(p.y*1.9+p.x*.6+t*.07);
 float fold=pow(.5+.5*sin(p.x*3.1+p.y*2.3),5.);
 vec3 k=mix(vec3(.012,.055,.070),vec3(.020,.190,.205),a);
 k=mix(k,vec3(.030,.600,.460),smoothstep(.4,1.,b)*.9);
 k=mix(k,vec3(.990,.780,.640),pow(c,4.)*smoothstep(.45,.95,b)*.8);
 k+=vec3(.55,.85,.78)*fold*.24*(.35+b);
 float s=smoothstep(.40,.80,u.x+(u.y-.5)*.18);if(r.x<r.y*1.1)s=1.-smoothstep(.34,.66,u.y);
 k*=mix(.27,1.08,s);k*=mix(.5,1.,smoothstep(.08,.36,u.y))*mix(1.,.45,smoothstep(.84,.95,u.y));
 gl_FragColor=vec4(k+(n(gl_FragCoord.xy+fract(t))-.5)/180.,1.);}`
let flowTime=Math.random()*60+20
function startFlow(canvas){
 const g=canvas.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!g){canvas.remove();return null}
 const build=(type,src)=>{const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);return s},prog=g.createProgram()
 g.attachShader(prog,build(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(prog,build(g.FRAGMENT_SHADER,FLOW));g.linkProgram(prog)
 if(!g.getProgramParameter(prog,g.LINK_STATUS)){canvas.remove();return null}
 g.useProgram(prog);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(prog,0,'a');g.vertexAttribPointer(g.getAttribLocation(prog,'a'),2,g.FLOAT,false,0,0)
 const at=n=>g.getUniformLocation(prog,n),U={r:at('r'),t:at('t'),m:at('m'),v:at('v')}
 let fine=.5,slow=16,mx=0,my=0,tx=0,ty=0,vx=0,vy=0,press=0
 const hero=canvas.parentElement
 hero.addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect(),k=Math.min(b.width,b.height*1.6),x=((e.clientX-b.left)*2-b.width)/k,y=-((e.clientY-b.top)*2-b.height)/k;vx+=(x-tx)*.55;vy+=(y-ty)*.55;tx=x;ty=y},{passive:true})
 hero.addEventListener('pointerdown',()=>press=1,{passive:true})
 const paint=dt=>{
  // 显卡吃力时先降低精细度，仍吃力就停在当前画面
  if(dt){slow+=(dt-slow)*.02;if(slow>45){slow=16;fine=fine>.3?.25:0}if(!fine)return}
  const w=Math.max(2,Math.round(canvas.clientWidth*fine)),h=Math.max(2,Math.round(canvas.clientHeight*fine))
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;g.viewport(0,0,w,h)}
  flowTime+=dt/1000;const f=1-Math.pow(.992,dt);mx+=(tx-mx)*f*1.4;my+=(ty-my)*f*1.4;const e=Math.pow(.9965,dt);vx*=e;vy*=e;press*=e
  const c=Math.max(1,Math.hypot(vx,vy)/.9)
  g.uniform2f(U.r,w,h);g.uniform1f(U.t,flowTime);g.uniform3f(U.m,mx,my,press);g.uniform2f(U.v,vx/c,vy/c);g.drawArrays(g.TRIANGLES,0,3)
 }
 paint.end=()=>g.getExtension('WEBGL_lose_context')?.loseContext()
 return paint
}
// 领域行：底色从指针进入处像水滴一样铺开
document.addEventListener('pointerover',e=>{const c=e.target.closest?.('.index .card');if(!c||c.contains(e.relatedTarget))return;const b=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-b.left+'px');c.style.setProperty('--y',e.clientY-b.top+'px')})
const mark=()=>{const h=main.querySelector('.hero');document.body.classList.toggle('past',!!h&&h.getBoundingClientRect().bottom<70)}
addEventListener('scroll',mark,{passive:true})
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
let globeLon=-new Date().getTimezoneOffset()/4,globeTilt=20,globeOn=!calm,born=calm?1:0
const soft=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2
function startWorld(){
 const box=main.querySelector('.world');if(!box)return
 const canvas=box.querySelector('canvas'),flow=startFlow(main.querySelector('.flow')),g=canvas.getContext('2d'),button=box.querySelector('button')
 let seen=true,drag=null,spin=0,fly=null,hold=0,pick=-1,radius=1,last=0
 new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(canvas)
 const draw=(now=0)=>{
  const ratio=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
  g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,w,h)
  const r=radius=h*.44,cx=w/2,cy=h/2,sun=sunNow(),a=globeLon*RAD,ca=Math.cos(a),sa=Math.sin(a),ct=Math.cos(globeTilt*RAD),st=Math.sin(globeTilt*RAD)
  const place=([x,y,z])=>{let X=x*ca-z*sa,Z=x*sa+z*ca;return [cx+r*X,cy-r*(y*ct-Z*st),y*st+Z*ct]}
  // 玻璃球体：中间透出液体，边缘聚光，朝阳一侧更亮
  const s0=place(sun),day=Math.max(0,Math.min(1,s0[2]*2+.5)),lx=cx+(s0[0]-cx)*.8,ly=cy+(s0[1]-cy)*.8,ball=()=>{g.beginPath();g.arc(cx,cy,r,0,7)}
  let f=g.createRadialGradient(cx-r*.1,cy-r*.15,r*.1,cx,cy,r);f.addColorStop(0,'rgba(2,20,24,.34)');f.addColorStop(.72,'rgba(2,20,24,.42)');f.addColorStop(.93,'rgba(60,130,120,.34)');f.addColorStop(1,'rgba(225,250,240,.5)');g.fillStyle=f;ball();g.fill()
  f=g.createRadialGradient(lx,ly,0,lx,ly,r*1.15);f.addColorStop(0,'rgba(120,225,190,'+.3*day+')');f.addColorStop(1,'rgba(120,225,190,0)');g.fillStyle=f;ball();g.fill()
  f=g.createRadialGradient(cx-r*.46,cy-r*.62,0,cx-r*.46,cy-r*.62,r*.62);f.addColorStop(0,'rgba(255,255,255,.3)');f.addColorStop(.4,'rgba(255,255,255,.07)');f.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=f;ball();g.fill()
  f=g.createLinearGradient(cx-r,cy-r,cx+r,cy+r);f.addColorStop(0,'rgba(255,255,255,.95)');f.addColorStop(.35,'rgba(255,255,255,.22)');f.addColorStop(.7,'rgba(255,255,255,.12)');f.addColorStop(1,'rgba(255,214,160,.8)');g.lineWidth=1.5;g.strokeStyle=f;ball();g.stroke()
  const size=Math.max(.7,r*.0075),light=new Path2D(),dark=new Path2D(),wave=born*1.5
  for(const p of DOTS){const [x,y,z]=place(p);if(z<.05)continue;const s=size*(.45+.55*z)*Math.max(0,Math.min(1,(wave-(1-z))/.5));if(!s)continue;const to=p[0]*sun[0]+p[1]*sun[1]+p[2]*sun[2]>0?light:dark;to.moveTo(x+s,y);to.arc(x,y,s,0,7)}
  g.fillStyle='rgba(176,216,206,.62)';g.fill(dark);g.fillStyle='#fff';g.fill(light)
  g.font='650 '+(r>200?15:12)+'px "Segoe UI",system-ui,sans-serif';g.textBaseline='middle'
  const edge=document.documentElement.clientWidth-canvas.getBoundingClientRect().left-12
  PINS.forEach((p,i)=>{
   const [x,y,z]=place(p);if(z<.1)return
   const s=Math.max(2.8,r*.012);g.globalAlpha=Math.min(1,(z-.1)*4)*Math.max(0,born*4-3)
   if(i===pick&&!calm){const k=now%1800/1800;g.lineWidth=1.5;g.strokeStyle='rgba(255,190,110,'+(1-k)+')';g.beginPath();g.arc(x,y,s*(1.5+k*6),0,7);g.stroke()}
   g.beginPath();g.arc(x,y,s*2.1,0,7);g.fillStyle='rgba(255,190,110,.25)';g.fill();g.beginPath();g.arc(x,y,i===pick?s*1.4:s,0,7);g.fillStyle='#ffbe6e';g.fill()
   if(z>.3&&x<edge){g.lineWidth=4;g.strokeStyle='rgba(3,24,28,.7)';g.lineJoin='round';const wide=g.measureText(CITIES[i][0]).width,at=x+s*3+wide>edge?x-s*3-wide:x+s*3;g.strokeText(CITIES[i][0],at,y);g.fillStyle='#fff';g.fillText(CITIES[i][0],at,y)}
   g.globalAlpha=1
  })
 }
 const label=()=>{button.textContent=globeOn?'Pause':'Play';button.setAttribute('aria-label',globeOn?'Pause motion':'Play motion')}
 const tick=()=>box.querySelectorAll('time').forEach(t=>{const now=clockOf(t.dataset.zone);if(t.textContent!==now){t.textContent=now;t.nextElementSibling.textContent=dayOf(t.dataset.zone)}})
 const choose=i=>{pick=i;box.querySelectorAll('[data-city]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))}
 const frame=now=>{
  if(!canvas.isConnected)return flow?.end()
  const dt=Math.min(now-last,64);last=now
  if(seen){
   let move=!!drag||pick>=0&&!calm
   if(born<1){born=Math.min(1,born+dt/1600);move=true}
   if(fly){fly.t=Math.min(1,fly.t+dt/1200);const e=soft(fly.t);globeLon=fly.a+(fly.b-fly.a)*e;globeTilt=fly.c+(fly.d-fly.c)*e;move=true;if(fly.t===1){fly=null;hold=6000}}
   else if(!drag&&Math.abs(spin)>.003){globeLon-=spin*dt;spin*=Math.pow(.996,dt);move=true}
   else if(!drag&&hold>0)hold-=dt
   else if(!drag&&globeOn){if(pick>=0)choose(-1);globeLon-=dt*.006;globeTilt+=(20-globeTilt)*Math.min(1,dt*.0008);move=true}
   if(move)draw(now)
   if(globeOn)flow?.(dt)
  }
  requestAnimationFrame(frame)
 }
 const timer=setInterval(()=>{if(!canvas.isConnected)return clearInterval(timer);tick();if(!globeOn)draw(performance.now())},1000)
 button.onclick=()=>{globeOn=!globeOn;hold=spin=0;label()}
 box.querySelectorAll('[data-city]').forEach((b,i)=>b.onclick=()=>{
  choose(i);spin=0
  const to=globeLon+((CITIES[i][3]-globeLon)%360+540)%360-180,tilt=Math.max(-22,Math.min(34,CITIES[i][2]*.75))
  if(calm){globeLon=to;globeTilt=tilt;draw()}else fly={a:globeLon,b:to,c:globeTilt,d:tilt,t:0}
 })
 canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,at:e.timeStamp};fly=null;spin=0;canvas.setPointerCapture(e.pointerId);canvas.classList.add('held')}
 canvas.onpointermove=e=>{
  if(!drag)return
  const deg=57.3/radius,dx=(e.clientX-drag.x)*deg,ms=Math.max(1,e.timeStamp-drag.at)
  globeLon-=dx;globeTilt=Math.max(-40,Math.min(60,globeTilt+(e.clientY-drag.y)*deg));spin=calm?0:Math.max(-.4,Math.min(.4,spin*.6+dx/ms*.4));drag={x:e.clientX,y:e.clientY,at:e.timeStamp}
 }
 canvas.onpointerup=canvas.onpointercancel=e=>{if(drag&&e.timeStamp-drag.at>80)spin=0;drag=null;hold=1500;canvas.classList.remove('held')}
 label();tick();draw();flow?.(0);requestAnimationFrame(now=>{last=now;frame(now)})
}
function fields(){return `<section id="disc"><div class="row"><h2>Explore fields</h2>${link('library','All '+all+' resources →','back')}</div><div class="index">${F.map(f=>`<a class="card" href="#field/${f[0]}">${icon(f)}<h3>${f[1]}</h3><p>${f[3]}</p><span class="dim">${R.filter(x=>x.f.includes(f[0])).length} resources</span><i aria-hidden="true">→</i></a>`).join('')}</div></section>`}
function home(){return `<div class="hero"><canvas class="flow" aria-hidden="true"></canvas><div class="lede"><h1><span class="ln"><span>A Living Atlas of</span></span> <span class="ln"><span>Smart Agriculture</span></span></h1><p class="lead">Explore the tools, datasets and research teams behind smart agriculture. Start with a field question or browse by discipline.</p><div class="chips">${link('fields','Explore fields','btn')}${link('library','Data & resources →','glass')}</div></div>${feature()}</div>${fields()}`}
const statusOf=x=>x.u?'Linked':x.entry==='Concept'?'Concept':'Pending'
const subOf=(x,id)=>SUBS[id][parseInt(x.s[x.f.indexOf(id)],20)]
const labelFor=x=>[...new Set([x.t,x.k])].join(' · ')
function cards(list,id){return '<div class="grid">'+list.map(x=>`<div class="card"><div class="row"><small>${esc(labelFor(x))}</small>${x.u?'':x.entry==='Concept'?(x.t==='Concept'?'':'<small>Concept</small>'):'<small class="warn">Link pending</small>'}</div>${x.role&&!id?'<small class="scope">'+esc(x.role)+'</small>':''}${id==='9'&&x.zh?`<h3 lang="zh-CN">${x.u?external(x.u,x.zh):esc(x.zh)}</h3><span class="dim">${esc(x.n)}</span>`:`<h3>${x.u?external(x.u,x.n):esc(x.n)}</h3>`}<p>${esc(x.b)}</p><div class="row end">${link('r/'+x.id,'View details →','stretch')}<span class="dim">${x.g=='Unspecified'?'':x.g}</span></div></div>`).join('')+'</div>'}
function library(id,p){
 const f=field(id),query=p.get('q')||'',term=query.trim().toLowerCase().split(/\s+/),fa=f?f[0]:p.get('field')
 q.value=/[^\x00-\x7F]/.test(query)?'':query
 const phrase=query.trim().toLowerCase()
 const exactName=phrase.includes(' ')&&R.some(x=>x.n.toLowerCase().split(' (')[0]===phrase)
 const pool=R.filter(x=>{
  if(fa&&!x.f.includes(fa))return false
  if(!phrase)return true
  const names=[x.n,x.id,aliases[x.id],x.id==='pi-zero-0'?'pi0 π₀':'',Object.keys(redirects).filter(k=>redirects[k]===x.id).join(' ')].join(' ').toLowerCase()
  const content=[names,x.role,x.entry,x.b,x.t,x.k,x.g,...[...x.f].flatMap(c=>field(c).slice(1,3))].join(' ').toLowerCase()
  if(exactName&&!fa)return names.includes(phrase)
  return term.every(w=>/^[a-z]{2,3}$/.test(w)?content.split(/[^a-z0-9]+/).includes(w)||names.split(/[^a-z0-9]+/).some(n=>n.startsWith(w)&&/\d/.test(n[w.length]||'')):content.includes(w))
 })
 const options=(k,label,arr)=>`<select aria-label="${label}" name="${k}"><option value="">${label}</option>${arr.map(([v,name])=>`<option value="${esc(v)}" ${p.get(k)==v?'selected':''}>${esc(name)}</option>`).join('')}</select>`
 const filters=[['t','All types'],['k','All tasks'],['g','All regions'],['status','All links']],key=id==='2'?'role':'sub',sub=f?p.get(key):''
 const scoped=sub?pool.filter(x=>subOf(x,id)===sub):pool
 let list=scoped.filter(x=>filters.every(([k])=>!p.get(k)||p.get(k)==(k=='status'?(statusOf(x)):x[k])))
 const order=({'1':['Platform','Dataset','Mission','Tool'],'2':['Model','Tool','Project'],'3':['Tool','Platform','Model'],'4':['Model','Dataset','Tool'],'5':['Product','Company','Model'],'6':['Model','Paper','Assistant'],'7':['Dataset','Platform','Model'],'8':['Tool','Dataset','Platform'],'9':['Institution','Project','Network'],a:['Company','Product'],b:['Course','Tutorial','Publication'],c:['Sensor','Tool','Software'],d:['Tool','Package','Model']})[id]||['Model','Tool','Dataset','Platform']
 const rank=x=>(id==='2'?({'Crop growth models':0,'Supporting models':40,'Data & indicators':80}[x.role]??120):0)+(phrase&&[x.n.toLowerCase(),x.id].includes(phrase)?-300:phrase&&x.n.toLowerCase().includes(phrase)?-200:0)+(x.u?0:20)+(f&&x.f[0]===id?-0.5:0)+(order.indexOf(x.t)<0?8:order.indexOf(x.t))
 const inGroup=(a,b)=>!!b.u-!!a.u||(b.f[0]===id)-(a.f[0]===id)||b.count-a.count||rank(a)-rank(b)
 list.sort(sub&&!phrase?inGroup:(a,b)=>rank(a)-rank(b))
 const base=f?'field/'+id:'library'
 let page=Math.min(Math.max(1,parseInt(p.get('page'),10)||1),Math.max(1,Math.ceil(list.length/24)))
 let pager=num=>{let sp=new URLSearchParams(p);sp.set('page',num);return base+'?'+sp}
 const to=v=>{let sp=new URLSearchParams(p);['page','t','k','g','status'].forEach(k=>sp.delete(k));v?sp.set(key,v):sp.delete(key);return base+(String(sp)?'?'+sp:'')}
 const groups=f?SUBS[id].map(name=>[name,pool.filter(x=>subOf(x,id)===name).sort(inGroup)]).filter(g=>g[1].length):[]
 const tabs=f?'<nav class="chips scopeLinks" aria-label="Groups">'+link(to(''),'Overview',sub?'pill':'btn')+groups.map(([name,items])=>link(to(name),name+' · '+items.length,sub===name?'btn':'pill')).join('')+'</nav>':''
 const overview=f&&!phrase&&![key,'t','k','g','status','page'].some(k=>p.get(k))
 const sections=()=>groups.map(([name,items])=>`<section class="grp"><div class="row"><h2>${esc(name)}</h2>${items.length>3?link(to(name),'See all '+items.length+' →','back'):''}</div>${cards(items.slice(0,3),id)}</section>`).join('')
 return `<div class="intro">${link('home','Home','back')}　 /　${link('fields','Fields','back')}<h1>${f?f[1]:'Data & Resources'}</h1><p>${f?f[4]:'Search by name, acronym, task or Chinese alias. Linked names open the provider or research paper. Entries without a confirmed link remain unlinked.'}</p>${query?'<p>Search results for “'+esc(q.value||'matched alias')+'”</p>':''}</div>
 ${tabs}<div class="toolbar row"><div class="chips">${f?'':options('field','All fields',F)}${filters.filter(([k])=>!f||k!=='g'||p.get('g')).map(([k,l])=>options(k,l,(k=='status'?['Linked','Concept','Pending']:[...new Set(scoped.map(x=>x[k]))].sort()).map(v=>[v,v]))).join('')}${link(base,'Reset','back')}</div><b>${list.length} ${overview?'resources in '+groups.length+' groups':list.length===1?'result':'results'}</b></div>
 ${sub&&!phrase?'<h2 class="subhead">'+esc(sub)+'</h2>':''}${overview?sections():list.length?cards(list.slice((page-1)*24,page*24),id):'<p class="lead">No matching resources. Try a shorter search or reset the filters.</p>'}
 ${!overview&&list.length>24?`<div class="row">${page>1?link(pager(page-1),'← Previous'):'<span></span>'} <label>Page <select id="page" aria-label="Page">${Array.from({length:Math.ceil(list.length/24)},(_,i)=>`<option ${page===i+1?"selected":""}>${i+1}</option>`).join("")}</select> of ${Math.ceil(list.length/24)}</label> ${page*24<list.length?link(pager(page+1),'Next →','btn'):''}</div>`:''}`
}
function detail(x){
 const tags=[...x.f].map(c=>[field(c)[1]+' · '+subOf(x,c),'field/'+c+'?'+new URLSearchParams({[c==='2'?'role':'sub']:subOf(x,c)})])
 if(![...x.f].some(c=>field(c)[1].toLowerCase()===x.k.toLowerCase())&&x.t!==x.k)tags.push([x.k,'library?k='+encodeURIComponent(x.k)])
 let related=R.filter(y=>x!==y&&[...y.f].some(c=>x.f.includes(c))).map(y=>[score(y),y]).sort((a,b)=>b[0]-a[0]).map(v=>v[1])
 function score(y){return (x.k===y.k?6:0)+(x.t===y.t?2:0)+Number(!!y.u)+[...y.f].filter(c=>x.f.includes(c)).length}
 return `<div class="intro">${link('library','← All resources','back')}<h1>${x.u?external(x.u,x.n):esc(x.n)}</h1><small>${x.t}　/　${x.g=='Unspecified'?'Scope varies or unspecified':x.g}</small><p>${esc(x.b)}</p><div class="chips">${tags.map(([name,path])=>link(path,name)).join('')}</div><div class="banner">${x.u?external(x.u,'Visit resource · '+new URL(x.u).hostname):x.entry==='Concept'?'<b>Concept</b>':'<b class="warn">Resource link pending verification</b>'}<p>${esc(x.l)}</p><span class="dim">${x.u?'External reference':x.entry==='Concept'?'Knowledge note':'Link pending'}　/　${x.id}</span></div></div>
 <section><h2>Editorial record</h2><p>Reference ID　${x.id}</p><details><summary>Suggest a correction</summary><p>Save a note and email it to <a class="inline" href="mailto:agstellawebsite@gmail.com">agstellawebsite@gmail.com</a>. Nothing is sent automatically.</p><textarea aria-label="Correction" rows="4">${esc(x.n)} (${x.id})\nCorrection: \nEvidence: </textarea><button id="save">Save note</button></details></section><section><h2>Related reading</h2><p>Editorial suggestions based on shared tasks and fields.</p>${cards(related.slice(0,3))}</section>`
}
function sources(){return `<article class="note"><h1>About this atlas</h1><p>AgStella is an independent guide to smart agriculture. The editor selected these resources and grouped them by the questions they help answer. Entries were drafted with AI assistance.</p><h2>How to follow a link</h2><p>Linked titles open project websites, provider documentation, code repositories or research papers. An arrow pointing up and right marks an external destination. The details page lists scope, related fields and a reference ID.</p><h2>How to read the records</h2><p>Concepts explain indicators, methods and other general ideas. They do not require a project website. Entries marked “Link pending” have no confirmed official address yet. We leave the link blank. A listing does not certify accuracy, availability, licensing or fitness for a particular farm.</p><p>Suggested readings connect tasks and disciplines. They do not imply that a product uses a particular research model. To flag a mistake, save a correction note from the resource page and email it to <a class="inline" href="mailto:agstellawebsite@gmail.com">agstellawebsite@gmail.com</a>.</p><p>English edition, December 2026. ${link('terms','Terms and privacy','inline')}</p></article>`}
function terms(){return `<article class="note"><h1>Terms and Privacy</h1><p>Effective December 2026. By using AgStella you agree to these terms.</p>
<h2>Independence</h2><p>AgStella is an independent guide run by Maison. The organizations, products, datasets and papers listed here have not sponsored or endorsed it. Names and trademarks belong to their owners and appear only to identify each resource. A listing is not a recommendation.</p>
<h2>Accuracy</h2><p>Entries were drafted with AI assistance and edited for this site. Links were checked in December 2026, some only by title, official domain or search listing. Not every description was compared with the linked page. Products, companies and access conditions change, so confirm details with the source before you rely on them.</p>
<h2>Not professional advice</h2><p>The content is general information. It does not replace agronomic, veterinary, legal, safety or financial advice. Follow product labels, equipment manuals and local rules before you apply pesticides, treat animals, fly drones or operate machinery.</p>
<h2>External sites</h2><p>Links open sites run by others. AgStella does not control their content, availability, security or privacy practices. Datasets, software, images and papers remain under their own licenses. Check those licenses before you download or reuse anything.</p>
<h2>Regions and the globe</h2><p>Region labels help you browse. They express no position on the legal status or boundaries of any territory. The globe is a schematic drawing and shows no borders.</p>
<h2>Copyright and permitted use</h2><p>© 2026 Maison, AgStella. All rights reserved in the original descriptions, the selection and arrangement of entries, the site design and the drawings. This claim does not cover facts, resource names or material that belongs to others.</p><p>You may read the site, link to any page, and quote or cite individual entries with credit to AgStella. Uses that the law allows without permission are not affected. You need written permission to copy, republish or sell the collection or a substantial part of it. Send requests to <a class="inline" href="mailto:agstellawebsite@gmail.com">agstellawebsite@gmail.com</a>.</p>
<h2>Automated access</h2><p>Do not use scrapers, bots or scripts to extract the collection in bulk, decode or redistribute its data file, build a competing database, or train or evaluate machine learning models. Rights in text and data mining are reserved, including under Article 4 of Directive (EU) 2019/790. Search engines may index public pages to show ordinary search results.</p>
<h2>Privacy</h2><p>AgStella has no accounts, advertising, analytics or cookies. Search terms and correction notes stay in your browser unless you choose to email a note. If you write to AgStella, your address and message are used only to handle your request. The globe and clocks use the time on your device. The hosting provider may log technical data such as IP addresses for security, under its own privacy policy. Sites you open from here have their own policies.</p>
<h2>Liability</h2><p>The site is provided as is, without warranties. To the extent the law allows, AgStella is not liable for losses that arise from using the site or the resources it links to.</p>
<h2>Contact, corrections and removal</h2><p>Email <a class="inline" href="mailto:agstellawebsite@gmail.com">agstellawebsite@gmail.com</a>. If an entry is wrong or affects your rights, include its name or page address, what should change and any supporting source.</p></article>`}
let prev='',positions={}
function render(){
 let raw=location.hash.slice(1).replace(/^\/+/, '')||'home'
 const [original,params]=raw.split('?'),[view,oldID]=original.split('/')
 const id=view==='r' && Object.hasOwn(redirects,oldID)?redirects[oldID]:oldID
 const path=id!==oldID?'r/'+id:original,p=new URLSearchParams(params)
 raw=path+(params?'?'+params:'')
 if(location.hash&&location.hash!=='#'+raw)history.replaceState(null,'','#'+raw)
 if(prev)positions[prev]=scrollY
 prev=raw;q.value=''
 main.innerHTML=view=='fields'?fields():view=='library'||view=='field'?library(id,p):view=='r'&&by(id)?detail(by(id)):['source','sources'].includes(view)?sources(id):view=='terms'?terms():home()
 document.body.className=main.querySelector('.hero')?'home':'v-'+view
 startWorld()
 document.title=(main.querySelector('h1,h2')?.innerText||'Atlas')+' · AgStella'
 main.querySelectorAll('select[name]').forEach(el=>el.onchange=()=>{p.delete('page');el.value?p.set(el.name,el.value):p.delete(el.name);location.hash=path+'?'+p})
 const pageControl=main.querySelector('#page');if(pageControl)pageControl.onchange=()=>{p.set('page',pageControl.value);location.hash=path+'?'+p}
 let save=document.querySelector('#save')
 if(save)save.onclick=()=>{let a=document.createElement('a');a.download='AgStella-'+id+'.txt';a.href=URL.createObjectURL(new Blob([document.querySelector('textarea').value],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
 scrollTo(0,positions[raw]||0);mark()
}
history.scrollRestoration='manual'
// 页面切换：被点的名称连续过渡成下一页的大标题；不支持或要求减少动态时直接切换
let picked=null
document.addEventListener('click',e=>{picked=e.target.closest?.('.card')?.querySelector('h3')||null},true)
window.onhashchange=()=>{
 if(calm||!document.startViewTransition||document.hidden)return render()
 const from=picked?.isConnected?picked:null;picked=null
 if(from)from.style.viewTransitionName='title'
 const go=document.startViewTransition(()=>{render();const to=from&&main.querySelector('h1');if(to)to.style.viewTransitionName='title'})
 go.finished.finally(()=>{const to=main.querySelector('h1');if(to)to.style.viewTransitionName=''})
}
search.onsubmit=e=>{e.preventDefault();location.hash='library?q='+encodeURIComponent(q.value.trim())}
document.onkeydown=e=>{if(e.key=='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();q.focus();q.select()}}
render()
})().catch(()=>{document.querySelector('main').innerHTML='<div class="intro"><h1>The atlas could not load</h1><p>Refresh the page or update your browser, then try again.</p></div>'})
