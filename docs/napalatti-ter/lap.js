const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const chapters=all('.chapter'),images=all('.still img'),still=$('.still');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const topbar=$('header'), home=$('.film');
const current=all('header nav a').find(a=>a.pathname===location.pathname && a.origin===location.origin);
if(current)current.setAttribute('aria-current','page');
if(home){
 const frames=all('.frame'), choices=all('.views button');
 function selectPhoto(i){
  frames.forEach((f,j)=>{f.classList.toggle('on',i===j);f.setAttribute('aria-hidden',i!==j);choices[j].setAttribute('aria-pressed',i===j)});
  $('.reel span').textContent=choices[i].getAttribute('aria-label');
 }
 choices.forEach((button,i)=>button.onclick=()=>selectPhoto(i));
 let origin;
 home.addEventListener('touchstart',e=>{origin=e.touches[0]},{passive:true});
 home.addEventListener('touchend',e=>{
  if(!origin)return;
  const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
  if(Math.abs(dx)>64&&Math.abs(dx)>2*Math.abs(dy))selectPhoto((frames.findIndex(f=>f.classList.contains('on'))+(dx<0?1:-1)+frames.length)%frames.length);
  origin=null;
 },{passive:true});
}
const intro=$('.overture'), controls=$('.colophon');
const readAt=matchMedia('(max-width:800px)');
function ease(x){
 x=Math.max(0,Math.min(x,1));
 return x*x*(3-2*x)
}
let scheduled=false,previous=-1;
function alignStory(){
 scheduled=false;
 const bar=topbar.offsetHeight;
 if(home){
  const progress=-intro.getBoundingClientRect().top / Math.max(1,intro.offsetHeight-home.offsetHeight);
  const titleFade=ease((progress-.02)/.36), shade=ease((progress-.39)/.56);
  intro.style.setProperty('--stage',reduced.matches?0:progress);
  intro.style.setProperty('--dusk',reduced.matches?0:ease(progress/.57));
  intro.style.setProperty('--disappear',reduced.matches?1:1-titleFade);
  intro.style.setProperty('--forest',reduced.matches?1:shade);
  controls.inert=!reduced.matches && titleFade>.94;
  topbar.classList.toggle('paper',intro.getBoundingClientRect().bottom<=bar+1);
 }
 if(!still)return;
 const photoHeight=still.offsetHeight;
 const line=bar+(readAt.matches && innerHeight>550 ? photoHeight+(innerHeight-bar-photoHeight)*.46 : (innerHeight-bar)*.5);
 let index=0;
 for(let i=1;i<chapters.length;i++){
  if(chapters[i].getBoundingClientRect().top<=line)index=i;
 }
 if(index!==previous){
  images.forEach((img,i)=>{
   img.classList.toggle('active',i===index);
   img.setAttribute('aria-hidden',i!==index)
  });
  previous=index;
 }
}
function scheduleStory(){
 if(!scheduled){scheduled=true;requestAnimationFrame(alignStory)}
}
if(still||home){
 addEventListener('scroll',scheduleStory,{passive:true});
 addEventListener('resize',scheduleStory);
 addEventListener('pageshow',scheduleStory);
 reduced.addEventListener('change',scheduleStory);
 document.fonts.ready.then(scheduleStory);
 alignStory()
}
if(!reduced.matches&&'IntersectionObserver' in window){
 const watch=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){target.classList.add('seen');watch.unobserve(target)}
 }),{rootMargin:'0px 0px 60px'});
 all('.pair>img,.shots img,.story img').forEach(im=>{im.classList.add('develop');watch.observe(im)});
}
$('.quick').setAttribute('aria-label',document.documentElement.lang==='hu'?'Teremfoglalás – szabad időpontok':'Book the space – check availability');
document.addEventListener('click',event=>{
 if(!topbar.contains(event.target)&&topbar.querySelector('.expanded'))openNav(false)
});
if($('.shots')&&window.HTMLDialogElement){
 const box=document.createElement('dialog');
 box.className='dialogue';
 box.innerHTML='<div><span aria-live="polite"></span><button></button></div><img alt=""><div class="negatives"></div>';
 document.body.append(box);
 const photo=box.querySelector('img'),label=box.querySelector('span'),row=box.querySelector('.negatives'),close=box.querySelector('button');
 close.textContent=document.documentElement.lang==='hu'?'Bezárás':'Close';
 close.onclick=()=>box.close();
 let picks=[],active=0,name='',start;
 function show(i){
  active=(i+picks.length)%picks.length;
  photo.src=picks[active].href;photo.alt=picks[active].querySelector('img').alt;
  label.textContent=name+'   '+(active+1)+' / '+picks.length;
  [...row.children].forEach((btn,j)=>btn.setAttribute('aria-pressed',j===active));
  row.scrollLeft=row.children[active].offsetLeft-row.offsetLeft-row.clientWidth/2+40;
 }
 box.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(active+(e.key==='ArrowLeft'?-1:1))}
 };
 photo.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0].clientX:null,{passive:true});
 photo.addEventListener('touchend',e=>{if(start==null)return;const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>55)show(active+(d>0?-1:1))},{passive:true});
 all('.shots a').forEach(a=>a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  const series=a.closest('.shots');
  name=series.querySelector('h2').textContent;
  picks=[...series.querySelectorAll('a')];
  row.replaceChildren(...picks.map((anchor,j)=>{
   const btn=document.createElement('button');const miniature=anchor.querySelector('img').cloneNode();
   miniature.className='';miniature.loading='eager';btn.append(miniature);btn.onclick=()=>show(j);return btn
  }));
  box.setAttribute('aria-label',name);box.showModal();show(picks.indexOf(a));
 });
}
const nav=$('header nav'),menu=$('.menu');
function openNav(state){nav.classList.toggle('expanded',state);menu.setAttribute('aria-expanded',state);menu.textContent=state?tr('Bezárás','Close'):tr('Menü','Menu')}
if(menu)menu.onclick=()=>openNav(menu.getAttribute('aria-expanded')!=='true');
if(nav)nav.onclick=()=>openNav(false);addEventListener('keydown',e=>{if(nav&&e.key==='Escape')openNav(false)});
const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Budapest'});
all('.event').forEach(e=>{if(e.querySelector('time').dateTime<today)e.remove()});
if($('#new'))$('#new').hidden=!!$('.event');
all('.slots button').forEach(b=>b.onclick=()=>{
 const [a,z]=b.dataset.t.split(',').map(Number),time=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 all('.slots button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 $('#start').textContent=time(a);$('#finish').textContent=time(z);
 $('.schedule').style.setProperty('--part',3000/(z-a)+'%');
 $('#hours').innerHTML=((z-a-60)/60).toLocaleString(hu?'hu-HU':'en-GB')+tr(' óra<br>program',' hours<br>together');
 $('#range').textContent=tr('A program '+time(a+30)+' és '+time(z-30)+' között tartható.','Your session can run from '+time(a+30)+' to '+time(z-30)+'.');
});

const hu=document.documentElement.lang==='hu', tr=(a,b)=>hu?a:b, cost=$('#cost');
const money=n=>!hu?'HUF '+Math.round(n).toLocaleString('en-GB'):new Intl.NumberFormat('hu-HU',{useGrouping:true,maximumFractionDigits:0}).format(n)+' Ft';
if(cost){
 function estimate(){
 const c=cost.elements, o=$('#result'),week=c.week.selectedIndex,slot=c.slot.selectedIndex,yoga=c.mode.selectedIndex;
 const fee=[[14500,26000,37000],[31000,31000,49000]][week][slot],n=+c.people.value,h=+c.hosts.value,p=+c.price.value,total=n+h,max=yoga?17:25;
 if(!hu){
  if(!cost.checkValidity()){o.textContent='Enter whole numbers from 1 to 25 for each group and a ticket price of zero or more.';return}
  if(total>max){o.textContent='That’s '+total+' people. '+(yoga?'There’s room for 17 on yoga mats.':'The room holds up to 25 people, including organisers.');return}
  const need=p?Math.ceil(fee/p):0;
  let revenue='For a free event, the organiser covers the full cost.';
  if(p) revenue=need>max-h?'Even a full room won’t cover the hire fee at this price.':(need===1?'One ticket covers':need+' tickets cover')+' the hire fee. '+(p*n>=fee?money(p*n-fee)+' left after hire.':money(fee-p*n)+' still to cover.');
  const extra=total-15;
  const equipment=extra>0?(yoga?'Bring '+extra+' extra yoga mat'+(extra>1?'s':'')+'.':'You’ll need '+extra+' of the extra seats alongside the 15 matching chairs.'):(yoga?'There’s a mat for everyone.':'There’s a matching chair for everyone.');
  o.innerHTML='<strong>'+money(fee/n)+' per paying guest</strong>'+money(fee)+' for the whole space. '+revenue+'<br>'+total+' people including organisers. '+equipment;
  return;
 }
 if(!cost.checkValidity()){o.textContent='Adj meg egész létszámot 1 és 25 között, és legalább 0 Ft-os jegyárat.';return}
 if(total>max){o.textContent='Összesen '+total+' fő. '+(yoga?'Jógaszőnyegen 17-en fértek el.':'Legfeljebb 25-en lehettek a teremben.');return}
 const need=p?Math.ceil(fee/p):0;
 o.innerHTML='<strong>'+money(fee/n)+' / fizető résztvevő</strong>'+money(fee)+' a teljes terem. '+(p?(need>max-h?'Ennyi férőhellyel ezen a jegyáron nem térül meg a bérleti díj.':need+' jegy fedezi a terembérlést. '+(p*n>=fee?'A teremdíj után marad '+money(p*n-fee)+'.':'Még '+money(fee-p*n)+' hiányzik.')):'Ingyenes programnál a teljes teremdíj a szervezőt terheli.')+'<br>'+total+' fő összesen. '+(total>15?(yoga?'Hozzatok még '+(total-15)+' jógaszőnyeget.':'15 egyforma szék mellé '+(total-15)+' további ülőhely kell.'):(yoga?'Mindenkinek jut jógaszőnyeg.':'Mindenkinek jut egyforma szék.'));
 }
 cost.oninput=estimate;cost.onsubmit=e=>e.preventDefault();estimate();
 all('.slots button').forEach((b,i)=>b.addEventListener('click',()=>{cost.elements.slot.selectedIndex=i;estimate()}));
 cost.elements.slot.onchange=()=>all('.slots button')[cost.elements.slot.selectedIndex]?.click()
}
let hide;
all('[data-copy]').forEach(b=>b.onclick=async()=>{
 const v=b.dataset.copy==='message'?['Napalatti · 1092 Budapest, Kinizsi utca 37.',tr('Keresd a kis zöld ajtót! Érkezz 10 perccel korábban.','Look for the little green door. Come 10 minutes early.'),$('#directions').textContent,$('#bring').textContent,$('.arrival .go').href].filter(Boolean).join('\n\n'):$('#'+b.dataset.copy).innerText;
 try{await navigator.clipboard.writeText(v);$('#toast').textContent=tr('Kimásolva','Copied');clearTimeout(hide);hide=setTimeout(()=>$('#toast').textContent='',2500)}
 catch{window.prompt(tr('Másold ki a szöveget','Copy text'),v)}
});
