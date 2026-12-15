'use strict';
/* ================== DATE: 6 stații, 11 întrebări / clasă ================== */
const STATII = [
  {n:'Atelierul elfilor',    cul:'#c0222f', tema:'Informatică de bază'},
  {n:'Biblioteca fermecată', cul:'#7a4cb3', tema:'Literatură și istorie'},
  {n:'Laboratorul de zăpadă',cul:'#17a2a2', tema:'Știință'},
  {n:'Camera ghicitorilor',  cul:'#e08a1e', tema:'Ghicitori și logică'},
  {n:'Depozitul cadourilor', cul:'#2f8f4e', tema:'Cadoul-surpriză'},
  {n:'Bradul magic',         cul:'#b8283a', tema:'Provocarea finală'}
];
const mc  = (q,c,w,e,tag) => ({t:'mc', tag:tag||'Întrebare cu 4 variante', q, a:[c,...w], e});
const cif = (shift,text,ans,e) => ({t:'cifru', tag:'Cifru Cezar', shift, text, ans, e,
  q:`Cifrul lui Cezar mută fiecare literă cu ${shift} ${shift===1?'poziție':'poziții'} înainte în alfabet (de exemplu, cu 1: A devine B). Decodează cuvântul ascuns în cifru:`});
const ord = (q,items,e) => ({t:'ord', tag:'Ordonează', q, items, e});

