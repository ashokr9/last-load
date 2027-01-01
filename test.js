const assert=require('node:assert/strict')
const {solve,edges,profiles}=require('./agent')
let cases=0
for(const goal of ['Hall','Studio'])for(const out of [false,true])for(const limit of [10,15,20,30])for(const blocked of [0,64,1024,2047]){
 let last=0
 for(const budget of [0,90,200,310,320,400,1500]){
 const p=solve(budget,out,goal,limit,blocked)
 assert(p.cost<=budget && p.count>=last && !(p.mask&blocked))
 assert.equal(p.count===3,p.full<=budget)
 last=p.count
 p.paths.forEach((r,i)=>{
 if(!r)return
 let at='Gate',time=0,hit=false
 for(const j of r.path){
 const [a,b,t,k]=edges[j]
 assert.equal(a,at)
 assert((p.mask&1<<j)||(!profiles[i][1].includes(k)&&!(out&&k==='lift')))
 time+=t;at=b;hit ||= at===goal
 }
 assert(hit&&time===r.time&&time<=limit&&at==='Exit')
 })
 cases++
 }}
assert.equal(solve(400,true,'Studio',20).cost,320)
console.log(cases,'scenarios passed')
assert.throws(()=>solve(-1,true,'Hall',20),RangeError)
assert.throws(()=>solve(400,true,'Unknown',20),RangeError)
assert.equal(solve(320,true,'Studio',20,64).mask,1056)
assert.equal(solve(300,true,'Studio',20).count,1)
