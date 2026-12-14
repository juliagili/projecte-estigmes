// Cada opció: t = text, r = què passa, e = [diners, salut, suport]
// Cada situació acaba amb un fet "d'atzar" que no depèn de la persona.
const situacions = [
 {titol:"Perds la feina",
  text:"Ets la Laia / en Marc. Tens 46 anys, vius de lloguer i portes nou anys a la mateixa empresa. Un dilluns t'anuncien que tanca. Tens estalvis per a pocs mesos.",
  opcions:[
   {t:"Acceptar la primera feina que surti, encara que sigui precària",r:"Entres amb contractes de pocs dies. Cobres alguna cosa, però mai saps quant.",e:[-10,-10,0]},
   {t:"Buscar amb calma una feina del teu sector",r:"Envies desenes de currículums. Gairebé ningú contesta.",e:[-20,-5,0]},
   {t:"Fer un curs per reciclar-te",r:"Aprens coses útils, però mentre estudies els estalvis baixen.",e:[-25,0,5]}],
  atzar:["L'atur triga setmanes a arribar per un error en els papers.","L'empresa et deu l'última nòmina i no saps quan la cobraràs."]},
 {titol:"Et pugen el lloguer",
  text:"S'acaba el contracte. El propietari et demana 250 € més cada mes.",
  opcions:[
   {t:"Pagar-ho i retallar en menjar i calefacció",r:"Conserves el pis. Passes fred i menges pitjor.",e:[-20,-20,0]},
   {t:"Buscar un pis més barat",r:"Sense nòmina estable, et rebutgen una vegada rere l'altra. Acabes pagant la pujada mentre busques.",e:[-20,-10,0]},
   {t:"Llogar una habitació",r:"Estalvies, però perds intimitat i has de vendre o regalar mig pis.",e:[-5,-10,-5]}],
  atzar:["Els preus del barri han pujat molt aquest any. No hi ha res assequible.","Et demanen diversos mesos de fiança per avançat."]},
 {titol:"Et poses malalt/a",
  text:"Fa dies que tens un dolor fort a l'esquena. Tot just t'han ofert uns torns carregant caixes.",
  opcions:[
   {t:"Treballar igualment: no et pots permetre dir que no",r:"Cobres uns dies, fins que el dolor et deixa al llit.",e:[5,-30,0]},
   {t:"Parar i anar al metge",r:"Et diuen que necessites repòs. Els torns se'ls queda una altra persona.",e:[-20,-10,0]},
   {t:"Automedicar-te i fer només alguns torns",r:"Aguantes a mitges. Dorms malament i el dolor es fa crònic.",e:[-10,-25,0]}],
  atzar:["La visita amb l'especialista té una llista d'espera de mesos.","El tractament que et va bé no està cobert del tot."]},
 {titol:"Demanar ajuda",
  text:"Ja deus un mes de lloguer. Et fa vergonya que algú ho sàpiga.",
  opcions:[
   {t:"Explicar-ho a la família o a les amistats",r:"Algú et deixa diners i t'escolta. També hi ha qui s'allunya.",e:[10,5,10]},
   {t:"Anar a serveis socials",r:"T'atenen bé, però has de reunir molts documents i esperar.",e:[5,0,5]},
   {t:"Resoldre-ho tu sol/a",r:"Demanes un préstec ràpid amb interessos molt alts i deixes de veure gent.",e:[-15,-15,-25]}],
  atzar:["La persona que més t'ajudava ha de marxar a viure lluny.","L'ajut que demanaves s'ha quedat sense pressupost fins l'any que ve."]},
 {titol:"Arriba l'avís de desnonament",
  text:"Tens una carta del jutjat. Queden poques setmanes.",
  opcions:[
   {t:"Buscar assessorament legal i d'habitatge",r:"Guanyes una mica de temps i entens quins drets tens.",e:[0,-5,10]},
   {t:"Marxar abans que et facin fora",r:"T'estalvies el mal tràngol, però et quedes sense adreça i sense opcions de negociar.",e:[-10,-10,-10]},
   {t:"Intentar pactar amb el propietari",r:"Li ofereixes pagar a terminis. Has de posar-hi els últims diners.",e:[-15,-5,0]}],
  atzar:["El propietari ven el pis i el nou amo no vol pactar res.","La llista d'espera per a un habitatge social és de molts anys."]}
];

const mites = [
 {f:"Viuen al carrer perquè volen.",
  d:"Entre els principals motius que donen hi ha haver de començar de zero en arribar d'un altre país (28,8%), perdre la feina (26,8%) i el desnonament (16,1%). Es podia triar més d'un motiu."},
 {f:"No volen treballar.",
  d:"Un 5,4% té feina i un 71,2% està a l'atur. D'aquests, el 52,3% no en busca: els motius principals són la salut (42,5% dels qui no busquen) i no tenir papers per treballar (21,8%)."},
 {f:"Gairebé tots tenen problemes amb l'alcohol o les drogues.",
  d:"Un 55,7% no beu alcohol i un 3,9% en fa un consum alt o excessiu. Sobre les drogues, un 18,3% n'havia consumit l'últim mes. Les addiccions existeixen, però no defineixen tothom."},
 {f:"No tenen estudis.",
  d:"El 65% té estudis secundaris i l'11,3%, estudis superiors."},
 {f:"El principal problema de seguretat és que són perillosos.",
  d:"La meitat (50,3%) ha estat víctima d'algun delicte o agressió. Entre les dones víctimes, un 21,9% ha patit una agressió sexual."}
];
const respostes = ["Hi estic d'acord","No ho sé","No hi estic d'acord"];
let abans = [], despres = [];

