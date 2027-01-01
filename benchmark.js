const {solve,edges,profiles}=require('./agent')
const stress=require('./stress'),assert=require('node:assert/strict')
const times=[]
let full=0,fragile=0,protectedCount=0
for(const goal of ['Hall','Studio'])for(const out of [false,true])for(const limit of [10,15,20,30])for(const blocked of [0,64,1024,2047])for(const budget of [0,90,200,310,320,400,1500]){
 const start=performance.now()
 const {standard:p,robust:r}=stress(edges,profiles,{goal,out,limit,blocked,budget})
 times.push(performance.now()-start)
 const old=solve(budget,out,goal,limit,blocked)
 assert.deepEqual([p.count,p.cost,p.minutes],[old.count,old.cost,old.total])
 if(p.count===3){full++;if(p.worst<3)fragile++}
 if(r){
 if(r.cost<=budget)protectedCount++
 for(const bit of [0,...r.losses.map(l=>l.bit)])assert.equal(solve(r.cost,true===out,goal,limit,2047^(r.mask^bit)).count,3)
 }
}
times.sort((a,b)=>a-b)
console.log({cases:times.length,full,fragile,protectedCount,p95ms:times[Math.ceil(times.length*.95)-1]})
const x=stress(edges,profiles,{goal:'Studio',out:true,limit:20,budget:320})
console.log(JSON.stringify(x))
