const get=id=>document.getElementById(id)
const ctx=get('board').getContext('2d')
let blocked=0,state,loss=0,version=0
function draw(seconds){paintDrill(ctx,state,loss,seconds)}
function update(fail=0){
 version++
 const cap=get('cap')
 if(!cap.value||!cap.validity.valid)cap.value='320'
 state=scenario(+cap.value,blocked,get('prefer').checked)
 const {p}=state
 loss=p.mask&fail
 const options=get('loss')
 options.replaceChildren(new Option('None','0'))
 for(const l of p.losses)options.add(new Option(edges[Math.log2(l.bit)][4],String(l.bit)))
 options.value=String(loss)
 get('block').disabled=!loss
 get('log').textContent=''
 get('tasks').replaceChildren()
 for(const l of p.losses){
 const e=edges[Math.log2(l.bit)],a=document.createElement('p')
 a.textContent=e[5]+' · '+e[4]+' · AED '+e[6]+(loss===l.bit?' · Failed':'')
 get('tasks').append(a)
 }
 const remain=p.losses.find(l=>l.bit===loss)?.remaining??p.count
 get('approve').disabled=!!loss||p.count<3||!p.losses.length
 get('live').textContent=remain+' of 3 profiles covered. '+(blocked?'Excluded: '+edges.filter((e,j)=>blocked&1<<j).map(e=>e[4]).join(', ')+'. ':'')+(loss?'Failure simulated. Replan before approval.':p.worst<3?'One loss can leave a gap.':'All single losses covered.')
 draw(0)
}
function jump(i){
 const [b,v,a,f]=scene(i)
 get('cap').value=b;blocked=v;get('prefer').checked=a;update(f)
}
;['1   Plan','2   Lose annex','3   Replan','4   Prepare both','5   Retest'].forEach((t,i)=>{
 const b=document.createElement('button');b.textContent=t;b.onclick=()=>jump(i);get('steps').append(b)
})
get('cap').onchange=get('prefer').onchange=()=>update()
get('loss').onchange=()=>update(+get('loss').value)
get('block').onclick=()=>{blocked|=loss;update()}
get('clear').onclick=()=>jump(0)
get('home').onclick=()=>location.href='index.html'
get('approve').onclick=()=>{
 const id=version,queue=state.p.losses.slice()
 get('approve').disabled=true
 get('log').textContent='Simulated dispatch only.'
 function next(){
 if(id!==version)return
 const task=queue.shift(),line=document.createElement('p')
 line.textContent=task?edges[Math.log2(task.bit)][4]+' · simulated completion':'Drill complete. No external actions taken.'
 get('log').append(line)
 if(task)setTimeout(next,800)
 }
 setTimeout(next,800)
}
jump(0)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!document.hidden)draw(performance.now()/1000)},80)

