'use strict'
const cargo=[
 ['A','Display plinths','Art studio',180,40,60],
 ['B','Folding tables','Training centre',240,50,100],
 ['C','Carpet tiles','Workshop',300,60,120],
 ['D','Stacking chairs','Youth club',150,30,40],
 ['E','Fabric backdrops','Theatre',90,20,90],
 ['F','Storage crates','Community hub',120,30,120],
 ['G','Foam lettering','Makerspace',80,20,60]
]
const fleet=[['Van 1',300],['Van 2',200]]
// Each whole lot makes one trip from the hall to a recipient and back.
// Earliest-deadline ordering is sufficient on each van with all lots ready at zero.
function plan({lots=cargo,off=0,hold=0,close=120,confirmed=63,locked=[]}={}){
 if(lots.length!==7||!lots.every(l=>l.slice(3,6).length===3&&l.slice(3,6).every(v=>Number.isInteger(v)&&v>0&&v<=999))||![off,hold,close,confirmed].every(v=>Number.isInteger(v)&&v>=0)||off>3||confirmed>127||close>240||hold>240)throw Error('Invalid shift')
 const start=[0,0],prefix=[],taken=new Set()
 for(const [i,v] of locked){
 if(!lots[i]||!fleet[v]||taken.has(i)||!(confirmed&1<<i)||lots[i][3]>fleet[v][1])throw Error('Invalid history')
 taken.add(i);prefix.push([i,v,start[v],start[v]+=lots[i][4]])
 }
 const order=lots.map((_,i)=>i).filter(i=>!taken.has(i)&&(confirmed&1<<i)).sort((a,b)=>lots[a][5]-lots[b][5]||a-b)
 const base=prefix.reduce((s,[i])=>s+lots[i][3],0)
 let best={kg:-1},checked=0
 function allowed(i,v,time){
 return !(off&1<<v)&&lots[i][3]<=fleet[v][1]&&time+lots[i][4]<=Math.min(close,lots[i][5])
 }
 function search(j,time,rows,kg){
 if(j===order.length){
 checked++
 const end=Math.max(...rows.map(r=>r[3]),0)
 if(kg>best.kg||kg===best.kg&&(rows.length>best.rows.length||rows.length===best.rows.length&&end<best.end))best={kg,rows,end}
 return
 }
 const i=order[j]
 for(let v=0;v<2;v++)if(allowed(i,v,time[v])){
 const next=time.slice();next[v]+=lots[i][4]
 search(j+1,next,rows.concat([[i,v,time[v],next[v]]]),kg+lots[i][3])
 }
 search(j+1,time,rows,kg)
 }
 const initial=start.map(t=>Math.max(t,hold))
 search(0,initial.slice(),prefix,base)
 // Compare against heaviest eligible lot first, with the earliest available van.
 let greedy=base
 const times=initial.slice()
 for(const i of order.slice().sort((a,b)=>lots[b][3]-lots[a][3])){
 const v=[0,1].filter(v=>allowed(i,v,times[v])).sort((a,b)=>times[a]-times[b])[0]
 if(v!==undefined){greedy+=lots[i][3];times[v]+=lots[i][4]}
 }
 const free=[0,0],seen=new Set()
 let sum=0
 for(const [i,v,s,e] of best.rows){
 const l=lots[i]
 if(seen.has(i)||!(confirmed&1<<i)||l[3]>fleet[v][1]||s<free[v]||e-s!==l[4]||e>l[5]||(!taken.has(i)&&(s<hold||e>close||off&1<<v)))throw Error('Schedule verification failed')
 free[v]=e;seen.add(i);sum+=l[3]
 }
 if(sum!==best.kg||greedy>sum)throw Error('Mass check failed')
 const skipped=lots.flatMap((l,i)=>seen.has(i)?[]:[[i,!(confirmed&1<<i)?'No acceptance':!fleet.some((v,k)=>!(off&1<<k)&&v[1]>=l[3])?'No suitable van':hold+l[4]>Math.min(close,l[5])?'Window closed':'Competing trips']])
 return {...best,greedy,checked,skipped}
}
if(typeof module!=='undefined')module.exports={plan,cargo,fleet}
function advise(o,refused=0){
 const base=plan(o)
 let offer=null
 for(const extra of [10,20,30])o.lots.forEach((l,i)=>{
 if(!(o.confirmed&1<<i)||refused&1<<i||l[5]+extra>o.close)return
 const lots=o.lots.map(a=>a.slice());lots[i][5]+=extra
 const p=plan({...o,lots})
 if(p.kg>base.kg&&(!offer||p.kg>offer.kg))offer={i,extra,kg:p.kg,gain:p.kg-base.kg,lots}
 })
 return {base,offer}
}
if(typeof module!=='undefined')module.exports.advise=advise

