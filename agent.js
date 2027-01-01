const edges=[
 ['Gate','Atrium',3,'steps','Open west ramp','Facilities',180],
 ['Gate','Desk',5,'noise','Move queue barriers','Stewards',90],
 ['Atrium','Hall',3,'lift','Activate backup lift','Facilities',300],
 ['Desk','Hall',5,'steps','Open level link','Operations',220],
 ['Atrium','Desk',2,'noise','Pause foyer audio','AV',60],
 ['Hall','Studio',3,'noise','Quiet session','Programme',120],
 ['Desk','Studio',6,'lift','Open ground annex','Operations',260],
 ['Studio','Exit',3,'clear','', '',0],
 ['Hall','Exit',5,'clear','','',0],
 ['Gate','Atrium',6,'clear','','',0],
 ['Atrium','Hall',4,'steps','Open side ramp','Operations',200]
]
const profiles=[['Step-free',['steps']],['Low sensory load',['noise']],['Combined',['steps','noise']]]
function route(mask,avoid,out,goal){
 const q=[[0,'Gate',false,[]]],seen=new Set()
 while(q.length){
  q.sort((a,b)=>a[0]-b[0])
  let [time,at,visited,path]=q.shift()
  visited ||= at===goal
  if(at==='Exit'&&visited)return {time,path}
  const key=at+visited
  if(seen.has(key))continue
  seen.add(key)
  edges.forEach(([a,b,t,type],i)=>{
   if(a!==at||(!(mask&1<<i)&&(avoid.includes(type)||out&&type==='lift')))return
   q.push([time+t,b,visited,[...path,i]])
  })
 }
}
// Reuse shortest journeys across budgets, time limits and staff vetoes.
const cache=new Map()
function candidates(out,goal){
 const key=JSON.stringify([out,goal])
 if(cache.has(key))return cache.get(key)
 const masks=[0],rows=[]
 edges.forEach((edge,i)=>{
  if(edge[6])masks.push(...masks.map(m=>m|(1<<i)))
 })
 for(const mask of masks){
  const cost=edges.reduce((n,e,i)=>n+((mask&1<<i)?e[6]:0),0)
  rows.push({mask,cost,routes:profiles.map(p=>route(mask,p[1],out,goal))})
 }
 cache.set(key,rows)
 return rows
}
function solve(budget,out,goal,limit,blocked=0){
 if(!Number.isFinite(budget)||budget<0||!Number.isFinite(limit)||limit<0||
    !['Studio','Hall'].includes(goal)||typeof out!=='boolean')throw RangeError('Invalid rehearsal conditions')
 let best,full,checked=0
 for(const {mask,cost,routes} of candidates(out,goal)){
  if(mask&blocked)continue
  const paths=routes.map(p=>p&&p.time<=limit?{time:p.time,path:[...p.path]}:null)
  const count=paths.filter(Boolean).length,total=paths.reduce((n,p)=>n+(p?.time||0),0)
  const plan={cost,paths,count,total,mask}
  if(count===3&&(!full||cost<full.cost))full=plan
  if(cost>budget)continue
  checked++
  if(!best||count>best.count||count===best.count&&(cost<best.cost||cost===best.cost&&total<best.total))best=plan
 }
 return {...best,full:full?.cost,checked}
}
if(typeof module!=='undefined')module.exports={solve,edges,profiles}
