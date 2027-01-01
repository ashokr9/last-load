const byId=id=>document.getElementById(id)
let record
function report(){
 const conditions={out:true,goal:'Studio',limit:20,blocked:byId('reject').checked?64:0,budget:Number(byId('money').value)}
 const {standard,robust,checked}=stressTest(edges,profiles,conditions)
 const name=bit=>edges[Math.log2(bit)][4]
 const describe=p=>'<strong>AED '+p.cost+' · '+p.count+'/3 profiles</strong><p>'+p.losses.map(l=>name(l.bit)).join(' + ')+'</p>'+p.losses.map(l=>'<div class="order">If unavailable — '+name(l.bit)+'<b>'+l.remaining+'/3 remain</b></div>').join('')
 byId('checked').textContent=checked+' combinations'
 byId('path').innerHTML='<h2>Lowest cost at best coverage</h2>'+describe(standard)+'<hr><h2>Full coverage after any one loss</h2>'+(robust?'<p>'+(robust.cost>conditions.budget?'Over budget by AED '+(robust.cost-conditions.budget)+'. Hold for review.':'Within budget. Awaiting site review.')+'</p>'+describe(robust):'<p>No qualifying plan. Escalate to venue operations.</p>')
 record={simulation:true,conditions,checked,standard,robust:robust||null,edges,profiles,verifiedOnSite:false}
}
byId('money').onchange=byId('reject').onchange=report
byId('print').onclick=()=>window.print()
byId('export').onclick=()=>{
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}))
 a.download='routeweave-review.json';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
report()
