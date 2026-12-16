const $=q=>document.querySelector(q)
function clock(){
 $('time').textContent=new Date().toLocaleTimeString('ru',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit'})
}
clock();setInterval(clock,10000)
function showProject(index){
 const [title,tags,tools,goal,link,task,result]=projects[index]
 const src={5:'jarvis.png',11:'team.jpg'}[index]
 $('article').innerHTML=`№ ${String(index+1).padStart(2,'0')} / ${tags.join(' · ')}
 <h3 id="name">${title}</h3>${tools}<p><em>${goal}</em></p><p>${task}</p><p>${result}</p>
 ${src?'<a target="_blank" href="'+src+'"><img alt="'+title+'" src="'+src+'"></a>':''}
 ${link?'<a class="cta" href="'+(link.startsWith('https')?link:'https://github.com/'+link)+'" target="_blank" rel="noopener">'+(link.startsWith('https')?'Открыть сайт':'GitHub')+' ↗</a>':''}`
 $('#detail').showModal();$('#detail').scrollTop=0
}
$('#close').onclick=()=>$('#detail').close()
$('#detail').onclick=e=>{if(e.target===$('#detail'))$('#detail').close()}
for(const tag of ['Все',...new Set(projects.flatMap(p=>p[1]))]){
 const btn=document.createElement('button')
 btn.textContent=tag
 $('#filters').append(btn)
 btn.onclick=()=>{
  for(const el of $('#filters').children)el.setAttribute('aria-pressed',el===btn)
  $('#list').replaceChildren()
  projects.forEach(([name,tags],i)=>{
   if(tag!=='Все'&&!tags.includes(tag))return
   let row=document.createElement('button')
   row.className='row'
   row.innerHTML=`${String(i+1).padStart(2,'0')}<strong>${name}</strong><small>${tags.join(' / ')}</small><span>↗</span>`
   row.onclick=()=>showProject(i)
   $('#list').append(row)
  })
 }
}
$('#filters button').click()
let next=true
$('#switch').onclick=()=>{
 $('figure img').src=next?'talk.png':'portrait.png'
 $('#switch').textContent=next?'02 / 02　Первое фото ←':'01 / 02　Следующее фото →'
 next=!next
}
for(const button of document.querySelectorAll('.exit'))button.onclick=()=>button.parentNode.close()
$('.archive').onclick=()=>$('#all').showModal()
$('#more').onclick=()=>$('#bio').showModal()
const picks=[
 [5,'Голосовой ассистент','<img src="jarvis.png" alt="">'],
 [3,'Поиск дефектов городской среды','<div class="radar"></div>'],
 [0,'Каталог и заказы','<div class="orders"></div>'],
 [11,'Сайт спортивной команды','<img src="team.jpg" alt="">'],
 [2,'Генератор платёжных интеграций','<div class="bridge">API　↔　RB</div>']
]
let active=-1
function select(i){
 if(active===i)return
 active=i
 const [index,subtitle,art]=picks[i], [title,,stack]=projects[index]
 $('#title').textContent=title
 $('#sub').textContent=subtitle
 $('#tools').textContent=stack
 $('.counter span').textContent='0'+(i+1)
 $('#card').className='card'+i
 $('#card').innerHTML='<div>'+art+'<small>0'+(i+1)+'　 /　 '+title+'　 ↗</small></div>'
 $('#card').onclick=$('#title').onclick=()=>showProject(index)
}
select(0)
