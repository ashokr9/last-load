function paint(x,o,r,caption='',fraction=1){
 const ink='#22251e',grey='#5c6259',orange='#ff6839',lime='#cdf18b',cream='#f6f4ed'
 const {base:p}=r
 function rect(a,b,w,h,c){x.fillStyle=c;x.fillRect(a,b,w,h)}
 function text(t,a,b,z,c=ink,w=1200,font='Arial'){x.fillStyle=c;x.font='bold '+z+'px '+font;x.fillText(t,a,b,w)}
 rect(0,0,1280,720,ink)
 for(let n=0;n<3;n++){x.save();x.translate(49+19*n,37);x.transform(1,0,-.35,1,0,0);rect(0,0,12,30,orange);x.restore()}
 text('LAST LOAD',116,63,30,cream)
 text('18:00 — 20:00     /     SIMULATION',780,62,24,cream,450,'Consolas')
 text(p.kg+' kg',42,179,98,cream,450)
 text('PLANNED FOR REUSE',49,225,23,cream,430,'Consolas')
 text(p.greedy+' kg',555,170,57,cream)
 text('HEAVIEST FIRST',558,224,23,cream,320,'Consolas')
 text('+'+(p.kg-p.greedy)+' kg',928,170,57,lime,300)
 text('DIFFERENCE',930,224,23,lime,290,'Consolas')
 rect(0,269,1280,327,'#fff')
 for(let j=0;j<=4;j++){
 const a=200+j*250
 rect(a,338,1,224,'#d8d9d0');text(['18:00','18:30','19:00','19:30','20:00'][j],a-35,319,23,grey,115,'Consolas')
 }
 for(let v=0;v<2;v++){
 const y=350+v*108
 text('Van '+(v+1),43,y+38,32)
 text((o.off&1<<v)?'OFFLINE':fleet[v][1]+' kg',44,y+72,21,grey)
 rect(200,y,1000,88,'#f1f0e9')
 if(o.off&1<<v)text('Unavailable',223,y+55,25,grey)
 }
 for(const [i,v,s,e] of p.rows){
 const a=200+s*1000/120,y=350+v*108,w=(e-s)*1000/120-4
 rect(a,y,w*fraction,88,v?lime:orange)
 if(fraction>.93){
 text(o.lots[i][0]+'   '+['Plinths','Tables','Tiles','Chairs','Fabric','Crates','Letters'][i],a+12,y+34,25,ink,w-24)
 text(o.lots[i][3]+' kg',a+12,y+68,22,ink,w-24)
 }}
 text(caption||p.rows.length+' lots scheduled   /   '+p.checked+' feasible assignments checked',44,650,31,lime,1180)
 text('One trip per lot    •    Acceptance required    •    No deliveries made',45,692,22,cream)
}
if(typeof module!=='undefined')module.exports=paint
