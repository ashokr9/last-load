const assert=require('node:assert/strict')
Object.assign(global,require('./agent'),{stressTest:require('./stress')})
const {scenario,scene}=require('./replay')
for(let i=0;i<5;i++){
 const args=scene(i),s=scenario(...args)
 const actual=solve(s.p.cost,true,'Studio',20,2047^(s.p.mask^args[3]))
 assert.equal(actual.count,[3,0,3,3,3][i])
 assert.equal(s.p.worst,[0,0,1,3,3][i])
}
for(const b of [0,120,300,320,400,640,900,2000])for(let blocked=0;blocked<2048;blocked+=17){
 const s=scenario(b,blocked,true)
 assert(s.p.cost<=b&&!(s.p.mask&blocked))
 for(const l of s.p.losses)assert.equal(solve(b,true,'Studio',20,2047^(s.p.mask^l.bit)).count,l.remaining)
}
console.log('Drill checks passed')
