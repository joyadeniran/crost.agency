// Layouts remain live, including in the offline edition.
const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const file = path=>path
const esc = value=>String(value??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function tint(i){
 const r=routes[i]
 return 'style="--ink:'+r.colors[0]+';--paper:'+r.colors[1]+';--pop:'+r.colors[2]+';--sky:'+r.colors[3]+';--type:'+r.font+'"'
}
function shot(name,alt='',hero=false,size='32vw'){
 let path='media/'+name+'-'
 return '<img class="photo" src="'+file(path+'480'+'.webp')+'" '+('srcset="'+path+'480.webp 480w, '+path+'900.webp 900w" sizes="(max-width: 500px) 58vw, (max-width: 760px) 74vw, '+size+'"')+' alt="'+alt+'" width="1122" height="1402" '+(hero?'fetchpriority="high"':'loading="lazy" decoding="async"')+'>'
}
function mark(i,tone='light'){
 return '<img class="word" alt="Rilo" src="'+file('rilo/'+i+'-'+tone+'.svg')+'">'
}
function poster(i,hero=false){
 const r=routes[i]
 return '<div class="poster route'+i+'" '+tint(i)+'>'+shot(r.shot,r.alt,hero)+'<div class="imprint">'+mark(i,i===1?'dark':'light')+'</div><span class="cap">'+['LAGOS &nbsp; / &nbsp; NIGERIA','HIBISCUS SABDARIFFA','HIBISCUS &nbsp; / &nbsp; ZOBO'][i]+'</span><span class="edition">'+['HIBISCUS ZOBO','PLATE &nbsp; 01','RILO &nbsp; / &nbsp; LAGOS'][i]+'</span></div>'
}
function badge(i){
 return '<svg class="motif" viewBox="0 0 200 200" fill="none" aria-hidden="true">'+[
 Array.from({length:16},(_,j)=>'<path d="M94 87Q78 41 98 5Q119 35 106 87L100 100Z" transform="rotate('+j*22.5+' 100 100)" fill="currentColor"/>').join(''),
 Array.from({length:7},(_,j)=>'<path d="M100 100Q55 63 100 8Q145 63 100 100" transform="rotate('+j*360/7+' 100 100)" stroke="currentColor" stroke-width="2.4"/>').join(''),
 Array.from({length:11},(_,j)=>'<ellipse cx="100" cy="100" rx="92" ry="'+(90-j*7)+'" stroke="currentColor" stroke-width="1.5"/>').join('')
 ][i]+'</svg>'
}
function label(i){
 return '<div class="labelart route'+i+'" '+tint(i)+'><span>RILO &nbsp; / &nbsp; LAGOS</span>'+mark(i,i===1?'dark':'light')+badge(i)+'<b>HIBISCUS ZOBO</b><span>330 ML</span></div>'
}
function can(i){return '<div class="can">'+shot('Can','Cold can with a proposed Rilo label in afternoon light',false,'50vw')+label(i)+'</div>'}
function handset(i){
 const r=routes[i]
 return '<div class="screen route'+i+'" '+tint(i)+'><div class="screenTop">'+mark(i,'dark')+'<span>LAGOS, NG</span></div>'+shot(r.shot,r.alt,false,'22vw')+'<div class="screenFoot"><strong>'+esc(current(i))+'</strong><button data-serve="'+i+'">How to serve <i></i></button></div></div>'
}
function billboard(i){
 const r=routes[i]
 return '<div class="board route'+i+'" '+tint(i)+'><div>'+mark(i)+'<strong>'+esc(current(i))+'</strong><span>HIBISCUS ZOBO &nbsp; / &nbsp; LAGOS</span></div>'+shot(r.shot,r.alt)+'</div>'
}
function loop(i){
 return '<div class="loop route'+i+'" '+tint(i)+'>'+badge(i)+mark(i)+'<span>HIBISCUS ZOBO</span></div>'
}
