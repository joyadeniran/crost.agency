// The sample loads only the bundled graphics. Network use by this
// edition is limited to its own static files. No user data or uploads leave the page.
function save(name,data,type='text/plain;charset=utf-8'){
 const blob=data instanceof Blob?data:new Blob([data],{type})
 const a=document.createElement('a'); a.download=name;a.href=URL.createObjectURL(blob)
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function getBlob(path){
 const res=await fetch(file(path))
 if(!res.ok)throw Error('Asset unavailable')
 return res.blob()
}
async function dataURL(path){
 const b=await getBlob(path)
 return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(b)})
}
async function getText(path){return (await getBlob(path)).text()}
function loadZip(){
 if(window.JSZip)return Promise.resolve()
 return new Promise((res,rej)=>{const s=document.createElement('script');s.onload=res;s.onerror=rej;s.src='jszip.min.js';document.head.append(s)})
}
function metadata(i){
 const r=routes[i]
 return {client:'Rilo (fictional)',direction:r.name,version:statusByRoute[i].versions.length,line:current(i),status:chosen===i?statusByRoute[i].status:'Study only',clientApproval:'None',publication:'Not cleared',colors:Object.fromEntries(['ink','paper','accent','secondary'].map((k,n)=>[k,r.colors[n]])),type:r.type,artDirection:r.rule,motion:r.move,risk:r.risk,next:r.next,provenance:{pictures:'OpenAI image generation, model identifier unavailable. Raster studies.',mark:r.type+' under SIL Open Font License, outlined as editable paths.',layout:'SVG with editable groups. Concept use only. Confirm production dimensions, rights, copy and labelling before any print run.'}}
}
function splitLine(text,limit){
 let line='',out=[]
 for(let part of text.split(/\s+/)){
  if((line+' '+part).length>limit&&line){out.push(line);line=''}
  while(part.length>limit){out.push(part.slice(0,limit));part=part.slice(limit)}
  line=(line+' '+part).trim()
 }
 if(line)out.push(line)
 return out
}
function sizeSVG(svg,x,y,w,h){return svg.replace('<svg ','<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" ')}
async function artwork(i,kind){
 const r=routes[i], [ink,paper]=r.colors
 const svg=(w,h,art)=>'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><title>Rilo / '+kind+' concept / '+r.name+'</title>'+art+'</svg>'
 const word=await getText('rilo/'+i+'-'+(kind==='label'&&i===1?'dark':'light')+'.svg')
 if(kind==='label'){
  const clr=i===1?ink:paper, bg=i===0?r.colors[2]:i===1?paper:ink
  const garnish=badge(i).replace('currentColor',clr).replaceAll('currentColor',clr)
  return svg(600,1200,'<rect width="600" height="1200" fill="'+bg+'"/><g text-anchor="middle" fill="'+clr+'" font-family="Arial,sans-serif" font-weight="bold"><text x="300" y="104" font-size="26" letter-spacing="4">RILO / LAGOS</text><g id="wordmark" transform="rotate('+(i===0?-9:0)+' 300 305)">'+sizeSVG(word,60,175,480,250)+'</g><g id="device">'+sizeSVG(garnish,98,485,404,404)+'</g><text x="300" y="1030" font-size="40" letter-spacing="3">HIBISCUS ZOBO</text><text x="300" y="1122" font-size="24" letter-spacing="3">330 ML</text></g>')
 }
 const type=await dataURL('rilo/'+r.font+'.woff2'),img=await dataURL('media/'+r.shot+'-900.webp')
 const lines=splitLine(current(i),13)
 return svg(1600,748,'<style>@font-face{font-family:"'+r.type+'";src:url("'+type+'")}</style><rect fill="'+ink+'" width="1600" height="748"/><image id="image" x="840" width="760" height="748" preserveAspectRatio="xMidYMid slice" xlink:href="'+img+'"/>'+sizeSVG(word,72,52,226,104)+'<g id="headline" fill="'+paper+'" font-family="'+r.type+',serif" font-size="83" letter-spacing="-3">'+lines.map((l,j)=>'<text x="72" y="'+(410-(lines.length-1)*46+j*94)+'">'+esc(l)+'</text>').join('')+'</g><text fill="'+paper+'" x="72" y="678" font-family="Arial,sans-serif" font-size="24" font-weight="bold" letter-spacing="3">HIBISCUS ZOBO / LAGOS</text>')
}
async function mobileHTML(i){
 const r=routes[i]
 const urls=await Promise.all(['media/'+r.shot+'-900.webp','rilo/'+i+'-dark.svg','rilo/'+r.font+'.woff2','brand/DMSans_400Regular.woff2'].map(dataURL))
 return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Rilo • Fictional zobo sample</title><style>@font-face{font-family:Rilo;src:url('+urls[2]+')}@font-face{font-family:DM;src:url('+urls[3]+')}*{box-sizing:border-box}body{margin:0;background:'+r.colors[1]+';color:'+r.colors[0]+';font:18px/1.45 DM,sans-serif}main{display:grid;grid-template-columns:1fr 1fr;align-items:center}header{display:flex;align-items:center;justify-content:space-between;font-size:14px;letter-spacing:.08em}header img{width:28%}article{padding:10%}main>img{width:100%;height:100vh;object-fit:cover}h1{font:400 clamp(50px,6vw,124px)/1.04 Rilo,serif;letter-spacing:-.045em;overflow-wrap:anywhere;margin:12vh 0 6vh}summary{cursor:pointer;background:'+r.colors[0]+';color:'+r.colors[1]+';border-radius:40px;padding:14px 24px}footer{font-size:14px;margin-top:48px}@media(max-width:760px){main,article{display:contents}body{display:flex;flex-direction:column;padding:7vw}header{order:-1;margin-bottom:7vw}main>img{height:auto;max-height:54vh}h1{font-size:12vw;margin:7vw 0}}</style><main><img alt="'+r.alt+'" src="'+urls[0]+'"><article><header><img src="'+urls[1]+'" alt="Rilo"> LAGOS, NG</header><h1>'+esc(current(i))+'</h1><details><summary>How to serve</summary><p>'+r.serve+'</p></details><footer>Hibiscus zobo / 330 ml<br>Fictional design sample</footer></article></main></html>'
}
let busy=false
async function download(kind){
 if(busy)return notice('Still preparing the current file.')
 const i=dialog.open?active:view,r=routes[i],base='Rilo-0'+(i+1)+'-',rules=JSON.stringify(metadata(i),null,2)
 busy=true
 try{
  if(kind==='social'||kind==='motion')save(base+kind+'.svg',kind==='social'?await socialSVG(i):await motionSVG(i),'image/svg+xml')
  if(kind==='photo')save(base+'image.webp',await getBlob('media/'+r.shot+'-900.webp'))
  if(kind==='label'||kind==='board')save(base+kind+'.svg',await artwork(i,kind),'image/svg+xml')
  if(kind==='web')save(base+'sample.html',await mobileHTML(i),'text/html')
  if(kind==='json')save(base+'brand.json',rules,'application/json')
  if(kind==='zip'||kind==='mark'){
   notice('Preparing local files…');await loadZip()
   const z=new JSZip()
   for(const tone of ['light','dark'])z.file('Rilo-'+tone+'.svg',await getBlob('rilo/'+i+'-'+tone+'.svg'))
   if(kind==='zip'){
    z.file('brand.json',rules)
    z.file('evidence.json',JSON.stringify(evidence,null,2))
    z.file('poster.svg',await artwork(i,'poster'));z.file('can-front.svg',await artwork(i,'label'))
    z.file('web.html',await mobileHTML(i));z.file('social.svg',await socialSVG(i));z.file('identity-loop.svg',await motionSVG(i))
    for(const path of ['rilo/'+r.font+'.woff2','rilo/'+r.font+'-OFL.txt','brand/DMSans_400Regular.woff2','brand/DM-Sans-OFL.txt','media/'+r.shot+'-900.webp','media/Can-900.webp'])z.file(path,await getBlob(path))
    z.file('README.md','# Rilo / '+r.name+'\n\nFictional, internal concept. Client approval and publication are separate. Original photographs are generated raster studies. Edit wordmark paths and poster text in an SVG editor. Keep the enclosed font licences. The can front is a flat visual, with no dieline or regulatory copy. Open web.html in a browser and choose How to serve. The agency workspace offers Print / Save PDF separately.\n\n'+r.rule+'\n\n'+r.move)
   }
   save(base+kind+'.zip',await z.generateAsync({type:'blob'}))
   notice('ZIP built locally. No external delivery.')
  }
 }catch(err){console.error(err);notice('Could not build the file. Your changes are intact. Retry the download when the page is available.')}
 finally{busy=false}
}
function printPack(i){
 const r=routes[i]
 const already=$('#printout');if(already)already.remove()
 const deck=document.createElement('div')
 deck.id='printout'
 const mk=(title,body)=>'<section><div class="micro">Crost for Agencies &nbsp; / &nbsp; Fictional study &nbsp; / &nbsp; Review only</div><h2>'+title+'</h2>'+body+'</section>'
 deck.innerHTML=mk('The Rilo brief',Object.entries(project).map(([k,v])=>'<p><b>'+esc(fields[k]||k)+'</b> &nbsp; '+esc(v)+'</p>').join(''))+mk('Evidence & open questions',sourceList())+mk('Three directions','<div class="compare">'+routes.map((x,j)=>'<article>'+poster(j)+'<h3>'+x.name+'</h3><p>'+x.idea+'</p><p><b>Risk</b> &nbsp; '+x.risk+'</p></article>').join('')+'</div>')+mk(r.name,'<div style="max-width:75%">'+billboard(i)+'</div><p>'+r.rule+'</p><p>'+r.type+' &nbsp; / &nbsp; '+r.colors.join(' &nbsp; ')+'</p><p>'+metadata(i).status+' &nbsp; / &nbsp; Client approval outstanding</p>')+mk('On the shelf and on screen','<div class="study">'+can(i)+'<div class="phoneStage">'+handset(i)+'</div></div><p>Generated raster studies with editable layouts. Fictional sample. Not cleared for production.</p>')+mk('Sample review',history(i)+statusByRoute[i].comments.map(c=>'<p>'+esc(c.asset)+' &nbsp; v'+c.version+' &nbsp; '+esc(c.note)+'</p>').join('')+'<p>Confirm rights, factual claims, print specs and client permission separately. AI images by OpenAI image generation. Model identifier unavailable.</p>')
 document.body.append(deck)
 const imgs=[...deck.querySelectorAll('img')];imgs.forEach(a=>a.loading='eager')
 Promise.all([...imgs.map(a=>a.decode()),document.fonts.ready]).then(()=>window.print()).catch(()=>notice('Print assets missing. Retry with the offline edition.'))
}
async function socialSVG(i){
 const r=routes[i], img=await dataURL('media/'+r.shot+'-900.webp')
 const dark=i===1,word=await getText('rilo/'+i+'-'+(dark?'dark':'light')+'.svg')
 const [ink,paper]=r.colors
 return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1350" viewBox="0 0 1080 1350"><title>Rilo / social study</title><rect width="1080" height="1350" fill="'+paper+'"/><image id="generated-photo" xlink:href="'+img+'" y="'+(dark?214:0)+'" width="1080" height="'+(dark?1136:1350)+'" preserveAspectRatio="xMidYMid slice"/><g id="lettering" fill="'+(dark?ink:paper)+'" font-family="Arial,sans-serif" font-size="27" font-weight="bold" letter-spacing="3">'+[
  '<g transform="rotate(-8 540 1100)">'+sizeSVG(word,110,928,860,322)+'</g><text x="64" y="90">LAGOS / NIGERIA</text><text x="1016" y="90" text-anchor="end">HIBISCUS ZOBO</text>',
  sizeSVG(word,66,32,420,183)+'<text x="1016" y="90" text-anchor="end">HIBISCUS SABDARIFFA</text><text x="1016" y="140" text-anchor="end">PLATE 01</text>',
  sizeSVG(word,211,90,658,188)+'<text x="64" y="1280">HIBISCUS / ZOBO</text><text x="1016" y="1280" text-anchor="end">RILO / LAGOS</text>'
 ][i]+'</g></svg>'
}
async function motionSVG(i){
 const r=routes[i], word=await getText('rilo/'+i+'-light.svg')
 const move=['translateY(46px) rotate(-8deg)','translateY(90px)','translateX(-80px)'][i]
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080"><title>Rilo / '+r.move+'</title><style>@media(prefers-reduced-motion:no-preference){#identity{animation:arrive 3.6s cubic-bezier(.22,.75,.25,1) infinite;transform-origin:540px 540px}#device{animation:turn 3.6s cubic-bezier(.22,.75,.25,1) infinite;transform-origin:540px 540px}}@keyframes arrive{0%,75%,100%{transform:none;opacity:1}17%{opacity:0}23%{transform:'+move+';opacity:0}49%{opacity:1}}@keyframes turn{0%,75%,100%{transform:none}23%{transform:scale(.72) rotate(-16deg)}48%{transform:scale(1.24)}}</style><rect width="1080" height="1080" fill="'+r.colors[0]+'"/><g id="device" opacity=".24">'+sizeSVG(badge(i).replaceAll('currentColor',r.colors[1]),136,136,808,808)+'</g><g id="identity">'+sizeSVG(word,208,380,664,320)+'</g></svg>'
}