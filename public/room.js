// Local director workspace. Explicit, reversible actions. Separate state per route and per intake.
let tab='routes', active=0
let pendingBrief={}
const fields={client:'Client',project:'Project',brief:'Original brief',objective:'Objective',audience:'Audience',constraints:'Must keep',channels:'Channels',deliverables:'Deliverables',date:'Review date',policy:'Permissions & boundaries',question:'Working question'}
const panels=[['brief','Brief'],['research','Research'],['routes','Directions'],['review','Review'],['export','Handoff'],['settings','About']]

function field(name,title,value,long=false,required=false,max=420){
 const props=' name="'+name+'" maxlength="'+max+'" '+(required?'required':'')
 return '<label '+(long?'class="wide"':'')+'>'+title+(long?'<textarea rows="2" '+props+'>'+esc(value)+'</textarea>':'<input '+props+' value="'+esc(value)+'">')+'</label>'
}
function formFields(data){return Object.entries(fields).filter(([k])=>!['client','project','policy'].includes(k)).map(([k,v])=>field(k,v,data[k],['brief','policy','question','objective','audience','constraints','deliverables','channels'].includes(k),false,k==='client'||k==='project'?60:420)).join('')}
function missing(data){return Object.keys(fields).filter(k=>k!=='url'&&!data[k]?.trim()).map(k=>fields[k])}
function sourceList(){return evidence.map(([q,a,b,l,url],i)=>'<article class="source"><div><b class="micro">0'+(i+1)+'</b><h3>'+q+'</h3><a rel="noreferrer" target="_blank" href="'+url+'">'+l+' ↗</a></div><div><strong>Observation</strong><p>'+a+'</p><strong>Hypothesis</strong><p>'+b+'</p></div></article>').join('')}
function controls(){
 return '<div class="chooseRow">'+routes.map((r,i)=>'<button data-look="'+i+'" aria-pressed="'+(i===active)+'">'+(i+1)+' &nbsp; '+r.name+(statusByRoute[i].rejected?' · Rejected':i===chosen?' · Chosen':'')+'</button>').join('')+'</div>'
}
function decisionHistory(i){
 const s=statusByRoute[i]
 return '<div class="log"><h4>Decision history</h4>'+(s.history.length?s.history.map(h=>'<p><b>'+esc(h.status)+' &nbsp; / &nbsp; v'+h.version+'</b><br>'+esc(h.reason)+'</p>').join(''):'<p>No decision yet.</p>')+'</div>'
}
function template(section,i){
 const s=statusByRoute[i],r=routes[i],is=i===chosen
 if(section==='pilot')return '<h2>One brief for the pilot.</h2><p>See how the fictional Rilo team could start the conversation. No information is collected here.</p><div class="setting"><strong>Rilo &nbsp; / &nbsp; Launch concept</strong><p>We’re introducing a zobo drink in Lagos. Should we lead with the guest, the ingredient or the moment after dinner? We’d like three routes to compare before our first review.</p><p>Please confirm the fee, timing and AI permissions before we share any working material.</p></div><button class="btn pine" data-room="brief">Explore the sample brief</button>'
 if(section==='settings')return '<h2>About this sample</h2><p>Rilo is fictional. Its artwork and example routes were prepared in advance with AI assistance. Nothing you type is sent to an AI service. Use invented details only.</p><p>Decisions and edits last for this tab. Reload to start over. Downloadable artwork is for concept review only.</p><button class="btn pine" data-room="routes">Compare the three routes</button>'
 if(section==='brief')return '<h2>Rilo launch brief</h2><p>Try changing the working question. Use invented details only. The three prepared directions stay the same. Edits last for this tab.</p><form id="intake" class="fields">'+formFields({...project,...pendingBrief})+'<div class="wide"><p class="hint" id="missing"></p><div class="actions"><button class="btn pine">Save sample edits</button><button type="button" data-savebrief class="textlink">Download this brief</button></div></div></form>'
 if(section==='research')return '<h2>What do we know?</h2><p class="lead">'+esc(project.question||'Add a working question to the brief.')+'</p>'+sourceList()+'<div class="setting"><strong>Still untested</strong><p>Ask dinner guests what they last brought along and how many people shared it. The sources describe a drink and two sellers, not buyer preferences.</p><div class="actions"><button data-room="brief" class="textlink">Correct the brief</button><button data-room="routes" class="btn pine">Compare directions <i></i></button></div></div>'
 if(section==='routes')return '<h2>Which story travels?</h2><p>'+esc(project.question)+'</p><div class="compare">'+routes.map((x,j)=>'<article><button class="openart" data-route="'+j+'" aria-label="Inspect '+x.name+'">'+poster(j)+'</button><div class="micro">'+(statusByRoute[j].rejected?'Rejected':j===chosen?'Selected':'Direction 0'+(j+1))+'</div><h3>'+x.name+'</h3><p>“'+esc(current(j))+'”</p><button class="btn '+(j===chosen?'pine':'outline')+'" data-route="'+j+'">'+(statusByRoute[j].rejected?'Revisit':'Inspect')+' <i></i></button></article>').join('')+'</div><h3 class="trade">The trade-offs</h3><div class="matrix">'+[['original','Originality'],['relevance','Relevance'],['diff','Difference'],['cost','Production'],['risk','Risk']].map(([k,l])=>'<div><b>'+l+'</b>'+routes.map((x,j)=>'<p><strong>0'+(j+1)+' &nbsp;</strong>'+x[k]+'</p>').join('')+'</div>').join('')+'</div><button class="textlink" data-room="research">View the evidence <i></i></button>'
 if(section==='route')return controls()+'<div class="study"><div>'+poster(i)+'<p class="hint">'+r.type+'</p>'+colours(i)+'</div><article><span class="micro">0'+(i+1)+' &nbsp; / &nbsp; '+(s.rejected?'Rejected':is?'Chosen direction':'Proposed direction')+'</span><h2>'+r.name+'</h2><p>'+r.idea+'</p><p><b>First line</b><br>'+esc(current(i))+'</p><p><b>Emotional promise</b><br>'+r.promise+'</p><p><b>Watch for</b><br>'+r.risk+'</p><button class="textlink" data-world="'+i+'">Preview applications <i class="ne"></i></button></article></div><div class="setting">'+(is?'<p>This is your internal choice. Client approval is separate.</p><div class="actions"><button data-room="review" class="btn pine">Review work <i></i></button><button data-clear class="textlink">Release choice</button></div>':s.rejected?'<button data-restore class="btn outline">Restore to shortlist</button>':'<label>Decision note (optional)<textarea id="reason" rows="2" maxlength="260" placeholder="What earns this route a place in the pitch?">'+esc(s.note)+'</textarea></label><p class="hint">Internal direction only. '+(chosen!==null?'This replaces '+routes[chosen].name+'. ':'')+'The client has not reviewed it.</p><div class="decisionbar">'+orc()+'<button class="btn lime" data-pick>Choose this route <i></i></button><button class="textlink" data-reject>Reject route</button></div>')+'</div>'+decisionHistory(i)
 if(section==='review')return controls()+'<div class="micro">Poster &nbsp; / &nbsp; v'+s.versions.length+' &nbsp; / &nbsp; '+s.status+'</div><h2>'+r.name+'</h2><p>Internal review only. Client approval is pending outside Crost.</p><div class="splitReview"><article class="posterSide">'+billboard(i)+'<p class="hint">Current &nbsp; / &nbsp; v'+s.versions.length+'</p><div class="versions">'+s.versions.map((v,j)=>'<p><b>v'+(j+1)+' &nbsp; '+(j===s.versions.length-1?s.status:'Superseded')+'</b><br>'+esc(v)+'</p>').join('')+'</div><div class="sampleState"><b>Example revision request</b><p>“'+r.note+'”</p><p>Suggested line &nbsp; “'+r.rev+'”</p><button class="textlink" data-suggest>Try this edit <i></i></button></div></article><article><form id="copy"><label>Campaign line<input id="headline" name="line" maxlength="32" required value="'+esc(s.edit??current(i))+'"></label><button class="textlink">Save a new version <i></i></button></form><form id="feedback"><label>Comment on<select id="asset" name="asset">'+['Poster','Can label','Mobile page','Motion'].map(a=>'<option '+(a===s.asset?'selected':'')+'>'+a+'</option>').join('')+'</select></label><label>Internal feedback<textarea maxlength="300" name="note" rows="2" placeholder="Add feedback for your team">'+esc(s.feedback)+'</textarea></label><button class="textlink">Add comment <i></i></button></form>'+s.comments.map(c=>'<div class="comment"><b>'+c.asset+' &nbsp; / &nbsp; v'+c.version+'</b><p>'+esc(c.note)+'</p></div>').join('')+'</article></div>'+(is?'<div class="decisionbar"><button data-action="Approved internally" class="btn lime">Approve v'+s.versions.length+' internally</button><button data-action="Revision requested" class="textlink">Request revision</button><button data-action="On hold" class="textlink">Hold</button></div>':'<button class="btn pine" data-route="'+i+'">Choose a route before approval <i></i></button>')+decisionHistory(i)+'<button class="textlink" data-room="export">View handoff <i></i></button>'
 if(section==='export')return controls()+'<h2>Handoff files</h2><p>'+r.name+' &nbsp; / &nbsp; '+(is?s.status:'Unselected study')+' &nbsp; / &nbsp; Internal only</p><div class="actions"><button data-asset="zip" class="btn pine">Download ZIP <i class="down"></i></button><button class="btn outline" data-print>Print / Save PDF</button></div><p class="hint">This sample ZIP includes the route artwork, rules and example evidence. Review notes stay out of the ZIP. No client sign-off or delivery.</p><div class="setting"><h3>Start the next piece</h3><p>'+r.next+' &nbsp; / &nbsp; Reuse the '+r.type+' lettering, palette and this rule.</p>'+colours(i)+'<p>'+r.rule+'</p><button data-asset="json" class="textlink">Save brand rules as JSON <i class="down"></i></button></div><div class="setting"><h3>Provenance</h3><p>Rilo is fictional. The image and blank can are generated with OpenAI image generation. Model identifier unavailable. The wordmark is outlined type. The label and poster are layered SVG layouts with editable elements. Photographs are raster. Rights, copy and print clearance are still open.</p><div class="actions"><button class="textlink" data-asset="photo">Image</button><button class="textlink" data-asset="label">Label SVG</button><button class="textlink" data-asset="board">Poster SVG</button><button class="textlink" data-asset="web">Mobile HTML</button></div></div>'+decisionHistory(i)
 if(section==='mobile'||section==='serve')return '<div class="mobileDemo" '+tint(i)+'>'+handset(i)+'<article><span class="micro">Sample site &nbsp; / &nbsp; '+r.name+'</span><h2>'+(section==='serve'?'How to serve':'Rilo on mobile')+'</h2><p>'+(section==='serve'?r.serve:'Try the serving link in the page. Save a standalone responsive version with the current headline.')+'</p><button class="btn pine" data-asset="web">Download HTML <i class="down"></i></button></article></div>'
}
function openRoom(next,i=dialog.open?active:view,prime=false){
 if(!dialog.open)$('#notice').textContent=''

 active=i;tab=next
 const solo=['pilot','serve','mobile'].includes(next)
 const out=$('#room')
 out.className=solo?'solo':''
 if(next!=='routes'||!out.hasAttribute('data-prepared'))out.innerHTML='<div class="roomHead"><span class="row"><img src="'+file('brand/Crost-symbol-ink.svg')+'" width="30" height="30" alt="Crost"><b>'+(next==='pilot'?'Agency pilot':'Decision room')+'</b></span><span class="micro">Private sample</span><button aria-label="Close workspace" class="round" data-close>×</button></div><div class="roomGrid">'+(solo?'':'<aside class="dark"><b class="micro">Rilo &nbsp; / &nbsp; Sample</b><nav aria-label="Workspace">'+panels.map(([id,t],j)=>'<button '+((next==='route'?'routes':next)===id?'aria-current="page"':'')+' data-room="'+id+'">'+t+'</button>').join('')+'</nav><div class="hint">Local session<br>Nothing sent</div></aside>')+'<div id="pane" tabindex="-1">'+template(next,i)+'</div></div><p id="roomnote" role="status"></p>'
 if(prime){out.setAttribute('data-prepared','');return}
 out.removeAttribute('data-prepared')
 if(!dialog.open)dialog.showModal()
 document.body.style.overflow='hidden'
 out.scrollTop=0
 $('#pane').focus({preventScroll:true})
 const n=$('aside [aria-current]');if(n&&window.innerWidth>640&&window.innerWidth<861)n.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'})
 if(next==='brief')checkBrief()
 if(next==='route'&&$('.decisionbar .orc')){$('.decisionbar .orc').innerHTML=handoffFrame('review',0,{still:true})}
}
dialog.onclose=()=>document.body.style.overflow=''
function record(i,state,why){
 const s=statusByRoute[i];s.status=state
 s.history.push({status:state,version:s.versions.length,reason:why||'No note added.'})
}
function checkBrief(){
 const data=Object.fromEntries(new FormData($('#intake')))
 const absent=missing({...project,...data})
 $('#missing').textContent=absent.length?'Still needed — '+absent.join(', '):'All fields covered. Check the details before review.'
 return data
}
dialog.addEventListener('input',e=>{
 const t=e.target,s=statusByRoute[active]
 if(t.closest('#intake'))Object.assign(pendingBrief,checkBrief())
 if(t.id==='reason')s.note=t.value
 if(t.id==='headline')s.edit=t.value
 if(t.name==='note')s.feedback=t.value
 if(t.name==='asset')s.asset=t.value

})