const DATE = {
 v:{nume:'V–VI', stati:[
  [ mc('Care parte a calculatorului este „creierul” lui și execută instrucțiunile?','Procesorul',['Mouse-ul','Monitorul','Boxele'],'Procesorul (CPU) execută instrucțiunile programelor. Fără el, calculatorul nu ar ști ce să facă.'),
    mc('Care dintre aceste dispozitive afișează rezultatul, deci este dispozitiv de ieșire?','Monitorul',['Tastatura','Mouse-ul','Microfonul'],'Monitorul ne arată imaginea. Tastatura, mouse-ul și microfonul sunt dispozitive de intrare: trimit informații calculatorului.') ],
  [ mc('Cine a scris „Amintiri din copilărie”?','Ion Creangă',['Mihai Eminescu','Ion Luca Caragiale','Liviu Rebreanu'],'„Amintiri din copilărie” este opera lui Ion Creangă, scriitorul din Humulești.'),
    ord('Ordonează în luna decembrie, de la prima la ultima sărbătoare:',['Sfântul Nicolae','Ajunul Crăciunului','Crăciunul','Revelionul'],'Ordinea corectă: Sfântul Nicolae (6 decembrie), Ajunul (24), Crăciunul (25) și Revelionul (31 decembrie).') ],
  [ mc('Din ce este făcut un fulg de zăpadă?','Cristale de gheață',['Sare fină','Zahăr tos','Fulgi de bumbac'],'Fulgii se formează când vaporii de apă înghețați din nori se prind în cristale de gheață.'),
    mc('Câte brațe are, de obicei, un fulg de zăpadă?','6',['4','8','12'],'Cristalele de gheață cresc în formă hexagonală, de aceea fulgii au, de obicei, 6 brațe.') ],
  [ cif(1,'CSBE','BRAD','Fiecare literă a fost mutată cu o poziție înainte. Mergând înapoi: C→B, S→R, B→A, E→D, deci cuvântul este BRAD.'),
    mc('„Am ecran și tastatură, încap în ghiozdan și lucrez ca un calculator mic.” Ce sunt?','Laptopul',['Frigiderul','Bicicleta','Cartea de povești'],'Laptopul este un calculator portabil, cu ecran și tastatură, pe care îl poți duce oriunde.','Ghicitoare') ],
  [ mc('Cum se numește cântecul tradițional pe care copiii îl cântă de Crăciun, mergând din casă în casă?','Colindul',['Doina','Balada','Imnul'],'Colindul este cântecul tradițional de Crăciun; colindătorii merg din casă în casă și primesc nuci, mere și covrigi.','Cadou-surpriză') ],
  [ ord('Ordonează unitățile de măsură pentru memorie, de la cea mai mică la cea mai mare:',['bit','octet (byte)','kilooctet (KB)','megaoctet (MB)'],'Un octet are 8 biți, un kilooctet are aproximativ o mie de octeți, iar un megaoctet are aproximativ o mie de kiloocteți.'),
    mc('Calculatorul lucrează cu sistemul binar. Ce cifre folosește el?','Doar 0 și 1',['Cifrele de la 0 la 9','Doar 1 și 2','Doar 0 și 9'],'Sistemul binar are doar două cifre, 0 și 1, numite biți. Orice imagine, melodie sau text este o înșiruire de 0 și 1.') ]
 ]},
 vii:{nume:'VII–VIII', stati:[
  [ mc('Câți biți are un octet (byte)?','8',['4','10','16'],'Un octet are 8 biți și poate memora 256 de valori diferite (de la 0 la 255).'),
    mc('Ce se întâmplă cu datele din memoria RAM atunci când oprești calculatorul?','Se pierd (RAM este memorie volatilă)',['Rămân salvate pentru totdeauna','Se copiază singure în cloud','Se transformă în fișiere PDF'],'RAM este memoria de lucru, volatilă: își pierde conținutul când nu mai are curent. De aceea salvăm documentele pe disc.') ],
  [ mc('Charles Dickens a scris o poveste de Crăciun despre zgârcitul Ebenezer Scrooge. Cum se numește?','„Colind de Crăciun”',['„Oliver Twist”','„Marile speranțe”','„Alice în Țara Minunilor”'],'„Colind de Crăciun” a apărut în 1843. Scrooge devine mai bun după ce primește vizita a trei spirite.'),
    ord('Ordonează invențiile, de la cea mai veche la cea mai nouă:',['Tiparul cu litere mobile (Gutenberg)','Telefonul (Bell)','Becul electric cu filament (Edison)','World Wide Web (Berners-Lee)'],'Gutenberg: aproximativ 1450; telefonul lui Bell: 1876; becul practic al lui Edison: 1879; World Wide Web: 1989.') ],
  [ mc('La ce temperatură îngheață apa pură, la presiune atmosferică normală?','0 °C',['−10 °C','4 °C','32 °C'],'Apa pură îngheață la 0 °C. Cifra 32 este valoarea corespunzătoare pe scara Fahrenheit, nu pe cea Celsius.'),
    mc('De ce vedem zăpada albă, deși un cristal de gheață este transparent?','Cristalele împrăștie lumina în toate direcțiile',['Zăpada conține sare albă','Norii o vopsesc în alb','Gheața absoarbe toate culorile'],'Mulțimea de cristale mici împrăștie lumina albă în toate direcțiile, așa că ochiul vede alb. Dacă ar absorbi toate culorile, ar părea neagră.') ],
  [ mc('Numărul binar 1010 este, în sistemul zecimal, egal cu:','10',['5','8','12'],'1010 în baza 2 înseamnă 1·8 + 0·4 + 1·2 + 0·1 = 10.'),
    cif(3,'FROLQG','COLIND','Fiecare literă a fost mutată cu 3 poziții înainte. Înapoi: F→C, R→O, O→L, L→I, Q→N, G→D, deci COLIND.') ],
  [ mc('Cum se numește renul cu nasul roșu care luminează drumul săniei lui Moș Crăciun?','Rudolf',['Dasher','Vixen','Prancer'],'Rudolf este renul cu nasul roșu, din povestea și din cântecul devenite celebre în anii 1930–1940. Ceilalți reni sunt Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner și Blitzen.','Cadou-surpriză') ],
  [ mc('Ce protocol securizează conexiunea cu un site și apare ca „lăcățel” în browser?','HTTPS',['HTTP','FTP','SMTP'],'HTTPS este HTTP criptat (cu TLS). Lăcățelul arată că datele dintre tine și site nu pot fi citite ușor de alții.'),
    mc('Ce valoare afișează formula =SUM(A1:A3) dacă A1 = 2, A2 = 3 și A3 = 5?','10',['5','23','235'],'Funcția SUM adună toate valorile din domeniul A1:A3: 2 + 3 + 5 = 10.') ]
 ]},
 ix:{nume:'IX–X', stati:[
  [ mc('Ce face un compilator?','Traduce tot programul în cod mașină, înainte de rulare',['Repară singur greșelile din cod','Șterge fișierele nefolosite','Conectează calculatorul la internet'],'Compilatorul transformă codul sursă într-un program executabil. Un interpretor, în schimb, execută codul instrucțiune cu instrucțiune.'),
    mc('Ce afișează, în Python, instrucțiunea print(7 // 2)?','3',['3.5','4','2'],'Operatorul // este împărțirea întreagă: 7 : 2 = 3 rest 1, deci rezultatul este 3. Pentru 3.5 s-ar fi folosit 7 / 2.') ],
  [ mc('Cine este considerată primul programator din istorie, autoarea unui algoritm pentru Mașina Analitică a lui Babbage?','Ada Lovelace',['Grace Hopper','Margaret Hamilton','Hedy Lamarr'],'Ada Lovelace a descris, în notele sale din 1843, un algoritm pentru Mașina Analitică. Este considerată de mulți primul programator.'),
    ord('Ordonează cronologic:',['ENIAC, unul dintre primele calculatoare electronice','Primul e-mail','Primul SMS („Merry Christmas”)','Lansarea primului iPhone'],'ENIAC: 1945–1946; primul e-mail: 1971; primul SMS, cu textul „Merry Christmas”: 3 decembrie 1992; primul iPhone: 2007.') ],
  [ mc('Ce gaz absorb plantele din aer în timpul fotosintezei, inclusiv bradul?','Dioxid de carbon',['Oxigen','Azot','Heliu'],'Plantele iau dioxid de carbon din aer și apă din sol și, cu energia luminii, produc zahăr și oxigen.'),
    mc('Cât este, aproximativ, viteza luminii în vid?','300 000 km/s',['3 000 km/s','30 000 km/s','3 000 000 km/s'],'Lumina parcurge aproximativ 299 792 km în fiecare secundă, adică în jur de 300 000 km/s.') ],
  [ mc('Numărul hexazecimal 1F este, în sistemul zecimal, egal cu:','31',['15','16','47'],'1F în baza 16 înseamnă 1·16 + 15 = 31, pentru că litera F valorează 15.'),
    cif(4,'WXIEYE','STEAUA','Fiecare literă a fost mutată cu 4 poziții înainte. Înapoi: W→S, X→T, I→E, E→A, Y→U, E→A, deci STEAUA.') ],
  [ mc('Cum se numește sistemul de operare creat de Linus Torvalds, care are ca mascotă un pinguin pe nume Tux?','Linux',['Windows','macOS','Solaris'],'Linux a fost creat în 1991 de Linus Torvalds. Mascota lui, pinguinul Tux, se potrivește perfect cu iarna.','Cadou-surpriză') ],
  [ mc('Care este complexitatea căutării binare într-un șir sortat de n elemente?','O(log n)',['O(n)','O(n²)','O(1)'],'La fiecare pas, căutarea binară elimină jumătate din elemente, deci are nevoie de aproximativ log₂ n pași.'),
    mc('Câți biți are o adresă IPv4?','32',['16','64','128'],'O adresă IPv4 are 32 de biți, scriși ca patru numere de la 0 la 255 (de exemplu 192.168.1.1). IPv6 are 128 de biți.') ]
 ]},
 xi:{nume:'XI–XII', stati:[
  [ mc('Ce este recursivitatea?','O funcție care se apelează pe ea însăși, cu o condiție de oprire',['O buclă care nu se termină niciodată','O variabilă care se șterge singură','O metodă de sortare doar pentru liste'],'O funcție recursivă se reapelează cu o problemă mai mică și se oprește la cazul de bază, altfel ar depăși stiva de apeluri.'),
    mc('Care structură de date funcționează după principiul LIFO („ultimul intrat, primul ieșit”)?','Stiva',['Coada','Vectorul','Graful'],'Stiva scoate mai întâi ultimul element adăugat, ca teancul de farfurii. Coada funcționează după principiul FIFO.') ],
  [ mc('Ce cifru german din al Doilea Război Mondial a fost spart de echipa de la Bletchley Park, în care a lucrat Alan Turing?','Enigma',['Cifrul lui Cezar','Cifrul Vigenère','Algoritmul RSA'],'Mașina Enigma producea mesaje criptate pentru armata germană. Spargerea ei, cu ajutorul unor mașini numite „bombe”, a grăbit sfârșitul războiului.'),
    ord('Ordonează cronologic:',['Notele Adei Lovelace despre Mașina Analitică','Articolul lui Turing despre mașina de calcul','Primul mesaj prin ARPANET','Prima versiune a nucleului Linux'],'Notele Adei Lovelace: 1843; Alan Turing, „On Computable Numbers”: 1936; primul mesaj ARPANET: 1969; Linux: 1991.') ],
  [ mc('Cum se numește particula de lumină?','Fotonul',['Electronul','Neutronul','Protonul'],'Lumina este formată din fotoni, particule fără masă de repaus, care se deplasează cu viteza luminii.'),
    mc('Care element chimic, cu simbolul Si, stă la baza majorității cipurilor electronice?','Siliciul',['Sodiul','Sulful','Staniul'],'Siliciul este semiconductor: poate conduce sau nu curentul, în funcție de condiții. Din el se fac tranzistoarele din procesoare.') ],
  [ mc('Valoarea zecimală a numărului hexazecimal 0xFF este:','255',['256','16','15'],'FF în baza 16 înseamnă 15·16 + 15 = 255, cea mai mare valoare ce încape într-un octet.'),
    cif(7,'JYHJPBU','CRACIUN','Fiecare literă a fost mutată cu 7 poziții înainte. Înapoi: J→C, Y→R, H→A, J→C, P→I, B→U, U→N, deci CRACIUN.') ],
  [ mc('Ce limbaj de programare, creat de Guido van Rossum, are numele inspirat de un grup britanic de comedie și nu de un șarpe?','Python',['Java','Ruby','Rust'],'Python este numit după serialul comic „Monty Python’s Flying Circus”. Șarpele a venit abia ca mascotă.','Cadou-surpriză') ],
  [ mc('Care este complexitatea medie a algoritmului QuickSort?','O(n log n)',['O(n)','O(n²)','O(log n)'],'În medie, QuickSort face aproximativ n·log n comparații. În cazul cel mai nefavorabil, ajunge la O(n²).'),
    mc('Ce instrucțiune SQL folosești pentru a citi date dintr-un tabel?','SELECT',['INSERT','DROP','ALTER'],'SELECT interoghează tabelele. INSERT adaugă rânduri, DROP șterge obiecte, iar ALTER modifică structura.') ]
 ]}
};
const CLASE = [['v','V–VI','Început de drum'],['vii','VII–VIII','Gimnaziu'],['ix','IX–X','Liceu'],['xi','XI–XII','Liceu avansat']];
window.MC_DATE = DATE;

