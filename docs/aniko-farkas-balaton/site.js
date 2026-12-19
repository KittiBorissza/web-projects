function zoomPhoto(b){let d=document.querySelector("dialog");d.querySelector("img").src=b.firstChild.src;d.showModal()}const n=document.querySelector('nav'),m=document.querySelector('.menu');function menuToggle(){m.setAttribute('aria-expanded',n.classList.toggle('open'))}n.onclick=()=>{if(n.classList.contains('open'))menuToggle()};function langSet(b){document.documentElement.lang=b.textContent.toLowerCase();document.querySelectorAll('button[aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',x===b))}document.onkeydown=e=>{if(e.key==='Escape'&&n.classList.contains('open'))menuToggle()}
const original=document.title;
function applyLanguage(l){
document.documentElement.lang=l;
document.querySelectorAll('button[aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',x.textContent.toLowerCase()===l));
document.querySelectorAll('a[href*=".html"]').forEach(a=>{let [u,anchor]=a.getAttribute('href').split('#');a.setAttribute('href',u.split('?')[0]+(l==='en'?'?lang=en':'')+(anchor?'#'+anchor:''))});
document.title=l==='en'?document.body.dataset.en:original;
}
function langSet(b){let l=b.textContent.toLowerCase(); applyLanguage(l);try{let u=new URL(location.href);u.searchParams.set('lang',l);history.replaceState(null,'',u)}catch{}}
applyLanguage(new URLSearchParams(location.search).get('lang')==='en'?'en':'hu');
if(matchMedia('(max-width:850px)').matches)document.querySelectorAll('.footgroup').forEach(g=>g.open=false);document.querySelectorAll('.sms').forEach(a=>{if(/iPad|iPhone|iPod/.test(navigator.userAgent))a.href=a.href.replace('?body=','&body=')});function reveal(id){let target=document.getElementById(id);if(!target)return;if(target.matches('details'))target.open=true;target.scrollIntoView()}function follow(){if(location.hash)reveal(location.hash.slice(1))}window.addEventListener('hashchange',follow);follow();