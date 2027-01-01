const {plan,cargo,fleet}=require('./engine'),assert=require('node:assert/strict')
// Independent enumeration over trip permutations, with no deadline ordering.
function oracle(o){
 const times=[o.hold,o.hold]
 function visit(bits){
 let max=0
 cargo.forEach((l,i)=>{
 if(!(bits&1<<i))return
 for(let v=0;v<2;v++){
 if(o.off&1<<v||l[3]>fleet[v][1]||times[v]+l[4]>Math.min(l[5],o.close))continue
 times[v]+=l[4];max=Math.max(max,l[3]+visit(bits^(1<<i)));times[v]-=l[4]
 }
 })
 return max
 }
 return visit(o.confirmed)
}
let n=0,better=0,delta=0
for(const off of [0,1,2])for(const hold of [0,10,20,30,40])for(const close of [60,90,120,150])for(const confirmed of [63,127,31,61,59,55,47,62]){
 const o={off,hold,close,confirmed},p=plan(o)
 assert.equal(p.kg,oracle(o));n++;better+=Number(p.kg>p.greedy);delta+=p.kg-p.greedy
}
console.log({n,better,delta})
assert.equal(plan().kg,930);assert.equal(plan({off:2}).kg,570)
assert.throws(()=>plan({hold:-1}))
const {advise}=require('./engine')
const o={lots:cargo,confirmed:63,close:120}
assert.equal(advise(o).offer.extra,10)
assert.equal(advise(o,1).offer.i,3)
assert.equal(advise(o,9).offer,null)
assert.equal(advise(o).offer.kg,1080)
assert.equal(plan({confirmed:0}).kg,0)