/* ================== MESAJE AMUZANTE ================== */
const MSG_OK = [
 '🧝 Spiridușul Fulg: „Ai mintea ascuțită ca un țurțure!”',
 '🎅 Moș Crăciun: „Ho-ho-ho! Exact așa!”',
 '🧝‍♀️ Elfa Scânteie: „Te trec pe lista celor cuminți, cu litere aurii!”',
 '🎄 Bradul șoptește: „Ai ghicit! Mi-au sclipit toate globurile.”',
 '🦌 Rudolf: „Bravo! Nasul meu s-a făcut și mai roșu de bucurie!”',
 '🧝 Spiridușul Bit: „Răspuns corect! Am calculat... da, ești genial!”',
 '🍪 Moș Crăciun: „Pentru răspunsul ăsta meriți un fursec cu scorțișoară!”',
 '❄️ Spiridușul Gerilă: „Wow! Ai topit enigma ca soarele zăpada!”',
 '🔔 Clopoțeii cântă: „Dingi-ling! Încă un punct pentru echipa ta!”',
 '🧝 Elful Octet: „Perfect! Opt biți de fericire!”',
 '🎁 Moș Crăciun: „Ai răspuns mai repede decât ajunge sania pe un acoperiș!”',
 '⭐ Steaua din vârf: „Strălucești mai tare decât mine!”',
 '🧝‍♂️ Elful Pixel: „Corect! Ți-am pus un pixel de aur în caiet.”',
 '🥕 Rudolf: „Pentru asta îți dau jumătate din morcovul meu!”'
];
const MSG_GRESIT = [
 '🧝 Spiridușul Fulg: „Aoleu! Nu-i nimic, și elfii mai încurcă uneori cadourile.”',
 '🎅 Moș Crăciun: „Ho-ho-hopa! Nu e chiar așa, dar la următoarea te descurci sigur.”',
 '🧝‍♀️ Elfa Scânteie: „Eu am încurcat o dată o păpușă cu un ciocan. Mergem mai departe!”',
 '🎄 Bradul foșnește: „Aproape! Data viitoare ai mai multă răbdare cu mine.”',
 '🦌 Rudolf: „Nici eu nu găsesc mereu drumul prin ceață. Hai mai departe!”',
 '🧝 Spiridușul Bug: „Ups, un bug! Dar noi le reparăm împreună.”',
 '🍪 Moș Crăciun: „Fără supărare. Ia un fursec și mergi mai departe!”',
 '❄️ Spiridușul Gerilă: „Ți-a înghețat creierul? Se dezgheață la următoarea stație!”',
 '🔔 Clopoțeii: „Ding... greșit. Dar aventura continuă!”',
 '🎁 Moș Crăciun: „Chiar și Moșul uită uneori unde a parcat sania!”',
 '🧝‍♂️ Elful Pixel: „Răspunsul corect nu e acesta, dar nu renunța!”',
 '⭐ Steaua din vârf: „Eroare 404: răspunsul corect nu a fost găsit. Încearcă următoarea!”',
 '🧦 Spiridușul Șosetă: „Eu am pierdut o șosetă, tu ai pierdut un punct. Suntem chit!”',
 '🥛 Moș Crăciun: „Mă duc să beau un lapte cald, iar tu te gândești la următoarea.”'
];
const baga = {ok:[],nu:[]};
function mesaj(tip){
  const sursa = tip==='ok' ? MSG_OK : MSG_GRESIT;
  if(!baga[tip].length) baga[tip] = amesteca(sursa.slice());
  return baga[tip].pop();
}

/* ================== UTILITARE ================== */
const $ = id => document.getElementById(id);
const redus = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function amesteca(a){ for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }
function el(tag, attrs, ...kids){
  const n=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs||{})){
    if(k==='class') n.className=v; else if(k==='text') n.textContent=v; else if(k.startsWith('on')) n.addEventListener(k.slice(2),v); else n.setAttribute(k,v);
  }
  for(const c of kids.flat()) if(c!=null) n.append(c.nodeType?c:document.createTextNode(c));
  return n;
}
function norm(s){ return String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z]/g,'').toUpperCase(); }
function cezar(text,shift){ return [...text].map(c=>{const k=c.charCodeAt(0)-65; return k>=0&&k<26?String.fromCharCode(65+((k+shift)%26+26)%26):c;}).join(''); }
window.MC_cezar = cezar;
function toast(t){
  const o=document.querySelector('.toast'); if(o) o.remove();
  const n=el('div',{class:'toast',role:'status',text:t}); document.body.append(n); setTimeout(()=>n.remove(),2200);
}
function salveaza(k,v){ try{localStorage.setItem(k,v)}catch(e){} }
function citeste(k){ try{return localStorage.getItem(k)||''}catch(e){return ''} }

