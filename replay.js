'use strict'
// The live rehearsal and the slide-four video run this same simulation.
function scenario(budget,blocked,preferBackup){
 const {standard,robust,checked}=stressTest(edges,profiles,{goal:'Studio',limit:20,out:true,blocked,budget})
 const p=preferBackup&&robust&&robust.cost<=budget?robust:standard
 const ready=robust&&robust.cost<=budget
 return {budget,blocked,standard,robust,checked,p,ready}
}
function paintDrill(x,state,loss,seconds){
 const {p,budget,blocked,robust,checked}=state
 const active=loss&&p.mask&loss?loss:0
 const now=solve(p.cost,true,'Studio',20,2047^(p.mask^active))
 const ink='#102638',muted='#526879',white='#ffffff',green='#006d60',rust='#b43a20',mint='#97f0ca'
 function box(a,b,w,h,c){x.fillStyle=c;x.fillRect(a,b,w,h)}
 function text(t,a,b,z,color=ink,width=1190){x.font='600 '+z+'px "Segoe UI",Arial';x.fillStyle=color;x.fillText(t,a,b,width)}
 function dot(a,b,r,c){x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,Math.PI*2);x.fill()}
 box(0,0,1280,720,'#f5f5ee')
 text('ROUTEWEAVE     /     DUBAI     /     SIMULATION',42,52,21,green)
 text('Both lifts offline     ·     20 min limit',817,52,22,muted)
 const event=active===64?'Ground annex unavailable':active?'Lost measure · '+edges[Math.log2(active)][4]:blocked?'Replanned after staff veto':p===robust?'Backup measures prepared':'Lowest-cost recovery'
 text(event,40,124,47,ink,820)
 text('AED '+p.cost+' / '+budget,920,120,34,ink,310)
 box(40,164,725,400,ink)
 const nodes=[[105,358],[280,250],[280,460],[530,250],[530,460],[698,358]]
 const tracks=[[0,[105,250],1],[0,[105,460],2],[1,3],[2,3],[1,2],[3,4],[2,4],[4,[698,460],5],[3,[698,250],5],[0,[172,358],1],[1,[320,210],[490,210],3]]
 function line(j,c,w){
 const points=tracks[j].map(k=>Array.isArray(k)?k:nodes[k])
 x.beginPath();for(const [a,b] of points)x.lineTo(a,b)
 x.strokeStyle=c;x.lineWidth=w;x.lineJoin='round';x.stroke()
 }
 tracks.forEach((_,j)=>line(j,'#476073',4))
 const r=now.paths[2]
 if(r){
 for(const j of r.path)line(j,mint,8)
 x.setLineDash([3,25]);x.lineDashOffset=-seconds*36
 for(const j of r.path)line(j,green,5)
 x.setLineDash([]);x.lineDashOffset=0
 }
 nodes.forEach(([a,b],i)=>{
 dot(a,b,11,white);dot(a,b,6,ink)
 const label=['Gate','Atrium','Desk','Hall','Studio','Exit'][i]
 box(a-42,b+16,84,30,ink);x.textAlign='center';text(label,a,b+39,22,white);x.textAlign='left'
 })
 text('Combined route   /   '+(r?r.time+' minutes':'No qualifying path'),70,539,21,r?mint:'#ffb9a5')
 text('Access profiles served',800,195,24,muted)
 text(now.count+' of 3',797,273,72,now.count===3?green:rust)
 now.paths.forEach((path,i)=>{
 const y=327+i*53
 text(profiles[i][0],800,y,24)
 text(path?path.time+' min':'Blocked',1115,y,24,path?green:rust)
 box(800,y+15,435,1,'#c4ccc7')
 })
 text(checked+' combinations checked',800,503,22,muted)
 text('Worst after one loss    '+p.worst+'/3',800,545,24,p.worst===3?green:rust)
 box(0,595,1280,125,ink)
 text(active?'Failure test only. No substitute added.':!robust?'Escalate. No single-loss backup remains.':p===robust?'One loss covered. Staff review required.':'Single-loss coverage costs AED '+robust.cost+'.',40,644,28,mint)
 text(p.losses.filter(l=>l.bit!==active).map(l=>edges[Math.log2(l.bit)][4]).join('   +   ')||'No active interventions',40,690,23,white,1200)
}
function scene(n){
 return [[320,0,false,0],[320,0,false,64],[320,64,false,0],[640,0,true,0],[640,0,true,64]][n]
}
if(typeof module!=='undefined')module.exports={scenario,paintDrill,scene}


