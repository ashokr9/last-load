'use strict'
// Independent exhaustive replay for the six-node demo. Never use this as a field clearance.
function stressTest(links, requirements, {goal,out,limit,blocked=0,budget}) {
 if (!['Hall','Studio'].includes(goal)||typeof out!=='boolean'||![limit,budget,blocked].every(n=>Number.isSafeInteger(n)&&n>=0)||links.length>16)throw Error('Invalid rehearsal')
 const bits=links.flatMap((e,i)=>e[6]?[1<<i]:[])
 const masks=[0]
 for(const bit of bits)if(!(blocked&bit))masks.push(...masks.map(m=>m|bit))
 // Enumerate complete journeys once. Each stores the changes it needs.
 const options=requirements.map(([,avoid])=>{
  const paths=[]
  function walk(at,hit,minutes,needed,trace,seen){
   const key=at+'/'+hit
   if(minutes>limit||seen.includes(key))return
   if(at==='Exit'){if(hit)paths.push({minutes,needed,trace});return}
   links.forEach(([from,to,t,kind,,,price],i)=>{
    if(from!==at)return
    const fix=avoid.includes(kind)||(out&&kind==='lift')
    if(fix&&!price)return
    walk(to,hit||to===goal,minutes+t,needed|(fix?1<<i:0),trace.concat(i),seen.concat(key))
   })
  }
  walk('Gate',false,0,0,[],[])
  return paths.sort((a,b)=>a.minutes-b.minutes)
 })
 const rows=new Map(masks.map(mask=>{
  const paths=options.map(list=>list.find(r=>(mask&r.needed)===r.needed)||null)
  const cost=links.reduce((n,e,i)=>n+((mask&(1<<i))?e[6]:0),0)
  return [mask,{mask,cost,paths,count:paths.filter(Boolean).length,minutes:paths.reduce((n,r)=>n+(r?.minutes||0),0)}]
 }))
 const sorted=[...rows.values()].sort((a,b)=>b.count-a.count||a.cost-b.cost||a.minutes-b.minutes||a.mask-b.mask)
 function inspect(p){
  const losses=bits.filter(b=>b&p.mask).map(bit=>({bit,remaining:rows.get(p.mask^bit).count}))
  return {...p,losses,worst:Math.min(p.count,...losses.map(l=>l.remaining))}
 }
 const standard=inspect(sorted.find(r=>r.cost<=budget))
 const robust=sorted.filter(r=>r.count===requirements.length).map(inspect).find(r=>r.worst===requirements.length)
 return {standard,robust,checked:rows.size}
}
if(typeof module!=='undefined')module.exports=stressTest