/* ================== ZĂPADĂ ================== */
const zc = $('zapada'), zx = zc.getContext('2d');
let flocuri=[], zRaf=0;
function zInit(){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  zc.width=innerWidth*dpr; zc.height=innerHeight*dpr; zx.setTransform(dpr,0,0,dpr,0,0);
  const n=innerWidth<500?55:90;
  flocuri=Array.from({length:n},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1.2+Math.random()*3,v:.3+Math.random()*.9,d:Math.random()*Math.PI*2}));
}
function zDesen(){
  zx.clearRect(0,0,innerWidth,innerHeight);
  zx.fillStyle='rgba(255,255,255,.95)'; zx.strokeStyle='rgba(120,160,200,.45)'; zx.lineWidth=.8;
  for(const f of flocuri){ zx.beginPath(); zx.arc(f.x,f.y,f.r,0,6.283); zx.fill(); zx.stroke(); }
}
function zPas(){
  for(const f of flocuri){ f.d+=.01; f.y+=f.v; f.x+=Math.sin(f.d)*.5; if(f.y>innerHeight+5){f.y=-5; f.x=Math.random()*innerWidth;} }
  zDesen(); zRaf=requestAnimationFrame(zPas);
}
function zPorneste(){
  cancelAnimationFrame(zRaf); zInit();
  if(redus()){ zDesen(); return; }          // fără mișcare: doar câțiva fulgi statici
  if(!document.hidden) zRaf=requestAnimationFrame(zPas);
}
addEventListener('resize',zPorneste);
document.addEventListener('visibilitychange',()=>{ if(document.hidden) cancelAnimationFrame(zRaf); else zPorneste(); });
matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',zPorneste);

/* ================== CONFETTI ================== */
const cc=$('conf'), cx=cc.getContext('2d'); let cRaf=0;
function confetti(n=150){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  cc.width=innerWidth*dpr; cc.height=innerHeight*dpr; cx.setTransform(dpr,0,0,dpr,0,0);
  const cul=['#c0222f','#f0c030','#1f7a46','#17a2a2','#7a4cb3','#ffffff','#ff7aa8'];
  const ps=Array.from({length:n},()=>({x:innerWidth/2+(Math.random()-.5)*80,y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-6-Math.random()*12,w:6+Math.random()*7,h:4+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cul[Math.floor(Math.random()*cul.length)]}));
  cancelAnimationFrame(cRaf);
  if(redus()){                                   // o singură explozie statică, scurtă
    ps.forEach(p=>{p.x=Math.random()*innerWidth;p.y=Math.random()*innerHeight*.7; cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore();});
    setTimeout(()=>cx.clearRect(0,0,innerWidth,innerHeight),1800); return;
  }
  let t=0;
  (function pas(){
    t++; cx.clearRect(0,0,innerWidth,innerHeight);
    for(const p of ps){ p.vy+=.35; p.vx*=.99; p.x+=p.vx; p.y+=p.vy; p.r+=p.vr; cx.save(); cx.translate(p.x,p.y); cx.rotate(p.r); cx.fillStyle=p.c; cx.fillRect(-p.w/2,-p.h/2,p.w,p.h); cx.restore(); }
    if(t<220) cRaf=requestAnimationFrame(pas); else cx.clearRect(0,0,innerWidth,innerHeight);
  })();
}