function addComment(){
 const data=Object.fromEntries(new FormData($('#feedback'))),s=statusByRoute[active]
 if(!data.note.trim())return false
 s.comments.push({...data,version:s.versions.length});s.feedback=''
 return true
}
dialog.addEventListener('submit',e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(e.target)),s=statusByRoute[active]
 if(e.target.id==='intake'){
  Object.assign(project,pendingBrief,data);pendingBrief={};refresh();openRoom('research');notice('Sample updated in this tab. Check the evidence against your edits.')

 }

 if(e.target.id==='copy'){
  const line=data.line.trim()
  if(!line||line===current(active))return notice('Enter a different campaign line to save a version.')
  s.versions.push(line);s.edit=null;record(active,'Proposed','Edited campaign line. A fresh review is needed.');refresh(active);openRoom('review');notice('New version saved. Review before approval.')
 }
 if(e.target.id==='feedback'){if(!addComment())return notice('Add a comment first.');openRoom('review');notice('Comment saved locally.')}
})
dialog.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset,s=statusByRoute[active]
 if('close'in d)dialog.close()
 if('look'in d)openRoom(tab,+d.look)
 if('pick'in d){
  if(chosen!==null&&chosen!==active)record(chosen,'Superseded','A different route was chosen.')
  chosen=active;record(active,'Direction chosen',s.note)
  rotate(active-preview);dialog.close()
  const index=active
  if(reduced.matches){refresh(index);gesture('done');revealChoice(index)}
  else{
   revealChoice(index)
   requestAnimationFrame(()=>requestAnimationFrame(()=>{if(chosen===index){refresh(index);gesture('done')}}))
  }
 }
 if('restore'in d||'reject'in d||'clear'in d){
  s.rejected='reject'in d
  if('clear'in d)chosen=null
  record(active,s.rejected?'Rejected':'Proposed',s.note||('clear'in d?'Choice released.':''))
  refresh(active);openRoom('routes');notice(s.rejected?'Route rejected. It remains available.':'Back on the shortlist.')
 }
 if('suggest'in d){$('#headline').value=routes[active].rev;s.edit=$('#headline').value;$('#headline').focus();notice('Suggested edit inserted. Save to create a version.')}
 if('action'in d&&active===chosen){
  if($('#headline').value.trim()!==current(active))return notice('Save the edited line or restore the current wording before recording a decision.')
  const note=$('[name=note]').value.trim()
  if(d.action==='Revision requested'&&!note&&!s.comments.length){$('[name=note]').focus();return notice('Add the change you need first.')}
  if(note)addComment()
  record(active,d.action,note||(d.action==='Revision requested'?s.comments.at(-1)?.note:'Internal only.'))
  refresh(active);openRoom('review');notice(d.action+'. No client action taken.')
 }
 if('savebrief'in d)save('Rilo-brief.json',JSON.stringify({...project,...pendingBrief,...checkBrief()},null,2),'application/json')

 if('print'in d)printPack(active)
})

// Prepare the first comparison when the page is idle. No choice is made.
function primeRoom(){
 if(!dialog.open&&!dialog.firstElementChild)openRoom('routes',0,true)
}
if('requestIdleCallback' in window)requestIdleCallback(primeRoom,{timeout:1800})
else setTimeout(primeRoom,900)