const $=id=>document.getElementById(id)
let o,r,refused,version=0,events=[]
function note(t){events.unshift(t);$('log').replaceChildren(...events.slice(0,4).map(s=>{const li=document.createElement('li');li.textContent=s;return li}))}
function clock(m){return (18+Math.floor(m/60))+':'+String(m%60).padStart(2,'0')}
function load(){
 o={lots:cargo.map(l=>l.slice()),off:0,hold:0,confirmed:63,close:120}
 refused=0;events=[];$('hold').value='0';$('van0').checked=$('van1').checked=true
 $('rows').replaceChildren()
 o.lots.forEach((l,i)=>{
 const row=$('rows').insertRow()
 const input=document.createElement('input');input.type='checkbox';input.checked=!!(o.confirmed&1<<i);input.setAttribute('aria-label','Accepted '+l[1])
 input.onchange=()=>{o.confirmed^=1<<i;run(l[1]+' acceptance updated.')}
 row.insertCell().append(input)
 row.insertCell().textContent=l[0]+' · '+l[1];row.insertCell().textContent=l[2]
 for(let j=3;j<=5;j++){
 const field=document.createElement('input');field.type='number';field.min=1;field.max=j===3?999:120;field.value=l[j];field.id='val'+i+j
 field.setAttribute('aria-label',l[1]+' '+['weight','minutes','deadline'][j-3])
 field.onchange=()=>{
 if(!field.value||!field.validity.valid){field.value=o.lots[i][j];note('Invalid edit reverted.');return}
 o.lots[i][j]=+field.value;run(l[1]+' updated.')
 }
 row.insertCell().append(field)
 }
 row.insertCell().id='assign'+i
 })
 run('Shift opened. Six accepted lots.')
}
function run(message){
 const id=++version
 note(message)
 $('progress').textContent=''
 r=advise(o,refused)
 const {base:p,offer:a}=r
 $('approve').disabled=!p.rows.length;$('choice').hidden=!a
 $('call').textContent=a?'Ask for '+a.extra+' minutes.':p.rows.length?'Review the manifest.':'No trips fit.'
 $('reason').textContent=a?'Can '+o.lots[a.i][2]+' extend the return deadline to '+clock(a.lots[a.i][5])+'? This would add '+a.gain+' kg without another van.':'No single permitted extension improves the plan. Check available vans and recipient confirmations.'
 $('summary').textContent=p.kg+' kg across '+p.rows.length+' trips. '+p.skipped.length+' lots left off the manifest.'
 for(const [i,v,s,e] of p.rows)$('assign'+i).textContent=fleet[v][0]+' · '+clock(s)+'–'+clock(e)
 for(const [i,why] of p.skipped)$('assign'+i).textContent=why
 const start=performance.now()
 function animate(t){
 if(id!==version)return
 const f=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,Math.max(0,(t-start)/350))
 paint($('sheet').getContext('2d'),o,r,'',1-(1-f)**3)
 if(f<1)requestAnimationFrame(animate)
 }
 requestAnimationFrame(animate)
}
$('yes').onclick=()=>{
 const a=r.offer;if(!a)return
 o.lots=a.lots;$('val'+a.i+'5').value=o.lots[a.i][5]
 run(o.lots[a.i][2]+' agreed in simulation. Added '+a.gain+' kg.')
}
$('no').onclick=()=>{
 const a=r.offer;if(!a)return
 refused|=1<<a.i;run(o.lots[a.i][2]+' declined. Other options checked.')
}
for(let v=0;v<2;v++)$('van'+v).onchange=()=>{o.off^=1<<v;run(fleet[v][0]+(o.off&1<<v?' unavailable.':' available.'))}
$('hold').onchange=()=>{o.hold=+$('hold').value;run('Departure updated to '+clock(o.hold)+'.')}
$('approve').onclick=()=>{
 const id=version,queue=r.base.rows.slice().sort((a,b)=>a[3]-b[3])
 $('approve').disabled=true
 note('Simulation approved. Any edit cancels this run.')
 function step(){
 if(id!==version)return
 if(!queue.length){$('progress').textContent='Simulation complete. No real deliveries.';return}
 const [i,v,,e]=queue.shift()
 $('progress').textContent=clock(e)+' · '+fleet[v][0]+' returned from '+o.lots[i][2]+' (simulated)'
 setTimeout(step,1200)
 }
 step()
}
$('save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({simulation:true,shift:o,analysis:r,history:events,refused},null,2)],{type:'application/json'}))
 a.download='last-load-plan.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
$('reset').onclick=load
load()