/* ================== HARTA (SVG) ================== */
const NODURI = [ // [x,y]: START, 1..6, FINAL
  [70,925],[300,800],[100,680],[300,560],[100,440],[300,320],[100,200],[300,85]
];
const NS='http://www.w3.org/2000/svg';
function cale(i){ // segment între nodul i și i+1
  const [x1,y1]=NODURI[i], [x2,y2]=NODURI[i+1], dx=(x2-x1)*.55;
  return `M${x1} ${y1} C${x1+dx} ${y1}, ${x2-dx} ${y2}, ${x2} ${y2}`;
}
function sclipiri(){
  const pts=[[30,60],[360,40],[200,150],[40,300],[370,380],[210,420],[30,560],[380,700],[220,760],[40,860],[360,940],[160,980],[250,260],[60,150],[350,200],[180,610],[350,620],[200,900]];
  return pts.map(([x,y],k)=>`<path class="sclip" d="M0-7 L2-2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2-2Z" fill="#f0c030" transform="translate(${x} ${y})" data-d="${(k*.37%2.6).toFixed(2)}"/>`).join('');
}
function bradMic(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="20" width="8" height="10" fill="#6b3f1c"/>
   <path d="M0-34 L20-4 H-20Z" fill="#2f8f4e" stroke="#0f4f2d" stroke-width="1.5"/><path d="M0-18 L26 14 H-26Z" fill="#2b8447" stroke="#0f4f2d" stroke-width="1.5"/><path d="M0-4 L32 24 H-32Z" fill="#26753f" stroke="#0f4f2d" stroke-width="1.5"/>
   <path d="M-12-8 Q0-2 12-8 L8-14 Q0-8 -8-14Z" fill="#fff" opacity=".9"/><path d="M-20 10 Q-10 16 0 10 Q10 16 20 10 L24 16 H-24Z" fill="#fff" opacity=".9"/></g>`;
}
function casuta(k){
  const [x,y]=NODURI[k], s=STATII[k-1], cul=s.cul;
  return `<g class="cs bl" data-k="${k}" transform="translate(${x} ${y}) scale(.86)" role="button" tabindex="0" aria-label="Stația ${k}: ${s.n}">
   <ellipse cx="0" cy="48" rx="68" ry="10" fill="#dbe8f2"/>
   <ellipse class="lum" cx="23" cy="19" rx="38" ry="30" fill="#ffd45e" opacity=".0"/>
   <g class="corp">
    <rect x="-44" y="-6" width="88" height="52" rx="4" fill="${cul}" stroke="#4a2a12" stroke-width="2.5"/>
    <rect x="-44" y="30" width="88" height="16" fill="#000" opacity=".12"/>
    <rect x="20" y="-52" width="16" height="30" fill="#8a4a2c" stroke="#4a2a12" stroke-width="2.5"/><path d="M17-52 h22 q-2-8-11-6 q-9-2-11 6z" fill="#fff"/>
    <path d="M-60-4 L0-56 L60-4Z" fill="#7a2a1e" stroke="#4a2a12" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M-38-22 L0-56 L38-22 Q30-12 22-21 Q14-10 6-20 Q-2-10 -10-20 Q-18-11 -26-20 Q-34-14 -38-22Z" fill="#fff"/>
    <rect x="-30" y="12" width="24" height="34" rx="12" ry="12" fill="#6b3f1c" stroke="#4a2a12" stroke-width="2.5"/><circle cx="-12" cy="31" r="2.2" fill="#f0c030"/>
    <circle cx="-18" cy="20" r="6.5" fill="none" stroke="#1f7a46" stroke-width="3.5"/><circle cx="-18" cy="26" r="2" fill="#d9232f"/>
    <rect class="fer" x="11" y="8" width="26" height="24" rx="3" stroke="#4a2a12" stroke-width="2.5"/>
    <path d="M24 8 V32 M11 20 H37" stroke="#4a2a12" stroke-width="2"/>
    <path d="M-44-6 q6 7 12 1 q6 7 12 0 q6 7 12 0 q6 6 12 0 q6 7 12 1 q6 6 12 -1 q6 7 12 1 L44-9 L-44-9Z" fill="#fff" opacity=".0"/>
   </g>
   <g><circle cx="-48" cy="-38" r="16" fill="#f0c030" stroke="#8a5d00" stroke-width="3"/><text x="-48" y="-37" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="900" fill="#5b2b00" font-family="Georgia,serif">${k}</text></g>
   <g class="ok"><circle cx="50" cy="-38" r="14" fill="#1f8a4c" stroke="#0f4f2d" stroke-width="3"/><path d="M43-38 l5 6 l9-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
   <text class="lacat" x="30" y="-10" text-anchor="middle" font-size="26">🔒</text>
   <g class="eticheta"><rect x="-86" y="58" width="172" height="28" rx="6" fill="#fdf0c8" stroke="#8a5a2b" stroke-width="2.5"/><circle cx="-86" cy="72" r="8" fill="#e8c98a" stroke="#8a5a2b" stroke-width="2.5"/><circle cx="86" cy="72" r="8" fill="#e8c98a" stroke="#8a5a2b" stroke-width="2.5"/>
     <text x="0" y="72.5" text-anchor="middle" dominant-baseline="central" font-size="13.5" font-weight="800" fill="#4a2a12" font-family="Trebuchet MS,Segoe UI,sans-serif">${s.n}</text></g>
   <g class="indiciu"><rect x="-52" y="-100" width="104" height="30" rx="15" fill="#c0222f" stroke="#fff" stroke-width="3"/><path d="M-8-70 L0-60 L8-70Z" fill="#c0222f"/><text x="0" y="-84" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="900" fill="#fff" font-family="Trebuchet MS,Segoe UI,sans-serif">Apasă aici!</text></g>
  </g>`.replace(/<\/g>\s*$/,'</g>');
}
function harta(){
  const [sx,sy]=NODURI[0], [fx,fy]=NODURI[7];
  let svg=`<defs>
   <pattern id="dungi" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="14" fill="#c0222f"/><rect x="7" width="7" height="14" fill="#fff"/></pattern>
   <linearGradient id="nea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfeaf3"/></linearGradient>
  </defs>`;
  svg+=`<g aria-hidden="true">${bradMic(36,380,1.05)}${bradMic(370,700,.95)}${bradMic(30,780,.8)}${bradMic(365,120,.9)}${bradMic(200,500,.7)}${bradMic(205,150,.7)}${bradMic(355,930,.85)}${bradMic(190,860,.6)}</g>`;
  svg+=`<path d="M-20 985 Q60 940 150 965 Q250 930 330 960 Q380 945 420 975 L420 1010 L-20 1010Z" fill="url(#nea)"/>`;
  for(let i=0;i<7;i++){
    svg+=`<path d="${cale(i)}" fill="none" stroke="#ffd34d" stroke-width="12" stroke-linecap="round" opacity=".9" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" class="sp" id="sp${i}"/>`;
    svg+=`<path d="${cale(i)}" fill="none" stroke="#c0222f" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="0.1 11"/>`;
  }
  svg+=`<g aria-hidden="true">${sclipiri()}</g>`;
  // START: stâlp de acadea
  svg+=`<g transform="translate(${sx} ${sy})" aria-label="Start"><ellipse cx="0" cy="48" rx="50" ry="9" fill="#dbe8f2"/>
    <path d="M0 40 V-48 Q0-78 26-78 Q52-78 52-52" fill="none" stroke="#4a2a12" stroke-width="20" stroke-linecap="round"/>
    <path d="M0 40 V-48 Q0-78 26-78 Q52-78 52-52" fill="none" stroke="url(#dungi)" stroke-width="15" stroke-linecap="round"/>
    <g><rect x="-62" y="58" width="124" height="28" rx="6" fill="#fdf0c8" stroke="#8a5a2b" stroke-width="2.5"/><text x="0" y="72.5" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="900" fill="#c0222f" font-family="Trebuchet MS,Segoe UI,sans-serif">START</text></g></g>`;
  for(let k=1;k<=6;k++) svg+=casuta(k);
  // FINAL: bradul cu stea
  svg+=`<g class="fin" id="fin" transform="translate(${fx} ${fy})"><ellipse cx="0" cy="48" rx="60" ry="10" fill="#dbe8f2"/>
    <circle class="lum" cx="0" cy="-20" r="62" fill="#ffd45e" opacity=".35"/>
    <rect x="-7" y="36" width="14" height="14" fill="#6b3f1c"/>
    <path d="M0-52 L30-12 H-30Z" fill="#2f8f4e" stroke="#0f4f2d" stroke-width="2.5" stroke-linejoin="round"/><path d="M0-28 L40 14 H-40Z" fill="#2b8447" stroke="#0f4f2d" stroke-width="2.5" stroke-linejoin="round"/><path d="M0-4 L50 40 H-50Z" fill="#26753f" stroke="#0f4f2d" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="-14" cy="-6" r="4.5" fill="#d9232f"/><circle cx="12" cy="-14" r="4.5" fill="#f0c030"/><circle cx="-22" cy="22" r="4.5" fill="#f0c030"/><circle cx="20" cy="18" r="4.5" fill="#d9232f"/><circle cx="0" cy="26" r="4.5" fill="#7a4cb3"/>
    <path class="stea" d="M0-78 L6-62 L23-62 L9-52 L14-36 L0-46 L-14-36 L-9-52 L-23-62 L-6-62Z" fill="#f0c030" stroke="#b8860b" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="-62" y="58" width="124" height="28" rx="6" fill="#fdf0c8" stroke="#8a5a2b" stroke-width="2.5"/><text x="0" y="72.5" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="900" fill="#1f7a46" font-family="Trebuchet MS,Segoe UI,sans-serif">FINAL</text></g>`;
  $('harta').innerHTML=svg;
  document.querySelectorAll('.sclip').forEach(p=>{ p.style.animationDelay=p.dataset.d+'s'; });
  document.querySelectorAll('.cs').forEach(g=>{
    const k=+g.dataset.k; g.style.setProperty('--tx',NODURI[k][0]+'px'); g.style.setProperty('--ty',NODURI[k][1]+'px');
    g.addEventListener('click',()=>atingeStatie(k));
    g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault(); atingeStatie(k);} });
  });
}
function actualizeazaHarta(aprinde){
  document.querySelectorAll('.cs').forEach(g=>{
    const k=+g.dataset.k, gata=k<=J.statia, cur=k===J.statia+1;
    g.classList.toggle('gata',gata); g.classList.toggle('cur',cur);
    g.classList.toggle('on',k<=J.statia+1); g.classList.toggle('bl',k>J.statia+1);
    g.setAttribute('aria-label',`Stația ${k}: ${STATII[k-1].n}${gata?' – terminată':cur?' – apasă pentru întrebări':' – blocată'}`);
  });
  for(let i=0;i<7;i++){ const p=$('sp'+i); if(p) p.classList.toggle('on',i<=J.statia); }
  $('fin').classList.toggle('on',J.statia>=6);
  if(aprinde){ const g=document.querySelector(`.cs[data-k="${aprinde}"]`); if(g){g.classList.add('aprins'); setTimeout(()=>g.classList.remove('aprins'),1100);} }
  $('b-scor').textContent=`✔ ${J.corecte}   ✖ ${J.gresite}`;
}
function deruleazaLa(k){
  const g=document.querySelector(`.cs[data-k="${k}"]`); if(!g) return;
  const r=g.getBoundingClientRect(), t=window.scrollY+r.top-innerHeight*.38;
  window.scrollTo({top:Math.max(0,t),behavior:redus()?'auto':'smooth'});
}

