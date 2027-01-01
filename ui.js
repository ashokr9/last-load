const el=id=>document.getElementById(id)
let veto=0,selected=2
const nodes={Gate:[70,210],Atrium:[245,102],Desk:[245,320],Hall:[505,102],Studio:[505,320],Exit:[690,210]}
const tracks=['70 210 70 102 245 102','70 210 70 320 245 320','245 102 505 102','245 320 505 102','245 102 245 320','505 102 505 320','245 320 505 320','505 320 690 320 690 210','505 102 690 102 690 210','70 210 137 210 245 102','245 102 295 52 455 52 505 102']
el('model').innerHTML=edges.map(([a,b,t,k,name,,c])=>'<p>'+a+' → '+b+' / '+t+' min / '+k+(name?' / '+name+' AED '+c:'')+'</p>').join('')
function render(){
 el('notice').textContent=''
 const budget=+el('budget').value,limit=+el('limit').value,out=el('out').checked,goal=el('goal').value
 el('amount').value=budget;el('mins').value=limit
 document.querySelector('h1').textContent=goal+' access'
 const base=solve(0,out,goal,limit),p=solve(budget,out,goal,limit,veto)
 const r=p.paths[selected]
 el('status').textContent=out?'LIFTS OFFLINE':'LIFTS ONLINE'
 el('map').innerHTML='<svg role="img" aria-label="Schematic of selected journey" viewBox="0 0 760 410"><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#36435a"/></pattern></defs><rect width="760" height="410" fill="url(#grid)"/>'+
 tracks.map((t,i)=>'<polyline points="'+t+'" fill="none" stroke="'+(out&&edges[i][3]==='lift'&&!(p.mask&1<<i)?'#f97f72':'#42546f')+'" stroke-width="4" stroke-dasharray="'+(out&&edges[i][3]==='lift'?'8 6':'none')+'"/>').join('')+
 (r?'<polyline class="draw" pathLength="1" points="'+r.path.map(i=>tracks[i]).join(' ')+'" fill="none" stroke="#bef474" stroke-width="8" stroke-linejoin="round"/>':'')+
 Object.entries(nodes).map(([name,[x,y]])=>'<g transform="translate('+x+' '+y+')"><circle r="11" fill="#111c30" stroke="white" stroke-width="5"/><rect x="-47" y="17" width="94" height="32" rx="6" fill="#111c30"/><text y="40" text-anchor="middle" fill="white" font-size="21" font-weight="600">'+name+'</text></g>').join('')+'</svg>'
 el('routes').innerHTML=profiles.map(([name],i)=>'<button aria-pressed="'+(i===selected)+'" data-profile="'+i+'">'+name+'<span>'+(p.paths[i]?p.paths[i].time+' min':'Blocked')+'</span></button>').join('')
 el('path').textContent=r?'Gate → '+r.path.map(i=>edges[i][1]).join(' → ')+'  ·  '+(limit-r.time)+' min to spare':'No route meets these requirements in the proposed plan.'
 let html='<small>PROPOSED PLAN / '+p.checked+' OPTIONS CHECKED</small><br><strong>AED '+p.cost+' · '+p.count+'/3 profiles</strong><p>'+(p.full==null?'No complete solution under these restrictions.':p.full>budget?'Add AED '+(p.full-budget)+' to serve all three.':'Minimum cost for full coverage. Without changes, '+base.count+' of 3 qualify.')+'</p>'
 edges.forEach(([a,b,,,name,owner,c],i)=>{
 const bit=1<<i
 if((p.mask|veto)&bit){
 const alt=veto&bit?null:solve(budget,out,goal,limit,veto|bit)
 html+='<div class="order"><div><b>'+name+'</b><br>'+owner+' · AED '+c+'<br>'+a+' → '+b+(alt?'<br><small>AFTER REPLANNING '+alt.count+'/3 · AED '+alt.cost+'</small>':'')+'</div><button data-bit="'+i+'">'+(veto&bit?'Restore':'Reject')+'</button></div>'
 }})
 el('result').innerHTML=html
 audit({budget,out,goal,limit,blocked:veto},p)
}
el('routes').onclick=e=>{const b=e.target.closest('button');if(b){selected=+b.dataset.profile;render();el('routes').children[selected].focus()}}
el('result').onclick=e=>{if(e.target.dataset.bit!==undefined){veto^=1<<Number(e.target.dataset.bit);render()}}
for(const id of ['budget','limit','goal','out'])el(id).oninput=render
el('reset').onclick=()=>{el('notice').textContent='';el('incident').value='Both lifts offline. Studio. AED 640. 20 minutes.';selected=2;veto=0;el('goal').value='Studio';el('out').checked=true;el('budget').value=320;el('limit').value=20;render()}
el('print').onclick=()=>window.print()
let packet
function audit(input,plan){
 packet=null
 el('review').disabled=true
 const {standard,robust,checked}=stressTest(edges,profiles,input)
 if(standard.cost!==plan.cost||standard.count!==plan.count||standard.minutes!==plan.total||standard.mask!==plan.mask){
  el('audit').textContent='Independent checks disagree. Stop for manual review.'
  return
 }
 const actions=p=>p.losses.map(l=>edges[Math.log2(l.bit)][4]).join(' + ')||'No changes needed'
 const rows=standard.losses.map(l=>'<div class="order"><span>Lose '+edges[Math.log2(l.bit)][4].toLowerCase()+'</span><b>'+l.remaining+'/3 remain</b></div>').join('')
 const outcome=!robust?'No complete fallback. Escalate to operations.':robust.cost>input.budget?'Hold • AED '+(robust.cost-input.budget)+' over budget':'Within budget • site review required'
 el('audit').innerHTML='<h2>Without replanning · '+standard.worst+'/3 profiles</h2>'+rows+'<p>Each change is removed separately without replacement.</p><h2>'+outcome+'</h2>'+(robust?'<p>Resilient proposal · AED '+robust.cost+'<br>'+actions(robust)+'</p>':'')+'<p>'+checked+' combinations replayed. Costs assume all proposed changes are prepared together. Compatibility and setup times need staff confirmation.</p>'
 packet={mode:'simulation',input,standard,robust:robust||null,checked,outcome,edges,profiles,approved:false}
 el('review').disabled=false
 el('deny').textContent=veto&64?'Release annex veto':'Annex booked'
}
function parseIncident(text){
 const m=/^(?:both )?lifts (offline|online|down)[.,] +(studio|hall)[.,] +aed (\d{1,4})[.,] +(\d{1,2}) (?:min|minutes)\.?(?: +(annex booked|annex unavailable)\.?)?$/i.exec(text.trim())
 if(!m||+m[3]>1500||+m[3]%10||+m[4]<10||+m[4]>30)return null
 return {out:m[1].toLowerCase()!=='online',goal:m[2].toLowerCase()==='hall'?'Hall':'Studio',budget:+m[3],limit:+m[4],block:!!m[5]}
}
el('run').onclick=()=>{
 const m=parseIncident(el('incident').value)
 if(!m){el('notice').textContent='No change applied. Try “Lifts down. Hall. AED 320. 20 minutes.” Budget 0–1500 in tens, time 10–30.';return}
 el('out').checked=m.out
 for(const k of ['goal','budget','limit'])el(k).value=m[k]
 if(m.block)veto|=64
 render()
 el('notice').textContent='Applied. Prior vetoes stay active until restored.'
}
el('deny').onclick=()=>{veto^=64;render()}
el('review').onclick=()=>{
 if(!packet)return
 const a=document.createElement('a')
 a.download='routeweave-review.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(packet,null,2)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
render()
el('export').onclick=()=>{
 const c=document.createElement('canvas');c.width=1280;c.height=720
 const b=+el('budget').value,o=el('out').checked,g=el('goal').value,l=+el('limit').value
 brief(c.getContext('2d'),solve(b,o,g,l,veto),o,b,g,l,veto&64)
 const a=document.createElement('a');a.download='RouteWeave-brief.png';a.href=c.toDataURL();a.click()
}
