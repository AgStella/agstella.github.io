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
const icon=f=>`<svg viewBox="0 0 44 44" aria-hidden="true"><path d="${f[6]}"/></svg>`
const main=document.querySelector('main'),q=document.querySelector('#q'),search=document.querySelector('form'),all=R.length
const link=(h,t,c='pill')=>`<a class="${c}" href="#${esc(h)}">${esc(t)}</a>`
const LAND='3fc00000000000000000 3ffffffc0000000000000000 7ffeffffc000000000f000000 fff83fff800000007ffe00000 1ff0f83e0fff8001c001fffffff80 ffffffffc7fe0007fcfffffffffff ffffffffe7f8e01ffffffffffffff fffffff187e0003dffffffffffffc 3bffff87e000003cfffffffffffc0 201ffff7f0000311fffffffffc1c0 ffffff8000f3ffffffffffe180 7fffff00002fffffffffffe000 3fffff00001fffffffffffc000 3ffffc00003ffcffffffffb000 3ffff00000f1fffffffffe3000 1fffe00000e007fffffffe2000 fffc000007f01fffffff6c000 7ff8000007fe1fffffff90000 7fb800000fffffffffff00000 3f0000001ffffffffffe00000 f0000001ffffff3fffd00000 fa480003fffffe1fbf000000 3e000003fffffc0f0f180000 7000003fffff00e0f180000 11e0001fffff8040f0c0000 ff8001fffff0060c0c0000 3fc000fffff00004200000 7fe00003ffe00008e00000 7ff80001ffc00004f88000 7ffe0001ff80000258f000 7fff0000ff800001c07800 7fff0000ff800000000800 3ffe0000ff88000001d000 1ffe0000ffb8000007f000 ffe0000ff3000000ff800 ffc0000ff3000003ffc00 ff80000ff2000003ffe00 ff000007e0000003ffe00 fe000007c0000003ffe00 1fc000007000000038fc00 1f80000000000000003c00 1e00000000000000000002 1c0000000000000000080c 1c00000000000000000010 1c00000000000000000000 1800000000000000000000 0 0 0 0 3000000000fffffffc000 f80003fffffffffffffc0 3ffffe003fffffffffffffff0 3fffffffffe3fffffffffffffffe0 ffffffffffffffffffffffffffffff ffffffffffffffffffffffffffffff ffffffffffffffffffffffffffffff ffffffffffffffffffffffffffffff'.split(' ').map(h=>BigInt('0x'+h).toString(2).padStart(120,'0'))
const CITIES=[['Beijing','Asia/Shanghai',39.9,116.4],['New Delhi','Asia/Kolkata',28.6,77.2],['Nairobi','Africa/Nairobi',-1.3,36.8],['Amsterdam','Europe/Amsterdam',52.4,4.9],['São Paulo','America/Sao_Paulo',-23.5,-46.6],['Chicago','America/Chicago',41.9,-87.6]]
const clockOf=zone=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())
const dayOf=zone=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,weekday:'short'}).format(new Date())
const feature=()=>`<section class="feature world" aria-label="World clock"><canvas role="img" aria-label="Rotating globe showing where it is day and night now"></canvas><div class="cap"><button type="button" class="circle"></button><small>World clock</small><h3>Fields Around the World</h3><dl>${CITIES.map(c=>`<div><dt>${c[0]}</dt><dd><time data-zone="${c[1]}"></time><span></span></dd></div>`).join('')}</dl></div></section>`
const RAD=Math.PI/180,vec=(lat,lon)=>[Math.cos(lat*RAD)*Math.sin(lon*RAD),Math.sin(lat*RAD),Math.cos(lat*RAD)*Math.cos(lon*RAD)]
const DOTS=LAND.flatMap((row,y)=>{let lat=83-y*3,n=Math.max(1,Math.round(120*Math.cos(lat*RAD)));return Array.from({length:n},(_,i)=>i*360/n).filter(a=>row[Math.floor(a/3)]==='1').map(a=>vec(lat,a-178))})
const PINS=CITIES.map(c=>vec(c[2],c[3]))
function sunNow(){let d=new Date(),day=(d-Date.UTC(d.getUTCFullYear(),0,0))/864e5;return vec(-23.44*Math.cos(2*Math.PI*(day+10)/365.25),(12-d.getUTCHours()-d.getUTCMinutes()/60)*15)}
let globeLon=70,globeOn=!matchMedia('(prefers-reduced-motion: reduce)').matches
function startWorld(){
 const box=main.querySelector('.world');if(!box)return
 const canvas=box.querySelector('canvas'),g=canvas.getContext('2d'),button=box.querySelector('button'),tilt=20*RAD
 const draw=()=>{
  const ratio=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
  g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,w,h)
  const r=h*.44,cx=w/2,cy=h/2,sun=sunNow(),a=globeLon*RAD,ca=Math.cos(a),sa=Math.sin(a),ct=Math.cos(tilt),st=Math.sin(tilt)
  const place=([x,y,z])=>{let X=x*ca-z*sa,Z=x*sa+z*ca;return [cx+r*X,cy-r*(y*ct-Z*st),y*st+Z*ct]}
  let shade=g.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);shade.addColorStop(0,'#2a6b50');shade.addColorStop(1,'#123f32')
  g.fillStyle=shade;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()
  const size=Math.max(.9,r*.0135),light=new Path2D(),dark=new Path2D()
  for(const p of DOTS){const [x,y,z]=place(p);if(z<.04)continue;const s=size*(.55+.45*z),to=p[0]*sun[0]+p[1]*sun[1]+p[2]*sun[2]>0?light:dark;to.moveTo(x+s,y);to.arc(x,y,s,0,7)}
  g.fillStyle='#5b8a70';g.fill(dark);g.fillStyle='#e4efb5';g.fill(light)
  for(const p of PINS){const [x,y,z]=place(p);if(z<.08)continue;g.beginPath();g.arc(x,y,size*2.3,0,7);g.fillStyle='#e8863a';g.fill();g.lineWidth=1.4;g.strokeStyle='#fffff8';g.stroke()}
 }
 const label=()=>{button.textContent=globeOn?'❚❚':'▶';button.setAttribute('aria-label',globeOn?'Pause the globe':'Rotate the globe')}
 const tick=()=>box.querySelectorAll('time').forEach(t=>{const now=clockOf(t.dataset.zone);if(t.textContent!==now){t.textContent=now;t.nextElementSibling.textContent=dayOf(t.dataset.zone)}})
 let last=0
 const frame=now=>{
  if(!canvas.isConnected)return
  if(globeOn&&now-last>=33){globeLon-=Math.min(now-last,100)*.006;last=now;draw()}
  requestAnimationFrame(frame)
 }
 const timer=setInterval(()=>{if(!canvas.isConnected)return clearInterval(timer);tick();if(!globeOn)draw()},1000)
 button.onclick=()=>{globeOn=!globeOn;label()}
 label();tick();draw();requestAnimationFrame(frame)
}
function fields(){return `<section id="disc"><div class="row"><h2>Explore fields</h2>${link('library','All '+all+' resources →','back')}</div><div class="grid">${F.map((f,i)=>`<a class="card" href="#field/${f[0]}"><div class="row">${icon(f)}<small>${String(i+1).padStart(2,'0')}　/　${R.filter(x=>x.f.includes(f[0])).length} resources</small></div><h3>${f[1]}</h3><p>${f[3]}</p><div class="end">Explore field　→</div></a>`).join('')}</div></section>`}
function home(){return `<div class="hero"><div><span class="label">AgStella　 /　 Knowledge Atlas</span><h1>A Living Atlas of<br><em>Smart Agriculture</em></h1><p class="lead">Explore the tools, datasets and research teams behind smart agriculture. Start with a field question or browse by discipline.</p><div class="chips">${link('fields','Explore fields ↓','btn')}${link('library','Data & resources →')}</div></div>${feature()}</div>${fields()}`}
const statusOf=x=>x.u?'Linked':x.entry==='Concept'?'Concept':'Pending'
const subOf=(x,id)=>SUBS[id][parseInt(x.s[x.f.indexOf(id)],20)]
const labelFor=x=>[...new Set([x.t,x.k])].join(' · ')
function cards(list,id){return '<div class="grid">'+list.map(x=>`<div class="card"><div class="row"><small>${esc(labelFor(x))}</small>${x.u?'':x.entry==='Concept'?(x.t==='Concept'?'':'<small>Concept</small>'):'<small class="warn">Link pending</small>'}</div>${x.role&&(!id||id==='2')?'<small class="scope">'+esc(x.role)+'</small>':''}${id==='9'&&x.zh?`<h3 lang="zh-CN">${x.u?external(x.u,x.zh):esc(x.zh)}</h3><span class="dim">${esc(x.n)}</span>`:`<h3>${x.u?external(x.u,x.n):esc(x.n)}</h3>`}<p>${esc(x.b)}</p><div class="row end">${link('r/'+x.id,'View details →','stretch')}<span class="dim">${x.g=='Unspecified'?'':x.g}</span></div></div>`).join('')+'</div>'}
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
 startWorld()
 document.title=(main.querySelector('h1,h2')?.innerText||'Atlas')+' · AgStella'
 main.querySelectorAll('select[name]').forEach(el=>el.onchange=()=>{p.delete('page');el.value?p.set(el.name,el.value):p.delete(el.name);location.hash=path+'?'+p})
 const pageControl=main.querySelector('#page');if(pageControl)pageControl.onchange=()=>{p.set('page',pageControl.value);location.hash=path+'?'+p}
 let save=document.querySelector('#save')
 if(save)save.onclick=()=>{let a=document.createElement('a');a.download='AgStella-'+id+'.txt';a.href=URL.createObjectURL(new Blob([document.querySelector('textarea').value],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
 scrollTo(0,positions[raw]||0)
}
history.scrollRestoration='manual'
window.onhashchange=render
search.onsubmit=e=>{e.preventDefault();location.hash='library?q='+encodeURIComponent(q.value.trim())}
document.onkeydown=e=>{if(e.key=='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();q.focus();q.select()}}
render()
})().catch(()=>{document.querySelector('main').innerHTML='<div class="intro"><h1>The atlas could not load</h1><p>Refresh the page or update your browser, then try again.</p></div>'})
