'use strict';
/* ================== DATE: 6 stații, 11 întrebări / clasă ================== */
const STATII = [
  {n:'Atelierul elfilor',    cul:'#c0222f', tema:'Hardware și software'},
  {n:'Biblioteca fermecată', cul:'#7a4cb3', tema:'Internet și istoria IT'},
  {n:'Laboratorul de zăpadă',cul:'#17a2a2', tema:'Siguranță online'},
  {n:'Camera ghicitorilor',  cul:'#e08a1e', tema:'Cifruri și ghicitori'},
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
    mc('Care dintre acestea este un sistem de operare, adică programul care pornește și conduce calculatorul?','Windows',['Paint','Word','Calculatorul din Windows'],'Sistemul de operare (Windows, Linux, Android, macOS) pornește calculatorul și lasă celelalte programe să funcționeze. Paint și Word sunt aplicații.') ],
  [ mc('Ce este un browser?','Programul cu care deschidem pagini de pe internet',['Un cablu de rețea','Un joc cu mașini','Un program de desen'],'Browserul (Chrome, Edge, Firefox) ne arată paginile web. Cu el intrăm pe site-uri, căutăm și învățăm online.'),
    ord('Ordonează pașii pentru a trimite un e-mail:',['Intri în contul tău de e-mail','Apeși „Mesaj nou”','Scrii destinatarul și mesajul','Apeși „Trimite”'],'Mai întâi intri în cont, apoi deschizi un mesaj nou, îl completezi, iar la final îl trimiți.') ],
  [ mc('Care dintre aceste parole este cea mai sigură?','Fulg!Brad#Ren84',['parola123','12345678','Ana2014'],'O parolă lungă, cu litere mari și mici, cifre și simboluri este greu de ghicit. Parolele scurte sau cu numele tău se sparg repede.','Siguranță pe internet'),
    mc('Un necunoscut îți cere pe chat adresa de acasă. Ce faci?','Nu o dau și îi spun unui adult',['I-o dau, dacă pare amabil','O postez ca să o vadă și prietenii','Îi dau doar numărul de telefon'],'Datele personale (adresă, telefon, școală) nu se dau necunoscuților. Spune imediat unui adult de încredere.','Siguranță pe internet') ],
  [ cif(2,'RCTQNC','PAROLA','Fiecare literă a fost mutată cu 2 poziții înainte. Înapoi: R→P, C→A, T→R, Q→O, N→L, C→A, deci PAROLA.'),
    mc('„Sunt un cod secret pe care îl știi doar tu și îți păzesc contul de curioși.” Ce sunt?','Parola',['Mouse-ul','Imprimanta','Ecranul'],'Parola păzește contul tău. O ții secretă și nu o dai nimănui, nici măcar celui mai bun prieten.','Ghicitoare') ],
  [ mc('Primul SMS din lume, trimis în 1992, avea textul:','„Merry Christmas”',['„Hello World”','„La mulți ani”','„Ajutor!”'],'Pe 3 decembrie 1992, Neil Papworth a trimis primul SMS, cu textul „Merry Christmas”.','Cadou-surpriză') ],
  [ mc('Ce este un virus informatic?','Un program rău intenționat care strică sau fură date',['Un program care curăță calculatorul','Un joc nou pentru telefon','O boală care vine prin cablul de rețea'],'Virușii informatici sunt programe periculoase. Antivirusul, actualizările și atenția ta te ajută să te protejezi.','Siguranță pe internet'),
    mc('Ai terminat tema pe un calculator din școală. Ce faci cu contul tău?','Mă deconectez (log out)',['Las pagina deschisă','Închid doar monitorul','Scriu parola pe birou'],'Dacă nu te deconectezi, următorul elev poate intra în contul tău. Deconectarea durează o secundă.','Siguranță pe internet') ]
 ]},
 vii:{nume:'VII–VIII', stati:[
  [ mc('Câți biți are un octet (byte)?','8',['4','10','16'],'Un octet are 8 biți și poate memora 256 de valori diferite (de la 0 la 255).'),
    mc('Ce se întâmplă cu datele din memoria RAM atunci când oprești calculatorul?','Se pierd (RAM este memorie volatilă)',['Rămân salvate pentru totdeauna','Se copiază singure în cloud','Se transformă în fișiere PDF'],'RAM este memoria de lucru, volatilă: își pierde conținutul când nu mai are curent. De aceea salvezi fișierele pe disc.') ],
  [ mc('Ce înseamnă „www” dintr-o adresă web?','World Wide Web',['Wireless Wide Window','Web Wide Work','World Wi-Fi Web'],'World Wide Web („rețeaua mondială”) este colecția de pagini legate între ele prin linkuri, inventată de Tim Berners-Lee.'),
    ord('Ordonează cronologic:',['Tiparul cu litere mobile (Gutenberg)','Telefonul (Bell)','World Wide Web (Berners-Lee)','Fondarea companiei Google'],'Gutenberg: aproximativ 1450; telefonul lui Bell: 1876; World Wide Web: 1989; Google: 1998.') ],
  [ mc('Ce este phishing-ul?','Păcălirea ta, prin mesaje false, ca să-ți dai parola sau datele',['Un program de desen','O metodă de a mări viteza internetului','Copierea unui joc'],'Phishing-ul imită bănci, magazine sau rețele sociale ca să-ți fure datele. Nu apeși pe linkuri suspecte și verifici adresa expeditorului.','Siguranță pe internet'),
    mc('Ce este autentificarea în doi pași (2FA)?','Pe lângă parolă, confirmi identitatea cu un al doilea element (de ex. un cod pe telefon)',['Scrii parola de două ori la rând','Ai două conturi pentru același site','Îți schimbi parola de două ori pe an'],'Chiar dacă cineva îți află parola, fără al doilea element nu poate intra în cont.','Siguranță pe internet') ],
  [ mc('Numărul binar 1010 este, în sistemul zecimal, egal cu:','10',['5','8','12'],'1010 în baza 2 înseamnă 1·8 + 0·4 + 1·2 + 0·1 = 10.'),
    cif(3,'YLUXV','VIRUS','Fiecare literă a fost mutată cu 3 poziții înainte. Înapoi: Y→V, L→I, U→R, X→U, V→S, deci VIRUS.') ],
  [ mc('În ce an a fost trimis primul SMS din lume, cu textul „Merry Christmas”?','1992',['1985','2001','1979'],'Pe 3 decembrie 1992, inginerul Neil Papworth a trimis primul SMS, către un telefon Vodafone.','Cadou-surpriză') ],
  [ mc('Ce protocol securizează conexiunea cu un site și apare ca „lăcățel” în browser?','HTTPS',['HTTP','FTP','SMTP'],'HTTPS este HTTP criptat (cu TLS). Lăcățelul arată că datele dintre tine și site nu pot fi citite ușor de alții, dar nu garantează că site-ul este de încredere.','Siguranță pe internet'),
    mc('Ce face un firewall?','Filtrează traficul de rețea și blochează conexiunile suspecte',['Mărește viteza Wi-Fi-ului','Face copii de siguranță ale pozelor','Încarcă bateria laptopului'],'Firewall-ul („zid de foc”) decide ce conexiuni au voie să intre sau să iasă din calculator sau din rețea.','Siguranță pe internet') ]
 ]},
 ix:{nume:'IX–X', stati:[
  [ mc('Ce face un compilator?','Traduce tot programul în cod mașină, înainte de rulare',['Repară singur greșelile din cod','Șterge fișierele nefolosite','Conectează calculatorul la internet'],'Compilatorul transformă codul sursă într-un program executabil. Un interpretor, în schimb, execută codul instrucțiune cu instrucțiune.'),
    mc('Ce afișează, în Python, instrucțiunea print(7 // 2)?','3',['3.5','4','2'],'Operatorul // este împărțirea întreagă: 7 : 2 = 3 rest 1, deci rezultatul este 3. Pentru 3.5 s-ar fi folosit 7 / 2.') ],
  [ mc('Ce face un server DNS?','Traduce numele site-urilor (de ex. edudigi.ro) în adrese IP',['Criptează parolele utilizatorilor','Stochează e-mailurile','Blochează reclamele'],'DNS este „cartea de telefon” a internetului: tu scrii un nume, iar el găsește adresa IP a serverului.'),
    ord('Ordonează cronologic:',['ENIAC, unul dintre primele calculatoare electronice','Primul e-mail','Primul SMS („Merry Christmas”)','Lansarea primului iPhone'],'ENIAC: 1945–1946; primul e-mail: 1971; primul SMS, cu textul „Merry Christmas”: 3 decembrie 1992; primul iPhone: 2007.') ],
  [ mc('Ce este un atac de tip „SQL injection”?','Introducerea de cod SQL într-un formular, ca să păcălești baza de date',['Trimiterea a milioane de cereri ca să cadă un site','Un virus trimis prin e-mail','Ghicirea parolei de Wi-Fi'],'Dacă un site nu verifică ce scrii în formular, atacatorul poate trimite comenzi SQL. Se previne cu interogări parametrizate.','Securitate online'),
    mc('Ce înseamnă criptarea end-to-end într-un mesager?','Doar expeditorul și destinatarul pot citi mesajul',['Mesajul se șterge după ce este citit','Serverul aplicației poate citi toate mesajele','Mesajul se trimite doar prin Wi-Fi'],'La criptarea end-to-end, mesajul este criptat pe telefonul expeditorului și decriptat doar pe cel al destinatarului.','Securitate online') ],
  [ mc('Numărul hexazecimal 1F este, în sistemul zecimal, egal cu:','31',['15','16','47'],'1F în baza 16 înseamnă 1·16 + 15 = 31, pentru că litera F valorează 15.'),
    cif(4,'TLMWLMRK','PHISHING','Fiecare literă a fost mutată cu 4 poziții înainte. Înapoi: T→P, L→H, M→I, W→S, L→H, M→I, R→N, K→G, deci PHISHING.') ],
  [ mc('Cum se numește sistemul de operare creat de Linus Torvalds, care are ca mascotă un pinguin pe nume Tux?','Linux',['Windows','macOS','Solaris'],'Linux a fost creat în 1991 de Linus Torvalds. Mascota lui, pinguinul Tux, se potrivește perfect cu iarna.','Cadou-surpriză') ],
  [ mc('Câți biți are o adresă IPv4?','32',['16','64','128'],'O adresă IPv4 are 32 de biți, scriși ca patru numere de la 0 la 255 (de exemplu 192.168.1.1). IPv6 are 128 de biți.'),
    mc('Ce este un atac DDoS?','Blocarea unui serviciu prin trimiterea unui număr uriaș de cereri',['Furtul unei parole printr-un mesaj fals','Un virus care criptează fișierele','Instalarea unui program fără licență'],'Într-un atac DDoS, mii de dispozitive trimit cereri în același timp, iar serverul nu mai poate răspunde utilizatorilor reali.','Securitate online') ]
 ]},
 xi:{nume:'XI–XII', stati:[
  [ mc('Ce este recursivitatea?','O funcție care se apelează pe ea însăși, cu o condiție de oprire',['O buclă care nu se termină niciodată','O variabilă care se șterge singură','O metodă de sortare doar pentru liste'],'O funcție recursivă se reapelează cu o problemă mai mică și se oprește la cazul de bază, altfel ar rula la nesfârșit.'),
    mc('Care structură de date funcționează după principiul LIFO („ultimul intrat, primul ieșit”)?','Stiva',['Coada','Vectorul','Graful'],'Stiva scoate mai întâi ultimul element adăugat, ca teancul de farfurii. Coada funcționează după principiul FIFO.') ],
  [ mc('Ce cifru german din al Doilea Război Mondial a fost spart de echipa de la Bletchley Park, în care a lucrat Alan Turing?','Enigma',['Cifrul lui Cezar','Cifrul Vigenère','Algoritmul RSA'],'Mașina Enigma producea mesaje criptate pentru armata germană. Spargerea ei, cu ajutorul unor mașini numite „bombe”, a grăbit sfârșitul războiului.'),
    ord('Ordonează cronologic:',['Notele Adei Lovelace despre Mașina Analitică','Articolul lui Turing despre mașina de calcul','Primul mesaj prin ARPANET','Prima versiune a nucleului Linux'],'Notele Adei Lovelace: 1843; Alan Turing, „On Computable Numbers”: 1936; primul mesaj ARPANET: 1969; Linux: 1991.') ],
  [ mc('Ce proprietate esențială are o funcție hash criptografică (de ex. SHA-256)?','Din hash nu poți reconstrui practic mesajul inițial',['Hash-ul poate fi decriptat cu o cheie secretă','Hash-ul are mereu lungimea mesajului','Are nevoie de două chei, una publică și una privată'],'Hash-ul este o amprentă la sens unic. Site-urile serioase păstrează parolele ca hash (cu „salt”), nu în clar.','Securitate online'),
    mc('Care este diferența dintre criptarea simetrică și cea asimetrică?','Simetrica folosește aceeași cheie pentru criptare și decriptare; asimetrica, o pereche de chei (publică și privată)',['Simetrica folosește două chei, asimetrica una singură','Simetrica merge doar online, asimetrica doar offline','Simetrica nu folosește deloc chei'],'AES este simetric (rapid, aceeași cheie). RSA este asimetric: criptezi cu cheia publică, iar decriptezi doar cu cea privată.','Securitate online') ],
  [ mc('Valoarea zecimală a numărului hexazecimal 0xFF este:','255',['256','16','15'],'FF în baza 16 înseamnă 15·16 + 15 = 255, cea mai mare valoare ce încape într-un octet.'),
    cif(7,'JYPWAHYL','CRIPTARE','Fiecare literă a fost mutată cu 7 poziții înainte. Înapoi: J→C, Y→R, P→I, W→P, A→T, H→A, Y→R, L→E, deci CRIPTARE.') ],
  [ mc('Ce limbaj de programare, creat de Guido van Rossum, are numele inspirat de un grup britanic de comedie și nu de un șarpe?','Python',['Java','Ruby','Rust'],'Python este numit după serialul comic „Monty Python’s Flying Circus”. Șarpele a venit abia ca mascotă.','Cadou-surpriză') ],
  [ mc('Ce atac face ca un site să afișeze, fără filtrare, un script scris de atacator, care apoi rulează în browserul victimei?','XSS (cross-site scripting)',['DDoS','Brute force','Man-in-the-middle'],'La XSS, textul introdus de utilizator este afișat nefiltrat și rulează ca script. Se previne prin validarea și „escaparea” datelor.','Securitate online'),
    mc('Ce algoritm de criptare asimetrică, publicat în 1977, se bazează pe dificultatea factorizării numerelor mari?','RSA',['AES','SHA-256','Cifrul lui Cezar'],'RSA (Rivest, Shamir, Adleman) folosește faptul că înmulțirea a două numere prime mari este ușoară, dar factorizarea produsului este foarte grea.','Securitate online') ]
 ]}
};
/* ===== Întrebări suplimentare: la fiecare joc se extrag aleatoriu 11 din ~23 ===== */
const EXTRA = {
 v:[
  [ mc('Cu ce dispozitiv scoți un document pe hârtie?','Imprimanta',['Monitorul','Mouse-ul','Boxele'],'Imprimanta transformă documentul din calculator într-o pagină tipărită. Este dispozitiv de ieșire.'),
    mc('Unde rămân fișierele tale salvate chiar și după ce oprești calculatorul?','Pe hard disk sau pe SSD',['În memoria RAM','În boxe','În monitor'],'Hard disk-ul și SSD-ul păstrează datele pe termen lung. Memoria RAM le ține doar cât timp calculatorul este pornit.') ],
  [ mc('Ce înseamnă să „descarci” un fișier de pe internet?','Îl copiezi de pe internet pe calculatorul tău',['Îl ștergi de pe internet','Îl tipărești la imprimantă','Îl faci mai mic'],'Descărcarea (download) aduce o copie a fișierului pe calculatorul sau pe telefonul tău. Descarcă doar din surse de încredere.'),
    mc('Ce este un motor de căutare, de exemplu Google?','Un site care te ajută să găsești pagini după cuvintele scrise de tine',['Un tip de antivirus','Un cablu de rețea','Un joc online'],'Scrii câteva cuvinte, iar motorul de căutare îți arată paginile care se potrivesc cel mai bine.') ],
  [ mc('Un coleg îți cere parola de la contul tău, „ca să te ajute la joc”. Ce faci?','Nu o dau nimănui, nici prietenilor',['I-o dau, doar e coleg','I-o scriu pe un bilețel','I-o dau, dacă promite că nu o spune'],'Parola este secretul tău. Dacă o afli cineva, poate face lucruri în numele tău.','Siguranță pe internet'),
    mc('Vezi pe internet o imagine care te sperie sau te supără. Ce faci?','Închid pagina și spun unui adult',['O trimit prietenilor','Caut încă una la fel','O postez pe contul meu'],'Nu ești vinovat că ai văzut-o. Un adult de încredere te poate ajuta și poate raporta conținutul.','Siguranță pe internet') ],
  [ ord('Ordonează aceste numere scrise în sistemul binar, de la cel mai mic la cel mai mare:',['10','101','111','1000'],'În zecimal, ele sunt 2, 5, 7 și 8. Binarul 1000 este 8, deci cel mai mare.'),
    mc('„Am litere, cifre și un spațiu lung, dar nu cânt la pian. Cu mine scrii pe calculator.” Ce sunt?','Tastatura',['Monitorul','Boxele','Camera web'],'Tastatura este dispozitiv de intrare: prin ea trimiți litere, cifre și comenzi calculatorului.','Ghicitoare') ],
  [ mc('Cum se numește renul cu nasul roșu al lui Moș Crăciun?','Rudolf',['Dasher','Vixen','Comet'],'Rudolf este renul cu nasul roșu care luminează drumul săniei prin ceață.','Cadou-surpriză'),
    mc('În ce țară se află satul „Moșului Crăciun”, din Laponia, de lângă orașul Rovaniemi?','Finlanda',['Italia','Egipt','Grecia'],'În Rovaniemi, în Finlanda, poți vizita satul lui Moș Crăciun și poți trimite scrisori de acolo.','Cadou-surpriză') ],
  [ mc('Ce este un antivirus?','Un program care detectează și elimină programele periculoase',['Un virus mai mic și mai simpatic','Un tip de monitor','Un joc de cărți'],'Antivirusul caută programe periculoase și te avertizează. Trebuie ținut actualizat.','Siguranță pe internet'),
    mc('Un prieten îți trimite un mesaj ciudat, cu un link la care nu te așteptai. Ce faci?','Îl întreb altfel dacă l-a trimis el și nu apăs',['Apăs imediat, e prietenul meu','Îl trimit la toată clasa','Scriu parola mea pe pagina deschisă'],'Contul prietenului poate fi spart. Linkurile neașteptate se verifică înainte să le deschizi.','Siguranță pe internet') ]
 ],
 vii:[
  [ mc('În ce unitate de măsură se exprimă, de obicei, viteza procesorului?','GHz (gigahertzi)',['GB (gigaocteți)','dpi','Mbps'],'GHz arată câte miliarde de cicluri pe secundă face procesorul. GB măsoară memoria, iar Mbps viteza rețelei.'),
    mc('Ce extensie are, de obicei, un document Microsoft Word modern?','.docx',['.xlsx','.pptx','.mp3'],'.docx este Word, .xlsx este Excel, .pptx este PowerPoint, iar .mp3 este un fișier audio.') ],
  [ mc('Cum se numește adresa unică a unui dispozitiv într-o rețea, de exemplu 192.168.1.10?','Adresă IP',['Adresă URL','Cod poștal','Adresă de e-mail'],'Adresa IP identifică un dispozitiv în rețea. URL-ul este adresa unei pagini, de exemplu https://edudigi.ro.'),
    mc('Ce este un mesaj „spam”?','Un mesaj nesolicitat, trimis în număr mare',['Un mesaj criptat','Un mesaj de la profesor','Un mesaj șters automat'],'Spamul înseamnă mesaje nedorite, adesea reclame sau încercări de păcălire. Nu apăsa pe linkurile din ele.') ],
  [ mc('Care dintre acestea este o greșeală când e vorba de parole?','Să folosești aceeași parolă la mai multe conturi',['Să folosești un manager de parole','Să alegi o parolă lungă','Să schimbi parola după un atac'],'Dacă un site este spart, atacatorii încearcă aceeași parolă pe alte site-uri. Fiecare cont trebuie să aibă parola lui.','Siguranță pe internet'),
    mc('Ce este „amprenta digitală” (urma ta online)?','Tot ce lași în urmă când folosești internetul: postări, comentarii, poze',['Amprenta degetului rămasă pe ecran','O parolă secretă','Un tip de virus'],'Ce postezi poate rămâne online mult timp, chiar dacă ștergi postarea. Gândește-te înainte să publici.','Siguranță pe internet') ],
  [ mc('Cum se scrie în binar numărul zecimal 5?','101',['110','11','1001'],'5 = 4 + 1, deci 1·4 + 0·2 + 1·1, adică 101.'),
    mc('În cifrul lui Cezar cu deplasare 1, litera A devine B. În ce se transformă litera Z?','A',['Y','B','Z'],'Alfabetul se „închide în cerc”: după Z se continuă cu A. Așa se calculează orice deplasare.') ],
  [ mc('Cum se numește povestea lui Charles Dickens, cu zgârcitul Scrooge vizitat de trei spirite?','„Colind de Crăciun”',['„Oliver Twist”','„Marile speranțe”','„Alice în Țara Minunilor”'],'„Colind de Crăciun” a apărut în 1843. Scrooge devine mai bun după vizitele spiritelor.','Cadou-surpriză'),
    mc('În ce lună este sărbătorit Sfântul Nicolae, când copiii primesc mici cadouri în ghete?','Decembrie',['Noiembrie','Ianuarie','Martie'],'Sfântul Nicolae se sărbătorește pe 6 decembrie, deci cu aproape trei săptămâni înainte de Crăciun.','Cadou-surpriză') ],
  [ mc('Ce este un VPN?','O conexiune criptată prin care traficul tău trece printr-un alt server',['Un program de editat poze','Un tip de antivirus','O rețea Wi-Fi fără parolă'],'VPN-ul ascunde conținutul traficului față de rețeaua locală (de exemplu un Wi-Fi public). Nu te face invizibil pe internet.','Siguranță pe internet'),
    mc('Ce face un keylogger?','Înregistrează în secret tastele apăsate, ca să afle parole',['Sortează fișierele pe disc','Face tastatura mai rapidă','Curăță virușii'],'Un keylogger este un program periculos. Antivirusul, actualizările și atenția la ce instalezi te protejează.','Siguranță pe internet') ]
 ],
 ix:[
  [ mc('Ce afișează, în Python, print(len("brad"))?','4',['3','5','brad'],'Funcția len() numără caracterele șirului: b, r, a, d, deci 4.'),
    mc('Ce tip de dată are în Python valoarea True?','bool',['str','float','list'],'bool este tipul logic: poate avea doar valorile True sau False. Se folosește în condiții (if, while).') ],
  [ mc('Ce protocol este folosit, de obicei, pentru trimiterea e-mailurilor?','SMTP',['FTP','SSH','DNS'],'SMTP trimite mesajele; pentru citire se folosesc IMAP sau POP3.'),
    mc('Câți octeți are 1 KiB (kibioctet)?','1024',['1000','512','2048'],'Prefixele binare (Ki, Mi, Gi) înseamnă puteri ale lui 2: 1 KiB = 2¹⁰ = 1024 de octeți.') ],
  [ mc('Ce este ingineria socială în securitatea informatică?','Manipularea oamenilor ca să dezvăluie informații sau să facă o acțiune dăunătoare',['Un program care sparge parole','Un tip de rețea de socializare','Construirea unui site pentru școală'],'Atacatorii păcălesc oamenii, nu calculatoarele: se dau drept bancheri, colegi sau suport tehnic. Verifică mereu cine îți scrie.','Securitate online'),
    mc('Ce este un atac „brute force” asupra unei parole?','Încercarea sistematică a tuturor combinațiilor posibile',['Un mesaj fals trimis de „bancă”','Instalarea unui antivirus','Interceptarea unui apel telefonic'],'Cu cât parola este mai lungă și mai variată, cu atât numărul de combinații crește foarte mult. De aceea contează lungimea.','Securitate online') ],
  [ mc('Cât este 0xA (hexazecimal) în sistemul zecimal?','10',['1','11','16'],'În baza 16, cifrele sunt 0–9 și A–F; A = 10, B = 11, ... F = 15.'),
    mc('Convertește numărul binar 1101 în zecimal.','13',['11','12','14'],'1101 = 1·8 + 1·4 + 0·2 + 1·1 = 13.') ],
  [ mc('Primul e-mail, trimis în 1971 de Ray Tomlinson, a introdus un simbol folosit și azi în adrese. Care?','@',['#','&','%'],'Ray Tomlinson a ales simbolul @ ca să separe numele utilizatorului de numele calculatorului.','Cadou-surpriză'),
    mc('În ce an a fost lansat primul iPhone?','2007',['2003','2010','2015'],'Primul iPhone a fost prezentat de Steve Jobs în ianuarie 2007 și a apărut la vânzare în vara aceluiași an.','Cadou-surpriză') ],
  [ mc('Ce face comanda „git commit”?','Salvează în istoricul local un instantaneu al modificărilor pregătite',['Șterge repository-ul','Descarcă proiectul de pe server','Unește două ramuri'],'Commit-ul este un punct din istoric. Pentru a trimite commit-urile pe server se folosește apoi „git push”.'),
    mc('Ce este un certificat SSL/TLS al unui site?','Un document digital care confirmă identitatea site-ului și permite conexiunea criptată',['O parolă a administratorului','O licență pentru reclame','Un tip de antivirus'],'Certificatul este emis de o autoritate de încredere. Browserul îl verifică înainte să afișeze lăcățelul.','Securitate online') ]
 ],
 xi:[
  [ mc('Care este complexitatea parcurgerii complete a unui vector cu n elemente?','O(n)',['O(1)','O(log n)','O(n²)'],'Fiecare element este vizitat o singură dată, deci timpul crește liniar cu n.'),
    mc('Ce este o clasă în programarea orientată pe obiecte?','Un șablon care descrie atributele și metodele obiectelor',['Un tip de buclă','Un fișier executabil','O variabilă globală'],'Din clasă se creează obiecte (instanțe). Clasa „Elev” poate avea atributele nume și clasă și metoda învață().') ],
  [ mc('Ce port folosește implicit HTTPS?','443',['80','21','25'],'HTTP folosește portul 80, iar HTTPS portul 443. FTP folosește 21, iar SMTP 25.'),
    mc('Care model de rețea are 7 straturi?','Modelul OSI',['Ethernet','Bluetooth','DNS'],'Modelul OSI are straturile: fizic, legătură de date, rețea, transport, sesiune, prezentare și aplicație.') ],
  [ mc('La ce folosește „salt”-ul când stochezi o parolă ca hash?','Face hash-uri diferite pentru parole identice și îngreunează atacurile cu tabele precalculate',['Face parola mai scurtă','Permite decriptarea parolei','Accelerează autentificarea'],'Salt-ul este o valoare aleatoare adăugată parolei înainte de hash. Două conturi cu aceeași parolă vor avea hash-uri diferite.','Securitate online'),
    mc('Schimbi în adresă „?cont=101” în „?cont=102” și vezi datele altui utilizator. Ce vulnerabilitate este?','IDOR (referință directă nesecurizată la obiecte)',['XSS','DDoS','Phishing'],'Serverul trebuie să verifice la fiecare cerere dacă utilizatorul are dreptul să vadă acel obiect, nu doar că este autentificat.','Securitate online') ],
  [ mc('Care este valoarea zecimală a lui 0b1011?','11',['13','9','15'],'1011 în binar = 8 + 0 + 2 + 1 = 11.'),
    mc('Cum se reprezintă −1 pe 8 biți, în complement față de 2?','11111111',['10000001','00000001','01111111'],'În complement față de 2, −1 înseamnă toți biții 1. Prin adunarea cu 1 se obține 100000000, adică 0 pe 8 biți.') ],
  [ mc('Cine a inventat World Wide Web, în 1989, la CERN?','Tim Berners-Lee',['Bill Gates','Steve Jobs','Linus Torvalds'],'Tim Berners-Lee a propus WWW în 1989 și a creat primul browser și primul server web.','Cadou-surpriză'),
    mc('Ce text afișează, prin tradiție, primul program scris într-un limbaj nou?','„Hello, World!”',['„Merry Christmas!”','„Test OK”','„Start”'],'„Hello, World!” este programul de început în aproape orice limbaj, popularizat de cartea despre limbajul C din 1978.','Cadou-surpriză') ],
  [ mc('Ce este un atac „man-in-the-middle”?','Atacatorul interceptează, și uneori modifică, comunicarea dintre două părți',['Trimiterea masivă de cereri către un server','Spargerea parolei prin încercări repetate','Rularea unui script în browserul victimei'],'Un Wi-Fi public nesecurizat este un loc ușor pentru acest atac. HTTPS și VPN-ul reduc riscul.','Securitate online'),
    mc('Ce spune principiul celui mai mic privilegiu?','Fiecare utilizator și program primește doar drepturile strict necesare',['Toți utilizatorii au drepturi de administrator','Parolele se schimbă zilnic','Datele se șterg după o zi'],'Dacă un cont este spart, pagubele rămân mici, pentru că acel cont nu avea drepturi în plus.','Securitate online') ]
 ]
};
for(const k in EXTRA) EXTRA[k].forEach((l,i)=>DATE[k].stati[i].push(...l));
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
  [70,925],[300,800],[100,680],[300,560],[100,440],[300,320],[100,200],[300,112]
];
const NS='http://www.w3.org/2000/svg';
function cale(i){ // segment între nodul i și i+1
  const [x1,y1]=NODURI[i], [x2,y2]=NODURI[i+1], dx=(x2-x1)*.55;
  return `M${x1} ${y1} C${x1+dx} ${y1}, ${x2-dx} ${y2}, ${x2} ${y2}`;
}
function harta(){
  const [sx,sy]=NODURI[0], [fx,fy]=NODURI[7];
  let svg=ART.fundalImg();
  for(let i=0;i<7;i++){
    svg+=`<path d="${cale(i)}" fill="none" stroke="#ffe58a" stroke-width="20" stroke-linecap="round" opacity=".55" filter="url(#fMoale)" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" class="sp glow" id="spg${i}"/>`;
    svg+=`<path d="${cale(i)}" fill="none" stroke="#ffcf3a" stroke-width="11" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" class="sp" id="sp${i}"/>`;
    svg+=`<path d="${cale(i)}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7" stroke-dasharray="0.1 14"/>`;
    svg+=`<path d="${cale(i)}" fill="none" stroke="#c9202e" stroke-width="5.6" stroke-linecap="round" stroke-dasharray="0.1 11"/>`;
    svg+=`<path d="${cale(i)}" id="pt${i}" fill="none" stroke="none"/>`;
  }
  svg+=ART.startImg(sx,sy);
  for(let k=1;k<=6;k++) svg+=ART.casutaImg(k,NODURI[k][0],NODURI[k][1],STATII[k-1].n);
  svg+=ART.finalImg(fx,fy);
  svg+=`<g class="sania-cer" aria-hidden="true"><g transform="scale(.5)">${ART.sanie()}</g></g>`;
  svg+=`<g id="urma" aria-hidden="true"></g><g id="mascota" aria-hidden="true"><g id="mascota-in"><g transform="translate(-34 -4) scale(.5)">${ART.sanie()}</g></g></g>`;
  $('harta').innerHTML=svg;
  document.querySelectorAll('.sclip').forEach(p=>{ p.style.animationDelay=p.dataset.d+'s'; });
  document.querySelectorAll('.cs').forEach(g=>{
    const k=+g.dataset.k; g.style.setProperty('--tx',NODURI[k][0]+'px'); g.style.setProperty('--ty',NODURI[k][1]+'px');
    g.addEventListener('click',()=>atingeStatie(k));
    g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault(); atingeStatie(k);} });
  });
  mascotaInit();
}
/* ----- mascota: sania cu Rudolf merge pe cărare ----- */
let MS={lung:[],s:0,anim:0};
function pozMascota(s){
  const i=Math.min(6,Math.floor(s)), t=Math.max(0,Math.min(1,s-i)), p=$('pt'+i), L=MS.lung[i];
  const a=p.getPointAtLength(L*t), b=p.getPointAtLength(Math.min(L,L*t+2)), c=p.getPointAtLength(Math.max(0,L*t-2));
  return {x:a.x,y:a.y,dx:b.x-c.x,dy:b.y-c.y};
}
function deseneazaMascota(s){
  const q=pozMascota(s); let ang=Math.atan2(q.dy,q.dx), flip=1;
  if(q.dx<0){ flip=-1; ang=Math.atan2(q.dy,-q.dx)*-1*-1; }
  ang=Math.max(-.5,Math.min(.5,ang));
  $('mascota').setAttribute('transform',`translate(${q.x.toFixed(1)} ${(q.y-22).toFixed(1)})`);
  $('mascota-in').setAttribute('transform',`scale(${flip} 1) rotate(${(ang*57.3*(flip)).toFixed(1)})`);
  return q;
}
function mascotaInit(){
  MS={lung:[...Array(7)].map((_,i)=>$('pt'+i).getTotalLength()),s:0.04,anim:0};
  deseneazaMascota(MS.s); mutaMascota(J?J.statia:0,true);
}
function mutaMascota(statia,rapid){
  const tinta=statia+.72; cancelAnimationFrame(MS.anim);
  if(rapid||redus()){ MS.s=tinta; deseneazaMascota(tinta); return; }
  const de=MS.s, dur=Math.max(900,Math.abs(tinta-de)*1900), t0=performance.now(); let ultima=0;
  (function pas(now){
    const u=Math.min(1,(now-t0)/dur), e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
    MS.s=de+(tinta-de)*e; const q=deseneazaMascota(MS.s);
    if(now-ultima>70){ ultima=now; scanteie(q.x,q.y); }
    if(u<1) MS.anim=requestAnimationFrame(pas);
  })(t0);
}
function scanteie(x,y){
  const g=$('urma'); if(!g) return;
  const p=document.createElementNS('http://www.w3.org/2000/svg','path');
  p.setAttribute('d','M0-5 L1.5-1.5 L5 0 L1.5 1.5 L0 5 L-1.5 1.5 L-5 0 L-1.5-1.5Z'); p.setAttribute('class','scan');
  p.setAttribute('fill',Math.random()<.5?'#ffd34d':'#fff'); p.setAttribute('transform',`translate(${(x+(Math.random()-.5)*10-6).toFixed(1)} ${(y-14+(Math.random()-.5)*10).toFixed(1)})`);
  g.append(p); setTimeout(()=>p.remove(),1000);
}
function actualizeazaHarta(aprinde){
  document.querySelectorAll('.cs').forEach(g=>{
    const k=+g.dataset.k, gata=k<=J.statia, cur=k===J.statia+1;
    g.classList.toggle('gata',gata); g.classList.toggle('cur',cur);
    g.classList.toggle('on',k<=J.statia+1); g.classList.toggle('bl',k>J.statia+1);
    g.setAttribute('aria-label',`Stația ${k}: ${STATII[k-1].n}${gata?' – terminată':cur?' – apasă pentru întrebări':' – blocată'}`);
  });
  for(let i=0;i<7;i++){ const on=i<=J.statia; ['sp','spg'].forEach(pf=>{ const p=$(pf+i); if(p) p.classList.toggle('on',on); }); }
  if(MS.lung.length && MS.tinta!==J.statia){ MS.tinta=J.statia; mutaMascota(J.statia,false); }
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

function setDinCamera(intrebari){
  const q=intrebari.map(x=>({t:'mc',tag:'Întrebare de la profesor',q:x.q,a:[x.o[x.c],...x.o.filter((_,i)=>i!==x.c)],e:x.e||'Răspunsul corect este marcat mai sus.'}));
  const n=q.length-1, baza=Math.floor(n/5), extra=n%5, stati=[[],[],[],[],[],[]]; let p=0, r=0;
  for(let s=0;s<6;s++){
    const cnt=s===4?1:baza+(r++<extra?1:0);
    for(let c=0;c<cnt;c++) stati[s].push(q[p++]);
  }
  return stati;
}
function porneste(clasa,nume,camera){
  let stati,titlu;
  if(camera){ stati=setDinCamera(camera.intrebari); titlu=camera.titlu; }
  else { const d=DATE[clasa]; titlu=d.nume; const NR=[2,2,2,2,1,2];
    stati=d.stati.map((l,i)=>amesteca(l).slice(0,NR[i]).map(q=>({...q,items:q.items?q.items.slice():undefined,a:q.a?q.a.slice():undefined}))); }
  J={clasa,nume,camera:camera||null,titlu,statia:0,corecte:0,gresite:0,serie:0,nr:0,
     total:stati.reduce((s,l)=>s+l.length,0),set:stati};
  arata('harta'); $('b-nume').textContent=`🎅 ${nume} · ${titlu}`;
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
  corp.innerHTML=`<p class="f-q">În depozit stă un cadou mare, legat cu fundă. Elfii spun că nimeni nu l-a deschis încă!</p><div class="rand-cadou">${ART.cadou()}</div>`;
  document.querySelectorAll('#f-corp .sclip').forEach(p=>{ p.style.animationDelay=p.dataset.d+'s'; });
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
  const rezumat=el('div',{class:'rezumat'},el('span',{class:'pil',text:`✔ Corecte: ${J.corecte}`}),el('span',{class:'pil',text:`✖ Greșite: ${J.gresite}`}),el('span',{class:'pil',text:J.camera?J.titlu:`Clasa ${DATE[J.clasa].nume}`}));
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
  rep.addEventListener('click',()=>{ confettiOprit(); porneste(J.clasa,J.nume,J.camera); });
  const alt=el('button',{class:'btn auriu',type:'button',text:'Alege altă clasă'});
  alt.addEventListener('click',()=>{ confettiOprit(); arata('start'); });
  if(J.camera) alt.textContent='Alt cod sau altă clasă';
  card.append(rep,alt);
  arata('rez'); window.scrollTo(0,0);
  if(J.camera) trimiteRezultat();
  if(sus) confetti(220);
}
function trimiteRezultat(){
  try{ fetch(`/api/escape/${J.camera.cod}/rezultat`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nume:J.nume,corecte:J.corecte,total:J.total})}).catch(()=>{}); }catch(e){}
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
$('btn-start').addEventListener('click',async()=>{
  const nume=$('nume').value.trim().replace(/\s+/g,' ');
  const er=$('eroare-start');
  const cod=$('cod').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(!nume){ er.textContent='Scrie mai întâi numele tău sau al echipei.'; $('nume').focus(); return; }
  if(cod){
    if(cod.length!==6){ er.textContent='Codul are 6 caractere (litere și cifre).'; $('cod').focus(); return; }
    er.textContent='Caut escape room-ul…'; $('btn-start').disabled=true;
    try{
      const r=await fetch('/api/escape/'+cod); const d=await r.json().catch(()=>({}));
      if(!r.ok){ er.textContent=d.error||'Codul nu există sau escape room-ul este închis.'; return; }
      er.textContent=''; salveaza('mc-nume',nume); salveaza('mc-cod',cod);
      porneste('',nume,d);
    }catch(e){ er.textContent='Nu m-am putut conecta. Verifică internetul și încearcă din nou.'; }
    finally{ $('btn-start').disabled=false; }
    return;
  }
  if(!clasaAleasa){ er.textContent='Scrie codul de la profesor sau alege clasa.'; return; }
  er.textContent=''; salveaza('mc-nume',nume); salveaza('mc-clasa',clasaAleasa);
  porneste(clasaAleasa,nume);
});
$('nume').addEventListener('keydown',e=>{ if(e.key==='Enter') $('btn-start').click(); });
$('cod').addEventListener('keydown',e=>{ if(e.key==='Enter') $('btn-start').click(); });
$('cod').addEventListener('input',()=>{ $('cod').value=$('cod').value.toUpperCase().replace(/[^A-Z0-9]/g,''); });
try{ const c=new URLSearchParams(location.search).get('cod'); if(c) $('cod').value=c.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6); }catch(e){}
const deschideAj=()=>{ $('ajutor').hidden=false; document.body.style.overflow='hidden'; $('aj-inchide').focus(); };
const inchideAj=()=>{ $('ajutor').hidden=true; document.body.style.overflow=$('foaie').hidden?'':'hidden'; };
$('btn-ajutor').addEventListener('click',deschideAj); $('btn-aj2').addEventListener('click',deschideAj); $('aj-inchide').addEventListener('click',inchideAj);
$('ajutor').addEventListener('click',e=>{ if(e.target===$('ajutor')) inchideAj(); });
addEventListener('keydown',e=>{ if(e.key==='Escape'&&!$('ajutor').hidden) inchideAj(); });
$('f-titlu').setAttribute('tabindex','-1');

function initArta(){
  $('defs-glob').innerHTML=`<defs>${ART.defs()}${ART.crenga()}</defs>`;
  $('hero-box').innerHTML=ART.hero(); $('ghirl-box').innerHTML=ART.ghirlanda();
  document.querySelectorAll('.stl').forEach(p=>{ p.style.animationDelay=p.dataset.d+'s'; });
  if(redus()) document.querySelectorAll('animateMotion').forEach(a=>a.remove());
}
initArta(); deseneazaClase(); arata('start'); zPorneste();