/* ================== JOC ================== */
let J=null;   // starea jocului
const NR_INTREBARI=[2,2,2,2,1,2];
function intrebariStatie(k){ return J.set[k-1]; }

function porneste(clasa,nume){
  const d=DATE[clasa];
  J={clasa,nume,statia:0,corecte:0,gresite:0,serie:0,nr:0,total:11,
     set:d.stati.map(l=>l.map(q=>({...q,items:q.items?q.items.slice():undefined,a:q.a?q.a.slice():undefined})))};
  arata('harta'); $('b-nume').textContent=`🎅 ${nume} · ${d.nume}`;
  harta(); actualizeazaHarta(); window.scrollTo(0,document.body.scrollHeight);
  setTimeout(()=>deruleazaLa(1),60);
}
function atingeStatie(k){
  if(!J) return;
  if(k<=J.statia){ toast('✔ Stația asta e deja rezolvată!'); return; }
  if(k>J.statia+1){
    toast(`🔒 Mai întâi rezolvă stația ${J.statia+1}: ${STATII[J.statia].n}`);
    const g=document.querySelector(`.cs[data-k="${k}"]`); if(g&&!redus()){g.classList.remove('tremur'); void g.getBoundingClientRect(); g.classList.add('tremur'); setTimeout(()=>g.classList.remove('tremur'),500);} return;
  }
  deschideStatia(k);
}

