function brief(x,p,out,budget,goal,limit,excluded,progress=1){
 const ink='#172333',orange='#bd401e',paper='#f7f6f0'
 function box(a,b,w,h,c){x.fillStyle=c;x.fillRect(a,b,w,h)}
 function text(t,a,b,z,color=ink,width=1100){x.fillStyle=color;x.font='600 '+z+'px "Segoe UI", Arial';x.fillText(t,a,b,width)}
 box(0,0,1280,720,paper);box(0,0,1280,76,ink)
 text('RouteWeave    /    Operations brief',44,49,28,'white')
 text('SIMULATED VENUE',985,47,21,'white')
 text('Gate   /   '+goal+'   /   Exit',44,152,48)
 text((out?'Lifts offline':'Lifts online')+'     •     AED '+budget+' available     •     '+limit+' min limit',45,205,26,orange)
 text(p.count+' of 3',880,151,50);text('profiles served',882,202,25)
 box(44,242,1192,2,ink)
 const names=['Step-free','Low sensory','Combined']
 p.paths.forEach((r,j)=>{
 const y=299+j*75
 text(names[j],45,y,25)
 text(r?'Gate  →  '+r.path.map(i=>edges[i][1]).join('  →  '):'No qualifying journey',270,y,25,r?ink:orange,720)
 text(r?r.time+' min':'Blocked',1080,y,25,r?ink:orange)
 box(44,y+23,1192,1,'#bbbdb9')
 })
 box(0,501,1280,219,ink)
 text('AED '+p.cost+' proposed',45,559,34,'white')
 text(p.checked+' plans checked'+(excluded?'   /   Annex rejected':''),45,607,21,'#dedfd9',500)
 text(p.full>budget?'Full coverage needs AED '+(p.full-budget)+' more':'Verify with staff before use',45,656,23,'#ffbe93')
 let k=0
 edges.forEach((e,j)=>{if(p.mask&1<<j){text(e[5]+'   /   AED '+e[6],620,549+k*83,20,'#ffbe93');text(e[4],620,583+k*83,28,'white');k++}})
 if(!k)text('No work orders',620,580,28,'white')
 box(0,713,1280*progress,7,'#e06438')
}
if(typeof module!=='undefined')module.exports=brief