const app = document.getElementById("app");
let pas, estat, historia;
const noms = ["Diners","Salut","Suport"];
const limit = n => Math.max(0, Math.min(100, n));

function barres(){
  return '<div class="barres">' + noms.map((n,i) =>
    `<div>${n}: ${estat[i]}<div class="barra"><i style="width:${estat[i]}%"></i></div></div>`).join("") + '</div>';
}
function mostra(html){
  app.innerHTML = html;
  window.scrollTo(0,0);
}
function inici(){
  mostra(`<h1>El camí cap al carrer</h1>
  <p>Una història on a cada moment has de triar <b>quina creus que és la millor opció</b>.</p>
  <p>No hi ha respostes correctes. I no tot depèn de tu.</p>
  <button class="principal" id="b">Començar</button>
  <p class="petit">Història de ficció, pensada per reflexionar sobre el sensellarisme.</p>`);
  document.getElementById("b").onclick = () => { pas = 0; estat = [60,80,60]; historia = []; abans = []; despres = []; opinio(0,abans,situacio); };
}
function opinio(i,llista,seguent){
  const abansDeJugar = llista === abans;
  mostra(`<div class="carta"><div class="petit">${abansDeJugar ? "Abans de començar" : "Després de la història"} · ${i+1} de ${mites.length}</div>
  <h2>«${mites[i].f}»</h2><p class="pregunta">Què en penses${abansDeJugar ? "" : " ara"}?</p><div id="ops"></div></div>`);
  respostes.forEach(r => {
    const b = document.createElement("button");
    b.textContent = r;
    b.onclick = () => { llista.push(r); i+1 < mites.length ? opinio(i+1,llista,seguent) : seguent(); };
    document.getElementById("ops").appendChild(b);
  });
}
function estigmes(){
  mostra(`<h1>Trenquem estigmes</h1>` + mites.map((m,i) =>
    `<div class="carta"><h2>«${m.f}»</h2>
    <p class="canvis">Abans: ${abans[i]}<br>Ara: ${despres[i]}</p><p>${m.d}</p></div>`).join("") +
  `<p class="petit">Font: <a href="https://www.ine.es/prensa/epsh_2022.pdf">INE, Encuesta a las personas sin hogar 2022</a>. Dades d'Espanya sobre persones adultes ateses en centres d'allotjament i menjadors; no representen necessàriament tothom que viu al carrer.</p>
  <p><b>Una persona sense llar és, abans que res, una persona.</b></p>
  <button class="principal" id="b">Tornar a jugar</button>`);
  document.getElementById("b").onclick = inici;
}
function situacio(){
  const s = situacions[pas];
  mostra(barres() + `<div class="carta"><div class="petit">Situació ${pas+1} de ${situacions.length}</div>
  <h2>${s.titol}</h2><p>${s.text}</p>
  <p class="pregunta">Què escolliries com a millor opció?</p><div id="ops"></div></div>`);
  s.opcions.forEach(o => {
    const b = document.createElement("button");
    b.textContent = o.t;
    b.onclick = () => resultat(s,o);
    document.getElementById("ops").appendChild(b);
  });
}
function resultat(s,o){
  const atzar = s.atzar[Math.floor(Math.random()*s.atzar.length)];
  const cop = [-5,-3,-3];
  estat = estat.map((v,i) => limit(v + o.e[i] + cop[i]));
  historia.push({titol:s.titol, tria:o.t, atzar});
  const canvis = noms.map((n,i) => { const d = o.e[i]+cop[i]; return `${n} ${d>0?"+":""}${d}`; }).join(" · ");
  const ultim = pas === situacions.length-1;
  mostra(barres() + `<div class="carta"><h2>Has triat</h2><p><i>${o.t}</i></p><p>${o.r}</p>
  <p class="sort"><b>I a més, sense que ho hagis triat:</b><br>${atzar}</p>
  <p class="canvis">${canvis}</p>
  <button class="principal" id="b">${ultim ? "Veure el final" : "Continuar"}</button></div>`);
  document.getElementById("b").onclick = () => { pas++; ultim ? final() : situacio(); };
}
function final(){
  const [diners,salut,suport] = estat;
  const total = diners + salut + suport;
  let titol, text;
  if (diners <= 10 && suport < 45){
    titol = "Aquesta nit dorms al carrer";
    text = "Tens una motxilla i el mòbil amb poca bateria. Fa uns mesos tenies feina i casa.";
  } else if (total < 95){
    titol = "Dorms on pots";
    text = "Un sofà prestat, una pensió, algunes nits al ras. No tens llar, encara que no sempre es vegi.";
  } else {
    titol = "Encara tens un sostre, per poc";
    text = "El suport que has conservat t'aguanta. Un altre imprevist ho podria canviar tot.";
  }
  mostra(barres() + `<div class="carta"><h2>${titol}</h2><p>${text}</p>
  <h2>El teu camí</h2><ul>${historia.map(h =>
    `<li><b>${h.titol}.</b> Vas triar: ${h.tria.toLowerCase()}.<br><span class="petit">Fora del teu control: ${h.atzar}</span></li>`).join("")}</ul>
  <p class="pregunta">Per pensar-hi</p>
  <ul><li>Hi havia alguna opció realment bona?</li>
  <li>Què t'hauria calgut, i de qui, perquè anés d'una altra manera?</li>
  <li>Quan veus algú dormint al carrer, quina història imagines ara?</li></ul>
  <p class="petit">Si tu o algú proper esteu en una situació així, podeu adreçar-vos als serveis socials del vostre ajuntament. En una emergència, truqueu al 112.</p>
  <button class="principal" id="b">Trenquem estigmes</button></div>`);
  document.getElementById("b").onclick = () => opinio(0,despres,estigmes);
}
inici();