/* ----- foaia de întrebare ----- */
let ST=null; // starea stației deschise
function arataFoaie(v){ $('foaie').hidden=!v; document.body.style.overflow=v?'hidden':''; }
function deschideStatia(k){
  ST={k,i:0,rasp:false};
  $('f-stat').textContent=`Stația ${k} din 6`;
  $('f-titlu').textContent=STATII[k-1].n;
  arataFoaie(true);
  if(k===5) arataCadou(); else arataIntrebare();
  $('foaie').querySelector('.foaie-in').scrollTop=0;
  setTimeout(()=>$('f-titlu').focus?.(),0);
}
function arataCadou(){
  $('f-nr').textContent='Cadou-surpriză';
  $('f-tip').textContent='Ce ascunde cutia?';
  $('f-fb').hidden=true; $('f-urm').hidden=true;
  const corp=$('f-corp'); corp.replaceChildren();
  corp.innerHTML=`<p class="f-q">În depozit stă un cadou mare, legat cu fundă. Elfii spun că nimeni nu l-a deschis încă!</p>
   <div class="rand-cadou"><svg class="cadou-svg sare" id="cadou" viewBox="0 0 200 200" role="img" aria-label="Cadou închis">
     <g class="raze"><g stroke="#f0c030" stroke-width="6" stroke-linecap="round"><path d="M100 20 V-2"/><path d="M40 40 L24 24"/><path d="M160 40 L176 24"/><path d="M14 100 H-4"/><path d="M186 100 H204"/></g></g>
     <rect x="30" y="100" width="140" height="82" rx="8" fill="#c0222f" stroke="#7a0f19" stroke-width="4"/>
     <rect x="90" y="100" width="20" height="82" fill="#f0c030" stroke="#b8860b" stroke-width="3"/>
     <g class="capac"><rect x="22" y="74" width="156" height="32" rx="8" fill="#d9232f" stroke="#7a0f19" stroke-width="4"/><rect x="90" y="74" width="20" height="32" fill="#f0c030" stroke="#b8860b" stroke-width="3"/>
       <path d="M100 74 C60 30 30 60 70 74Z" fill="#f0c030" stroke="#b8860b" stroke-width="3"/><path d="M100 74 C140 30 170 60 130 74Z" fill="#f0c030" stroke="#b8860b" stroke-width="3"/><circle cx="100" cy="72" r="8" fill="#ffd75a" stroke="#b8860b" stroke-width="3"/></g>
   </svg></div>`;
  const b=el('button',{class:'btn auriu',type:'button',text:'Deschide cadoul 🎁'});
  b.addEventListener('click',()=>{
    const c=$('cadou'); c.classList.remove('sare'); c.classList.add('deschis'); confetti(110); b.disabled=true;
    setTimeout(()=>arataIntrebare(),redus()?200:1100);
  });
  corp.append(b); b.focus();
}
function arataIntrebare(){
  const q=intrebariStatie(ST.k)[ST.i]; ST.q=q; ST.rasp=false;
  $('f-nr').textContent=`Întrebarea ${J.nr+1} din ${J.total}`;
  $('f-tip').textContent=q.tag;
  const corp=$('f-corp'); corp.replaceChildren();
  corp.append(el('p',{class:'f-q',text:q.q}));
  $('f-fb').hidden=true; $('f-urm').hidden=true;
  if(q.t==='mc') uiGrila(corp,q);
  else if(q.t==='cifru') uiCifru(corp,q);
  else uiOrdine(corp,q);
  $('foaie').querySelector('.foaie-in').scrollTop=0;
}
function uiGrila(corp,q){
  const litere=['A','B','C','D'];
  const opts=amesteca(q.a.map((t,i)=>({t,ok:i===0})));   // răspunsul corect pe o poziție aleatoare
  q.corectTxt=q.a[0];
  const butoane=opts.map((o,i)=>{
    const b=el('button',{class:'opt',type:'button'},el('i',{text:litere[i]}),el('span',{text:o.t}));
    b.addEventListener('click',()=>{
      if(ST.rasp) return;
      butoane.forEach((x,j)=>{x.disabled=true; if(opts[j].ok) x.classList.add('corect');});
      if(!o.ok) b.classList.add('gresit');
      raspuns(o.ok);
    });
    return b;
  });
  const wrap=el('div',{role:'group','aria-label':'Variante de răspuns'},butoane); corp.append(wrap);
}
function uiCifru(corp,q){
  const cod=cezar(q.ans,q.shift); q.cod=cod;               // textul cifrat se calculează din răspuns
  corp.append(el('div',{class:'cifru','aria-label':'Cuvânt cifrat: '+cod.split('').join(' ')},[...cod].map(c=>el('span',{text:c}))));
  corp.append(el('div',{class:'sub-titlu',text:'Alfabetul (fără diacritice):'}));
  corp.append(el('div',{class:'alfabet','aria-hidden':'true'},[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c=>el('b',{text:c}))));
  const inp=el('input',{type:'text',id:'r-cifru',autocomplete:'off',autocapitalize:'characters',autocorrect:'off',spellcheck:'false',placeholder:'Scrie cuvântul decodat','aria-label':'Cuvântul decodat'});
  const b=el('button',{class:'btn',type:'button',text:'Verifică'});
  const trimite=()=>{ if(ST.rasp) return; const v=norm(inp.value); if(!v){inp.focus(); return;} inp.disabled=true; b.disabled=true; raspuns(v===norm(q.ans)); };
  b.addEventListener('click',trimite); inp.addEventListener('keydown',e=>{if(e.key==='Enter') trimite();});
  corp.append(inp,b);
}
function uiOrdine(corp,q){
  const corect=q.items.slice(); let ales=[];
  let pool=amesteca(corect.slice()); if(pool.join('|')===corect.join('|')) pool.push(pool.shift());
  const info=el('div',{class:'sub-titlu',text:'Atinge elementele în ordinea corectă:'});
  const poolEl=el('div',{class:'ord-pool'}); const listaEl=el('ol',{class:'ord-lista','aria-label':'Ordinea ta'}); const gol=el('div',{class:'ord-gol',text:'Aici apare ordinea ta'});
  const bV=el('button',{class:'btn',type:'button',text:'Verifică ordinea'}); bV.disabled=true;
  const bS=el('button',{class:'link',type:'button',text:'Șterge tot'});
  function redesen(){
    poolEl.replaceChildren(...pool.map(t=>{const b=el('button',{class:'ord-item',type:'button',text:t}); if(ales.includes(t)) b.disabled=true; b.addEventListener('click',()=>{ if(ST.rasp||ales.includes(t)) return; ales.push(t); redesen(); }); return b;}));
    listaEl.replaceChildren(...ales.map(t=>{const li=el('li'); const b=el('button',{type:'button',text:t,'aria-label':`${t} (atinge ca să scoți)`}); b.addEventListener('click',()=>{ if(ST.rasp) return; ales=ales.filter(x=>x!==t); redesen(); }); li.append(b); return li;}));
    gol.hidden=ales.length>0; bV.disabled=ales.length!==pool.length;
  }
  bV.addEventListener('click',()=>{
    if(ST.rasp||bV.disabled) return; bV.disabled=true; bS.disabled=true;
    poolEl.querySelectorAll('button').forEach(b=>b.disabled=true); listaEl.querySelectorAll('button').forEach(b=>b.disabled=true);
    const ok=ales.join('|')===corect.join('|'); q.ordineCorecta=corect; raspuns(ok);
  });
  bS.addEventListener('click',()=>{ if(ST.rasp) return; ales=[]; redesen(); });
  corp.append(info,poolEl,el('div',{class:'sub-titlu',text:'Ordinea ta:'}),gol,listaEl,bV,el('div',{class:'centru'},bS));
  redesen();
}
function raspuns(ok){
  ST.rasp=true; J.nr++;
  if(ok){ J.corecte++; J.serie++; } else { J.gresite++; J.serie=0; }
  const q=ST.q;
  let detaliu=null;
  if(!ok){
    if(q.t==='mc') detaliu=['Răspunsul corect: ',q.corectTxt];
    else if(q.t==='cifru') detaliu=['Răspunsul corect: ',q.ans];
    else detaliu=['Ordinea corectă: ',q.items.map((t,i)=>`${i+1}. ${t}`).join('  →  ')];
  }
  const fb=el('div',{class:'fb '+(ok?'ok':'nu'),role:'status'},
    el('p',{class:'titlu',text:ok?'✅ Corect!':'❌ Nu chiar…'}),
    el('p',{class:'spirit',text:mesaj(ok?'ok':'nu')}),
    detaliu?el('p',{class:'expl'},el('b',{text:detaliu[0]}),detaliu[1]):null,
    el('p',{class:'expl',text:q.e}));
  $('f-fb').replaceWith(fb); fb.id='f-fb';
  const ultima=ST.i>=intrebariStatie(ST.k).length-1;
  const urm=$('f-urm'); urm.hidden=false;
  urm.textContent = ultima ? (ST.k===6?'Spre bradul magic ✨':'Mai departe pe hartă 🗺️') : 'Următoarea întrebare ➜';
  urm.onclick=()=>{ if(ultima) terminaStatia(); else { ST.i++; arataIntrebare(); } };
  actualizeazaHarta();
  urm.scrollIntoView({block:'nearest',behavior:redus()?'auto':'smooth'});
  if(ok && J.serie>0 && J.serie%3===0) bonus(J.serie);
  if(ok && ST.k===5) confetti(70);
}
function terminaStatia(){
  const k=ST.k; arataFoaie(false); J.statia=k;
  actualizeazaHarta(k<6?k+1:null);
  if(k<6){ setTimeout(()=>deruleazaLa(k+1),250); setTimeout(()=>{ const g=document.querySelector(`.cs[data-k="${k+1}"]`); g&&g.focus?.({preventScroll:true}); },900); }
  else { setTimeout(()=>deruleazaLa(7),150); setTimeout(()=>{ confetti(60); },redus()?200:1700); setTimeout(()=>rezultat(),redus()?600:2600); }
}

