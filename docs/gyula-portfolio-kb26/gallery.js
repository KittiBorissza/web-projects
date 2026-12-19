const data=[["1.jpg", "https://ng.24.hu/termeszet/2021/02/28/2021-februar-asztrofotoja-dunakanyar-a-mar-regota-megalmodott-pillanatban/"], ["8.png", "https://ng.24.hu/fold/2020/12/31/2020-december-asztrofotoja-geminida-meteoreso/"], ["7.jpg", "https://ng.24.hu/fold/2024/04/30/a-honap-asztrofotoja-2024-aprilis-napfogyatkozas/"], ["2.jpg", "https://ng.24.hu/tudomany/2026/08/31/augusztus-asztrofotoja-2026-napfogyatkozas/"], ["4.jpg", "https://ng.24.hu/tudomany/2025/03/31/national-geographic-magazin-2025-aprilis-honap-asztrofotoja-napfogyatkozas/"], ["5.png", "https://www.csillagaszat.hu/a-het-kepe/varazslatos-balatoni-ejszaka/"], ["48.jpg", "https://bdz.hu/albumok/la-voce-vita/"], ["87.jpg", "https://bdz.hu/albumok/la-voce-vita/"], ["135.jpg", "https://bdz.hu/albumok/la-voce-vita/"], ["97.jpg", "https://bdz.hu/albumok/la-voce-vita/"], ["3.jpg", "https://bdz.hu/albumok/la-voce-vita/"], ["75.jpg", "https://bdz.hu/albumok/la-voce-vita/"], ["north.jpg", "https://www.csillagaszat.hu/a-het-kepe/teljes-napfogyatkozas-a-spitzbergakon/"], ["oman1.jpg", "https://ng.24.hu/termeszet/2019/12/29/napfogyatkozas-omanban/"], ["oman3.jpg", "https://ng.24.hu/termeszet/2019/12/29/napfogyatkozas-omanban/"], ["diamond.jpg", "https://magyarasztrofotosok.hu/csillagkepek2026/?a=exh&i=6582"], ["w15.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"], ["w9.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"], ["w10.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"], ["w6.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"], ["w18.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"], ["w0.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"], ["w23.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"], ["w4.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"], ["w1.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"], ["w22.jpg", "https://web.archive.org/web/20211203005220/http://eskuvo.csernokgyula.hu/"]];
data.push(['fog.jpg','https://www.facebook.com/photo.php?fbid=40430447439932310'],['fall.jpg','https://www.facebook.com/photo.php?fbid=39782978831345844']);
const sets=[
 ['Ég és Föld','A Dunakanyartól a Spitzbergákig',[3,26,12,13,14,2,27,4,0,1,5,15]],
 ['Színpad és események','Budafoki Dohnányi Zenekar · La Voce Vita',[6,7,9,10,11,8]],
 ['Esküvők','A készülődéstől az utolsó táncig',[16,17,18,19,20,21,22,23,24,25]]
];
const copy=[
 ['Dunakanyar','Három óra csillagjárása egyetlen képen. A köd pontosan a Duna kanyarulatát követte.'],
 ['Geminidák','Királyrétről még csak a köd látszott. A Csóványos kilátójából már több száz hullócsillagot lehetett látni.'],
 ['A napkorona','A kanadai Lac-Mégantic partján három és fél percre alkonyat lett a délutánból.'],
 ['Castrojeriz','Az El Camino mentén, egy napraforgómező szélén gyűltek össze a teljes napfogyatkozásra érkezők.'],
 ['Liverpool','A madárszobrot Gyula már otthon kinézte a térképen. A sirály épp akkor repült arra.'],
 ['Salar de Balaton','A balatonberényi jégtáblák mintázata a bolíviai Uyuni-sómezőt idézte.'],
 ['Duett','Az előtérben az énekesnő, mögötte már csak duettpartnerének körvonala látszik.'],
 ['A karmester','A zenekar felől nézve a karmester arca is része az előadásnak.'],
 ['La Voce Vita','Az énekesek fölött a színpad egészét betöltik a vetített arcok.'],
 ['Szóló','Egy sárga ruha a lila fényben. A zenekar szinte eltűnik a háttérben.'],
 ['A kották mögött','A kottatartók sorát oldalról éri a színpadi fény.'],
 ['A zenekar','A szólisták mögött egy egész zenekar játszik kék fényben.']
];
copy.push(['Spitzbergák','2015 márciusában a Hold árnyéka végigfutott az Adventdalen havas völgyén.'],['Napkelte Ománban','A Nap már fogyatkozóban volt, amikor felbukkant a hegygerinc mögül.'],['Tűzgyűrű','Omán, 2019. december 26. A Hold a napkorong széléből csak egy keskeny fénygyűrűt hagyott szabadon.'],['Gyémántgyűrű','Castrojeriz, 2026. A teljes napfogyatkozás végén újra előbújik a napfény.'],...[["Ketten a fényben", ""], ["Készülődés", ""], ["A fűzfa alatt", ""], ["A mezőn", ""], ["Kéz a kézben", ""], ["Családi portré", ""], ["Az első táncok", ""], ["A parkett közepén", ""], ["Összebújva", ""], ["Csillagszórók", ""]]);
copy.push(['Naszály · Látó-hegy','A völgyet még köd borítja, a tetőn már süt a nap.'],['Őszi fények','A völgy már árnyékban, a szemközti gerinc még narancssárgán világít.']);
const $=s=>document.querySelector(s),viewer=$('#viewer'),about=$('#about'),pressList=$('#pressList'),contact=$('#contact');
let group=0,index=0;
const mod=(n,l)=>(n%l+l)%l;
function showSet(i){group=i;index=0;slide(0);viewer.showModal()}
function slide(d){
 const [name,,ids]=sets[group];index=mod(index+d,ids.length);
 const k=ids[index];$('#photo').src=data[k][0];$('#photo').alt=$('#caption').textContent=copy[k][0];$('#story').textContent=copy[k][1];
 $('#series').textContent=name+'　'+(index+1)+' / '+ids.length;
 $('#source').href=data[k][1];$('#source').textContent=k>=26?'Csernok Gyula · Facebook':k>=16?'Esküvői archívum':k===15?'Csillag-Képek 2026':k===5||k===12?'Magyar Csillagászati Egyesület':k<6||k===13||k===14?'National Geographic Magyarország':'Budafoki Dohnányi Zenekar';
}
let x;$('#frame').ontouchstart=e=>x=e.touches[0].clientX;
$('#frame').addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>30){e.preventDefault();slide(Math.sign(dx))}},{passive:false});
$('#photo').onclick=()=>slide(1);
onkeydown=e=>{if(viewer.open && ['ArrowRight','ArrowLeft'].includes(e.key)) slide(e.key==='ArrowRight'?1:-1)};
const trips=[['Spitzbergák',15.8,78.2,12,2015],['Omán',57,21,13,2019],['Magyarország',18.9,47.7,0,2021],['Kanada',-70.9,45.6,2,2024],['Liverpool',-3,53.4,4,2025],['Castrojeriz',-4.1,42.3,3,2026]];
function chooseTrip(n){
 const [place,lon,lat,k,year]=trips[n];
 document.querySelectorAll('#world button,#places button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.id)===n)));
 $('.trip img').src=data[k][0];$('.trip span').textContent=place+' · '+year+'\n'+copy[k][1];
 $('.trip').onclick=()=>{about.close();group=0;index=sets[0][2].indexOf(k);slide(0);viewer.showModal()};
}
trips.forEach(([place,lon,lat],i)=>{
 for(const id of ['#world','#places']){
 const b=document.createElement('button');b.dataset.id=i;b.setAttribute('aria-label',place);b.title=place;b.onclick=()=>chooseTrip(i);
 if(id==='#world'){b.style.left=(lon+180)/3.6+'%';b.style.top=(90-lat)/1.8+'%'}else b.textContent=place;
 $(id).append(b)
 }
});
chooseTrip(5);
