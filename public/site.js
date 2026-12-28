let preview=0, chosen=null, view=0
const project={...draft}
const statusByRoute=routes.map(r=>({rejected:false,versions:[r.line],status:'Proposed',comments:[],history:[]}))
const current=i=>statusByRoute[i].versions.at(-1)
function stack(){
 $('#stack').innerHTML=routes.map((r,i)=>'<button class="proof" data-preview="'+i+'" aria-label="Preview '+r.name+'">'+poster(i,i===preview)+'</button>').join('')
 rotate(0)
}
function rotate(step){
 preview=(preview+step+3)%3
 $$('.proof').forEach((p,i)=>{p.dataset.slot=(i-preview+3)%3;p.ariaLabel=(preview===i?'Inspect ':'Preview ')+routes[i].name})
 $('#pagecount').innerHTML='<b>0'+(preview+1)+' &nbsp;/&nbsp; 03</b>'+routes[preview].name
}
if(!$('#stack').firstElementChild)stack();else rotate(0)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const dialog=$('#room')
let timer
function notice(text){
 const el=dialog.open?$('#roomnote'):$('#notice')
 if(!el)return
 el.textContent=text
 clearTimeout(timer);timer=setTimeout(()=>el.textContent='',3800)
}
function orc(){return '<svg class="orc" viewBox="-70 -90 140 180" aria-hidden="true">'+handoffFrame('idle',0)+'</svg>'}
function gesture(state){
 const start=performance.now(),icon=$('#gate .orc')
 if(!icon)return
 const run=now=>{
  if(!icon.isConnected)return
  const t=Math.min(durations[state]-.001,(now-start)/1000)
  icon.innerHTML=handoffFrame(state,t,{small:true,still:reduced.matches})
  if(!reduced.matches&&t<durations[state]-.001)requestAnimationFrame(run)
 }
 requestAnimationFrame(run)
}
function details(data){return data.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')}
$('#questions').innerHTML=details(faq);$('#examples').innerHTML=details(examples)
function gallery(){
 $('#summary').textContent='Rilo is a fictional Lagos drinks brand. '+project.objective+' '+project.constraints
 $('#gallery').innerHTML=routes.map((r,i)=>{
 const s=statusByRoute[i]
 return '<article class="tile '+(chosen===i?'chosen':'')+'"><button class="openart" data-route="'+i+'" aria-label="Inspect '+r.name+'">'+poster(i)+'<span class="round"><i class="ne"></i></span></button><span class="micro">0'+(i+1)+' &nbsp;/&nbsp; '+r.theme+(s.rejected?' &nbsp; — Rejected':chosen===i?' &nbsp; — Selected':'')+'</span><h3>'+r.name+'</h3><p>'+r.idea+'</p><div class="actions"><button class="btn outline" data-route="'+i+'">'+(s.rejected?'Revisit route':chosen===i?'Review choice':'Consider route')+' <i></i></button><button class="textlink" data-world="'+i+'">Preview work</button></div></article>'
 }).join('')
 $('#gate').innerHTML='<div class="gate">'+orc()+'<p aria-live="polite"><strong>'+(chosen===null?'Orc has three directions for review.':'You chose '+routes[chosen].name+'.')+'</strong><br>'+(chosen===null?'Preview any route before deciding.':'Internal direction only. No client approval or delivery.')+'</p><button class="btn lime" data-room="'+(chosen===null?'routes':'review')+'">'+(chosen===null?'Open decision room':'Review your route')+' <i></i></button></div>'
}
function colours(i){return '<div class="swatches">'+routes[i].colors.map(c=>'<span><b style="background:'+c+'"></b>'+c+'</span>').join('')+'</div>'}
function world(i){
 view=i
 const r=routes[i], s=statusByRoute[i], is=chosen===i
 const root=$('#world')
 root.style.cssText=tint(i).split('"')[1]
 root.innerHTML='<div class="wrap space"><div class="kicker"><span>03 &nbsp; / &nbsp; '+(is?'Chosen direction':'Preview only')+'</span><button data-room="routes" class="textlink">Switch route <i class="ne"></i></button></div><div class="worldTitle"><h2>'+esc(current(i))+'</h2><p><strong>'+r.name+'</strong><br>'+r.why+'</p></div><div class="appgrid"><figure>'+can(i)+'<figcaption>01 &nbsp; The can <button class="textlink" data-asset="label">Get label SVG</button></figcaption></figure><figure><div class="phoneStage">'+badge(i)+handset(i)+'</div><figcaption>02 &nbsp; Mobile page <button class="textlink" data-room="mobile">Open live sample</button></figcaption></figure><figure>'+loop(i)+'<figcaption>03 &nbsp; Identity in motion <button class="textlink" data-play>'+(reduced.matches?'Still frame':'Play 3.6s')+'</button></figcaption></figure><figure>'+billboard(i)+'<figcaption>04 &nbsp; Street poster <button class="textlink" data-asset="board">Get layout SVG</button></figcaption></figure></div><div class="systemRow"><div><h3>'+r.device+'</h3><p>'+r.rule+'</p></div><div><strong>'+r.type+' &nbsp; / &nbsp; Rilo palette</strong>'+colours(i)+'</div></div><div class="systemRow"><p>Fictional campaign. The pilot covers three applications. Motion is an extra study.</p><div><button class="btn" data-route="'+i+'">'+(is?'See your decision':'Consider this direction')+' <i></i></button></div></div></div>'
 $('#reviewDemo').innerHTML='<div class="proofing"><div class="sheet" '+tint(i)+'>'+billboard(i)+'<span class="micro" style="color:var(--ink)">Rilo &nbsp; / &nbsp; V'+s.versions.length+' &nbsp; / &nbsp; '+esc(s.status)+'</span></div><article><span class="micro">Sample feedback &nbsp; / &nbsp; Poster</span><h3>“'+r.note+'”</h3><p>'+ (s.versions.length>1?'Your edit is ready for internal review.':'Compare the original line with a proposed revision, then write your own.')+'</p><button data-room="review" class="btn pine">Review versions <i></i></button></article></div>'
 $('#pack').innerHTML='<div class="spread pack"><div><h2>A direction you<br> can <em>take with you.</em></h2><p>Rilo &nbsp; / &nbsp; '+r.name+' &nbsp; / &nbsp; '+(is?s.status:'Preview only')+'</p><div class="actions"><button class="btn lime" data-asset="zip">Download sample ZIP <i class="down"></i></button><button class="plain" data-room="export">View handoff</button></div></div><div class="files">'+[['mark',mark(i),'Two wordmarks','SVG ZIP'],['label',badge(i),'Can label','SVG'],['board','','Street poster','SVG'],['social','','Social cover','SVG'],['motion','','Identity loop','SVG'],['photo','','Generated image','WebP'],['json','<span class="dotset">'+r.colors.map(c=>'<b style="background:'+c+'"></b>').join('')+'</span>','Brand rules','JSON'],['web','','Mobile page','HTML']].map(([id,icon,name,type])=>'<button data-asset="'+id+'"><b class="row">'+(id==='label'?'':icon)+name+'</b><span>'+type+' &nbsp; <i class="down"></i></span></button>').join('')+'</div></div>'
}
function refresh(i=view){gallery();world(i)}
function unfold(i){
 const target=$('#world')
 world(i)
 target.focus({preventScroll:true})
 target.scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
 if(!reduced.matches)target.querySelector('.worldTitle').animate([{transform:'translateY(32px)',opacity:.45},{transform:'none',opacity:1}],{delay:180,duration:620,easing:'cubic-bezier(.22,.75,.25,1)'})
}
refresh()
const obs=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue
 if(e.target.id==='gate')gesture(chosen===null?'review':'idle')
 if(e.target.id==='gallery'&&!reduced.matches)$$('.tile').forEach((t,i)=>t.animate([{transform:'translateY(32px) rotate('+(i-1)*3+'deg)',opacity:.5},{transform:'none',opacity:1}],{duration:560,delay:i*80,easing:'cubic-bezier(.22,.75,.25,1)'}))
 obs.unobserve(e.target)
}},{threshold:.08})
obs.observe($('#gallery'));obs.observe($('#gate'))
const menu=$('.menu')
function closeNav(){menu.setAttribute('aria-expanded',false);$('#mainnav').classList.remove('show')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()})
let startX=0
$('#stack').addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true})
$('#stack').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>50)rotate(dx>0?-1:1)},{passive:true})
$('.folio').addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();rotate(e.key==='ArrowRight'?1:-1)}})
document.addEventListener('click',e=>{
 const b=e.target.closest('button, a')
 if(!b)return
 if(b===menu){menu.setAttribute('aria-expanded',$('#mainnav').classList.toggle('show'));return}
 closeNav()
 const d=b.dataset
 if('shift'in d)rotate(+d.shift)
 if('preview'in d){if(preview===+d.preview)openRoom('route',preview);else rotate(+d.preview-preview)}
 if('room'in d)openRoom(d.room)
 if('route'in d)openRoom('route',+d.route)
 if('serve'in d)openRoom('serve',+d.serve)
 if('world'in d){dialog.close();unfold(+d.world)}
 if('asset'in d)download(d.asset)
 if('play'in d&&reduced.matches)notice('Reduced motion is on. A still frame is shown.');if('play'in d&&!reduced.matches){const l=$('.loop');l.classList.remove('playing');void l.offsetWidth;l.classList.add('playing');b.textContent='Replay 3.6s'}
})
function revealChoice(i){
 if(reduced.matches){unfold(i);notice('Direction chosen. Nothing has been sent.');return}
 const curtain=document.createElement('div')
 curtain.className='arrival'
 curtain.setAttribute('role','status')
 curtain.innerHTML=orc()+'<strong>'+routes[i].name+'</strong><span class="micro">Direction chosen &nbsp; / &nbsp; Internal only</span>'
 document.body.appendChild(curtain)
 const symbol=curtain.querySelector('svg'),start=performance.now()
 const frame=t=>{if(!curtain.isConnected)return;symbol.innerHTML=handoffFrame('done',Math.max(0,(t-start-130)*.0015),{small:true});requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
 const root=$('#world')
 setTimeout(()=>{
  if(chosen!==i)return
  if(dialog.open)return
  root.focus({preventScroll:true});root.scrollIntoView({behavior:'instant'})
  root.querySelectorAll('.worldTitle,.appgrid figure').forEach((el,j)=>{
   el.animate([{transform:'translateY(48px)',opacity:0},{transform:'none',opacity:1}],{duration:570,delay:650+j*90,fill:'backwards',easing:'cubic-bezier(.22,.75,.25,1)'})
  })
 },230)
 setTimeout(()=>curtain.remove(),1250)
}