/* ----- bonus Rudolf / sanie ----- */
function bonus(serie){
  const rudolf=(serie/3)%2===1;
  const n=el('div',{class:'bonus',role:'status'},
    el('div',{class:'zbor','aria-hidden':'true',text:rudolf?'🦌💨✨':'🛷🎅🎁'}),
    el('div',{},el('span',{class:'txt',text:rudolf?`Rudolf trece pe lângă tine! ${serie} răspunsuri corecte la rând!`:`Sania lui Moș Crăciun îți face cu mâna! ${serie} corecte la rând!`})));
  document.body.append(n); if(!redus()) confetti(40); setTimeout(()=>n.remove(),redus()?2600:3200);
}

/* ================== REZULTAT ================== */
function rezultat(){
  const p=Math.round(J.corecte*100/J.total), sus=J.corecte*100/J.total>90, mij=!sus&&J.corecte*100/J.total>=60;
  const card=$('rez-card'); card.replaceChildren();
  const rezumat=el('div',{class:'rezumat'},el('span',{class:'pil',text:`✔ Corecte: ${J.corecte}`}),el('span',{class:'pil',text:`✖ Greșite: ${J.gresite}`}),el('span',{class:'pil',text:`Clasa ${DATE[J.clasa].nume}`}));
  let titlu,emoji,mesajTxt;
  if(sus){ emoji='🏆'; }
  else if(mij){ emoji='⭐'; mesajTxt=`Ai salvat aproape tot Crăciunul, ${J.nume}! Încă puțin și iei nota 10. Mai încearcă: acum știi unde sunt capcanele!`; }
  else { emoji='🎄'; mesajTxt=`Nu-i nimic, ${J.nume}! Chiar și elfii învață din greșeli. Elfii au pus la păstrare cadourile și te așteaptă la o nouă misiune. Sigur o să-ți iasă mai bine!`; }
  card.append(el('div',{class:'emoji','aria-hidden':'true',text:emoji}),
    el('h2',{text:'Misiune încheiată!'}),
    el('div',{class:'mare',text:`${J.corecte} din ${J.total}`}),
    el('div',{class:'procent',text:`(${p}%)`}));
  if(sus) card.append(el('div',{class:'nota10',role:'status'},`🎉 ${J.nume}, ai peste 90%! PRIMEȘTI NOTA 10! 🎉`),el('p',{class:'mesaj',text:'Moș Crăciun și toți spiridușii îți mulțumesc: ai salvat Crăciunul!'}));
  else card.append(el('p',{class:'mesaj',text:mesajTxt}));
  card.append(rezumat);
  const rep=el('button',{class:'btn verde',type:'button',text:mij?'Mai încearcă 🔁':'Joacă din nou 🔁'});
  rep.addEventListener('click',()=>{ confettiOprit(); porneste(J.clasa,J.nume); });
  const alt=el('button',{class:'btn auriu',type:'button',text:'Alege altă clasă'});
  alt.addEventListener('click',()=>{ confettiOprit(); arata('start'); });
  card.append(rep,alt);
  arata('rez'); window.scrollTo(0,0);
  if(sus) confetti(220);
}
function confettiOprit(){ cancelAnimationFrame(cRaf); cx.clearRect(0,0,innerWidth,innerHeight); }

/* ================== ECRANE ================== */
function arata(e){
  $('e-start').hidden=e!=='start'; $('e-harta').hidden=e!=='harta'; $('e-rez').hidden=e!=='rez';
  if(e==='start'){ const n=$('nume'); if(!n.value) n.value=citeste('mc-nume'); window.scrollTo(0,0); }
}
let clasaAleasa=citeste('mc-clasa')||'';
function deseneazaClase(){
  const c=$('clase'); c.replaceChildren();
  for(const [id,eticheta,desc] of CLASE){
    const b=el('button',{class:'clasa',type:'button',role:'radio','aria-checked':String(clasaAleasa===id)},el('b',{text:eticheta}),el('span',{text:desc}));
    b.addEventListener('click',()=>{ clasaAleasa=id; $('eroare-start').textContent=''; deseneazaClase(); });
    c.append(b);
  }
}
$('btn-start').addEventListener('click',()=>{
  const nume=$('nume').value.trim().replace(/\s+/g,' ');
  const er=$('eroare-start');
  if(!nume){ er.textContent='Scrie mai întâi numele tău sau al echipei.'; $('nume').focus(); return; }
  if(!clasaAleasa){ er.textContent='Alege clasa, ca să primești întrebările potrivite.'; return; }
  er.textContent=''; salveaza('mc-nume',nume); salveaza('mc-clasa',clasaAleasa);
  porneste(clasaAleasa,nume);
});
$('nume').addEventListener('keydown',e=>{ if(e.key==='Enter') $('btn-start').click(); });
const deschideAj=()=>{ $('ajutor').hidden=false; document.body.style.overflow='hidden'; $('aj-inchide').focus(); };
const inchideAj=()=>{ $('ajutor').hidden=true; document.body.style.overflow=$('foaie').hidden?'':'hidden'; };
$('btn-ajutor').addEventListener('click',deschideAj); $('btn-aj2').addEventListener('click',deschideAj); $('aj-inchide').addEventListener('click',inchideAj);
$('ajutor').addEventListener('click',e=>{ if(e.target===$('ajutor')) inchideAj(); });
addEventListener('keydown',e=>{ if(e.key==='Escape'&&!$('ajutor').hidden) inchideAj(); });
$('f-titlu').setAttribute('tabindex','-1');

deseneazaClase(); arata('start'); zPorneste();
