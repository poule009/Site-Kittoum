const NUMERO=''; // numéro WhatsApp avec l'indicatif, sans + ni espaces
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const f=n=>n.toLocaleString('fr-FR')+' F';
const pl=(n,m)=>n+' '+m+(n>1?'s':'');

const trait=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={
 entrer:trait('<path d="M14 4h5v16h-5"/><path d="M4 12h10M10 8l4 4-4 4"/>'),
 sortir:trait('<path d="M10 4H5v16h5"/><path d="M10 12h10M16 8l4 4-4 4"/>'),
 personne:trait('<circle cx="12" cy="8" r="3.500"/><path d="M5 20c1-4 4-5.500 7-5.500s6 1.500 7 5.500"/>'),
 lit:trait('<path d="M3 5v14M3 15h18M21 19v-6a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>'),
 bain:trait('<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM7 19l-1 2M17 19l1 2M6 12V5a2 2 0 0 1 4 0"/>'),
 surface:trait('<path d="M5 10V5h5M5 5l5 5M19 14v5h-5M19 19l-5-5"/>'),
 lieu:trait('<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2"/>'),
 cour:trait('<path d="M3 5c2.500 3 5.500 4.500 9 4.500S18.500 8 21 5M5 8v12h14V8M12 20v-4"/>'),
 auto:trait('<path d="M4 16v-4l2-6h12l2 6v4zM6 16v3M18 16v3"/>'),
 eau:trait('<path d="M12 3s6 7 6 11.500a6 6 0 0 1-12 0C6 10 12 3 12 3z"/>'),
 cle:trait('<circle cx="7" cy="12" r="4"/><path d="M11 12h10M18 12v4"/>'),
 coeur:trait('<path d="M12 20S3.500 15 3.500 8.800A4.600 4.600 0 0 1 12 6.300a4.600 4.600 0 0 1 8.500 2.500C20.500 15 12 20 12 20z"/>'),
 maison:trait('<path d="M3 10c3 1.500 6 0 9-5 3 5 6 6.500 9 5M5 11v9h14v-9"/>'),
 etiquette:trait('<path d="M3 12V4h8l10 10-7 7z"/><circle cx="8" cy="9" r="1.3"/>'),
 soleil:trait('<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>'),
 mois:trait('<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/>'),
 terrain:trait('<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M11 4h2M11 20h2M4 11v2M20 11v2"/><circle cx="12" cy="12" r="2"/>'),
 loupe:trait('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>'),
 retour:trait('<path d="M15 5l-7 7 7 7"/>'),
 croix:trait('<path d="M6 6l12 12M18 6L6 18"/>'),
 ok:trait('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),
 bulle:trait('<path d="M4 20l1.500-4.500A8 8 0 1 1 8.500 18.500z"/>'),
 mail:trait('<rect x="3" y="5.500" width="18" height="13" rx="3"/><path d="M4 8l8 5.500L20 8"/>'),
 grille:trait('<rect x="4" y="4" width="6.500" height="6.500" rx="1.5"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.5"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.5"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.5"/>'),
 heure:trait('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>'),
 tel:trait('<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>')
};

/* genre : vacances | mois | vivre | maison | terrain */
const GENRES={
 vacances:{nom:'Quelques jours',choix:'Quelques jours (vacances)',long:'Pour quelques jours',icone:'soleil',route:'louer'},
 mois:{nom:'Quelques mois',choix:'Quelques mois (meublé)',long:'Pour quelques mois',icone:'mois',route:'louer'},
 vivre:{nom:'Un an ou plus',choix:'Un an ou plus (non meublé)',long:'Louer à l’année',icone:'cle',route:'louer'},
 maison:{nom:'Maisons',choix:'Une maison ou un appartement',long:'Maisons à vendre',icone:'maison',route:'acheter'},
 terrain:{nom:'Terrains',choix:'Un terrain à bâtir',long:'Terrains à vendre',icone:'terrain',route:'acheter'}
};
const PAPIERS={
 'Titre foncier':'Le terrain est immatriculé. C’est la propriété la plus sûre',
 'Bail':'L’État loue le terrain pour une longue durée. Il peut souvent devenir un titre foncier',
 'Délibération':'La commune attribue l’usage du terrain. Ce n’est pas encore un titre de propriété'
};
const maison=(id,genre,nom,quartier,prix,ch,sdb,surface,photos,atouts,texte)=>({id,genre,nom,quartier,prix,ch,sdb,surface,photos,atouts,texte});
const BIENS=[
 maison('couchant','vacances','Villa du Couchant','Yoff',85000,4,3,260,['villa','salon','chambre'],['cour','auto','eau'],'Piscine à débordement et terrasse face au soir'),
 maison('jardin','vacances','Maison du Jardin','Ngor',120000,4,3,280,['sn-villa-piscine','jardin','loft','chambre'],['cour','auto','eau'],'De plain-pied, avec pelouse et grande terrasse'),
 maison('sable','mois','Loft Sable','Point E',500000,2,1,95,['sn-immeuble-balcons','loft','cuisine'],['auto','eau','cle'],'Grand séjour clair ouvert par une baie vitrée'),
 maison('calme','mois','Studio Calme','Ouakam',220000,1,1,32,['chambre','loft'],['eau','cle'],'Studio meublé, vous arrivez avec votre valise'),
 maison('clair','vivre','Appartement Clair','Mermoz',350000,2,1,82,['sn-mermoz-immeuble','salon','chambre'],['eau','cle'],'Lumineux, avec du parquet et de grandes fenêtres'),
 maison('ilot','vivre','L’Îlot','Fann',450000,3,2,115,['sn-immeuble-blanc','cuisine','loft'],['auto','eau','cle'],'Cuisine ouverte avec un grand îlot pour les repas en famille'),
 maison('blanche','maison','Villa Blanche','Almadies',350000000,5,4,420,['blanche','sejour','cuisine','chambre'],['cour','auto','eau'],'Grande villa claire avec piscine et terrasse couverte'),
 maison('ardoise','maison','Résidence Ardoise','Sacré-Cœur',95000000,3,2,130,['sn-mermoz-villa','sejour','cuisine','chambre'],['auto','eau','cle'],'Appartement contemporain ouvert sur la verdure'),
 {id:'diam',genre:'terrain',nom:'Terrain d’angle',quartier:'Diamniadio',prix:18000000,surface:300,cotes:[15,20],papier:'Titre foncier',texte:'Deux façades sur rue, terrain plat'},
 {id:'massar',genre:'terrain',nom:'Parcelle à bâtir',quartier:'Keur Massar',prix:7500000,surface:150,cotes:[10,15],papier:'Délibération',texte:'Dans un quartier déjà habité'},
 {id:'lac',genre:'terrain',nom:'Grand terrain',quartier:'Lac Rose',prix:12000000,surface:500,cotes:[20,25],papier:'Bail',texte:'De l’espace pour une maison et un jardin'}
];
const tarif=b=>f(b.prix)+(b.genre==='vacances'?' la nuit':b.genre==='mois'||b.genre==='vivre'?' par mois':'');
const geste=b=>b.genre==='vacances'?'Réserver':'Prendre rendez-vous';
const QUARTIERS=route=>[...new Set(BIENS.filter(b=>!route||GENRES[b.genre].route===route).map(b=>b.quartier))].sort();

/* plan de la parcelle, tant qu'il n'y a pas de photo du terrain */
const plan=b=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Plan du terrain, ${b.cotes[0]} mètres sur ${b.cotes[1]}">
<rect x="96" y="72" width="208" height="256" rx="10" fill="#EBD6AC"/><rect x="96" y="72" width="208" height="256" rx="10" fill="none" stroke="#163A8C" stroke-width="2.5" stroke-dasharray="1 10" stroke-linecap="round"/>
<g fill="#163A8C" text-anchor="middle"><text x="200" y="212" font-size="34" font-weight="600">${b.surface} m²</text><g font-size="19"><text x="200" y="356">${b.cotes[0]} m</text><text transform="translate(70 200) rotate(-90)">${b.cotes[1]} m</text></g></g></svg>`;
const CADRE={villa:'50% 14%',salon:'50% 75%','dk-almadies':'50% 62%','dk-cote':'60% 50%','dk-ouakam':'45% 60%','sn-immeuble-blanc':'50% 40%'};
/* photos réelles des quartiers */
const VUES={Ngor:['dk-plage','La plage de Ngor'],Ouakam:['dk-ouakam','La mosquée de la Divinité, à Ouakam'],Almadies:['dk-almadies','La côte des Almadies'],'Lac Rose':['dk-lac','Les pirogues du Lac Rose']};
const PETITES={"blanche":1920,"chambre":1920,"cuisine":1920,"dk-cote":1600,"dk-lac":1300,"dk-ngor":1700,"jardin":1920,"loft":1920,"salon":1599,"sejour":1920,"sn-immeuble-balcons":1280,"sn-mermoz-immeuble":1280,"sn-mermoz-villa":1280,"sn-villa-piscine":1280,"villa":1600};
const photo=(p,alt,vite,taille)=>`<img src="img/${p}.webp"${taille&&PETITES[p]?` srcset="img/${p}-1000.webp 1000w, img/${p}.webp ${PETITES[p]}w" sizes="${taille}"`:''} alt="${alt}"${vite?'':' loading="lazy"'} style="object-position:${CADRE[p]||'50% 50%'}">`;
const TAILLE='(min-width:960px) 480px, 100vw';
const image=b=>b.genre==='terrain'?plan(b):photo(b.photos[0],b.nom,false,TAILLE);

let favoris=[];try{favoris=JSON.parse(localStorage.getItem('kt-favoris'))||[]}catch(e){}
const coeur=b=>`<button class="aimer" data-aimer="${b.id}" aria-pressed="${favoris.includes(b.id)}" aria-label="Garder ${b.nom} en favori">${I.coeur}</button>`;
const ETIQ={vacances:'Quelques jours',mois:'Quelques mois',vivre:'Un an ou plus',maison:'À vendre',terrain:'Terrain à vendre'};
const texteCarte=b=>`<h3>${b.nom}</h3><p>${b.genre==='terrain'?`${b.quartier}, ${b.surface} m²`:`${b.quartier}, ${pl(b.ch,'chambre')}`}</p><p class="prix">${tarif(b).replace(/^(.*? F)/,'<b>$1</b>')}</p>`;
const carte=b=>`<article class="carte"><a href="#bien-${b.id}"><span class="photo${b.genre==='terrain'?' dessin':''}">${image(b)}<span class="etiq">${ETIQ[b.genre]}</span></span>
 ${texteCarte(b)}</a>${coeur(b)}</article>`;
/* carte de liste, les photos défilent au doigt */
const carteGalerie=b=>{if(b.genre==='terrain')return carte(b);const p=b.photos.slice(0,3);
 return `<article class="carte"><div class="media"><div class="glisse">${p.map((x,i)=>`<a href="#bien-${b.id}" tabindex="${i?-1:0}">${photo(x,b.nom+', photo '+(i+1),false,TAILLE)}</a>`).join('')}</div>
 <span class="etiq">${ETIQ[b.genre]}</span><button type="button" class="pas avant" data-glisse="-1" aria-label="Photo précédente" hidden>${I.retour}</button><button type="button" class="pas apres" data-glisse="1" aria-label="Photo suivante">${I.retour}</button><span class="points" aria-hidden="true">${p.map((_,i)=>`<i${i?'':' class="ici-meme"'}></i>`).join('')}</span></div>
 <a href="#bien-${b.id}">${texteCarte(b)}</a>${coeur(b)}</article>`};


const prix=b=>tarif(b).replace(/^(.*? F)/,'<b>$1</b>');
const wa=t=>`https://wa.me/${NUMERO}?text=${encodeURIComponent(t)}`;
const propre=s=>s.trim().replace(/[<>&"]/g,'');
const PLANS={"Almadies": "plan-0", "Ngor": "plan-1", "Yoff": "plan-2", "Ouakam": "plan-3", "Mermoz": "plan-4", "Fann": "plan-5", "Point E": "plan-6", "Sacré-Cœur": "plan-7", "Diamniadio": "plan-8", "Keur Massar": "plan-9", "Lac Rose": "plan-10"};
const OSM='<a class="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
const planQuartier=(q,texte)=>`<div class="plan-quartier"><img src="img/${PLANS[q]}.svg" alt="Plan des rues, ${q}" loading="lazy"><span class="ici">${I.lieu}${texte||q}</span>${OSM}</div>`;

/* ---------- navigation ---------- */
const NAV=[['accueil','Accueil',I.maison],['louer','Louer',I.cle],['acheter','Acheter',I.etiquette],['favoris','Favoris',I.coeur],['contact','Contact',I.bulle]];
$('.onglets').innerHTML=NAV.map(([k,v,i])=>`<a href="#${k}" data-nav="${k}">${i}${v}</a>`).join('');
$('.menu').innerHTML=NAV.slice(1).map(([k,v])=>`<a href="#${k}" data-nav="${k}">${v}</a>`).join('');
const TYPES={louer:['vacances','mois','vivre'],acheter:['maison','terrain']};
let quartier='';

/* ---------- accueil ---------- */
let envie={route:'louer',genre:'vacances'},lieu='';
function accueil(v){
 const phares=['couchant','blanche','sable','clair','diam','jardin','ilot','ardoise','calme','massar','lac'].map(i=>BIENS.find(b=>b.id===i));
 v.innerHTML=`
 <section class="hero">
  <img src="img/dk-ngor.webp" alt="La baie de Ngor et ses pirogues, à Dakar" fetchpriority="high">
  <div class="large"><h1>Un toit pour les vôtres</h1>
  <p class="chapo">Louez ou achetez à Dakar, avec le prix affiché</p></div>
 </section>
 <div class="large recherche">
  <form class="chercher" aria-label="Rechercher un bien" onsubmit="return false">
   <div class="bascule" role="group" aria-label="Louer ou acheter">${['louer','acheter'].map(r=>`<button type="button" data-route="${r}">${r==='louer'?'Louer':'Acheter'}</button>`).join('')}</div>
   <div class="cases">
    <label class="case"><span id="question"></span><select id="quoi"></select></label>
    <label class="case"><span>Quartier</span><select id="ou"></select></label>
   </div>
   <button type="button" class="btn" id="voir"></button>
  </form>
 </div>
 <section class="section large">
  <div class="tetiere"><h2>Les biens du moment</h2><div class="fleches"><button type="button" data-defile="-1" aria-label="Biens précédents">${I.retour}</button><button type="button" data-defile="1" aria-label="Biens suivants">${I.retour}</button></div></div>
  <div class="rang">${phares.map(carte).join('')}</div>
 </section>
 <section class="quartiers"><div class="large">
  <h2>Où voulez-vous habiter</h2>
  <div class="c-choix"></div>
  <div class="c-hote"></div>
 </div></section>
 <section class="section large confiance"><h2>Avec nous, c’est clair</h2><ul>
   <li>${I.etiquette}<h3>Le prix est affiché</h3><p>Vous le voyez avant de nous écrire</p></li>
   <li>${I.ok}<h3>Les papiers sont montrés</h3><p>Vous les lisez avant de payer quoi que ce soit</p></li>
   <li>${I.lieu}<h3>On visite avec vous</h3><p>On connaît les quartiers et on y est présent</p></li></ul></section>
`;

 let carteAccueil;
 const prendre=q=>{lieu=q;$('.c-choix',v).innerHTML=champQuartier(q);carteAccueil.maj(true)};
 const maj=()=>{
  if(!TYPES[envie.route].includes(envie.genre))envie.genre=TYPES[envie.route][0];
  $$('[data-route]',v).forEach(b=>b.setAttribute('aria-pressed',b.dataset.route===envie.route));
  $('#question',v).textContent=envie.route==='louer'?'Pour combien de temps':'Je cherche';
  $('#quoi',v).innerHTML=TYPES[envie.route].map(g=>`<option value="${g}"${g===envie.genre?' selected':''}>${GENRES[g].choix}</option>`).join('');
  const l=BIENS.filter(b=>b.genre===envie.genre),qs=[...new Set(l.map(b=>b.quartier))].sort();
  if(!qs.includes(quartier))quartier='';
  $('#ou',v).innerHTML='<option value="">Partout à Dakar</option>'+qs.map(q=>`<option${q===quartier?' selected':''}>${q}</option>`).join('');
  const n=l.filter(b=>!quartier||b.quartier===quartier).length;
  $('#voir',v).innerHTML=I.loupe+(n>1?`Voir les ${n} biens`:'Voir le bien');
 };
 v.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.route){envie.route=b.dataset.route;maj()}
  else if(b.dataset.choisir!==undefined)choisirQuartier(BIENS,lieu,prendre)
  else if(b.dataset.defile){const r=$('.rang',v);r.scrollBy({left:b.dataset.defile*r.clientWidth,behavior:'smooth'})}
  else if(b.id==='voir')location.hash=envie.route+'-'+envie.genre};
 v.onchange=e=>{
  if(e.target.id==='quoi'){envie.genre=e.target.value;maj()}
  else if(e.target.id==='ou'){quartier=e.target.value;maj()}};
 maj();
 $('.c-choix',v).innerHTML=champQuartier(lieu);
 carteAccueil=monterCarte($('.c-hote',v),{biens:()=>BIENS,choisi:()=>lieu,surChoix:prendre});
}

/* ---------- liste ---------- */
const BUDGETS={vacances:[100000,150000],mois:[250000,600000],vivre:[400000,500000],maison:[100000000,400000000],terrain:[10000000,15000000,20000000],acheter:[20000000,100000000,400000000]};
const court=n=>n>=1e6?(n/1e6).toLocaleString('fr-FR')+' M':Math.round(n/1000)+' k';
function liste(v,route,genre){
 if(quartier&&!QUARTIERS(route).includes(quartier))quartier='';
 let max=0,surCarte=false,carteListe;
 const cle=genre||(route==='acheter'?'acheter':'');
 const dansType=()=>BIENS.filter(b=>GENRES[b.genre].route===route&&(!genre||b.genre===genre)&&(!max||b.prix<=max));
 v.innerHTML=`<div class="large page liste"><h1>${genre?GENRES[genre].long:route==='louer'?'Louer à Dakar':'Acheter à Dakar'}</h1>
  <div class="filtres">
   <nav class="types" aria-label="Type">${['',...TYPES[route]].map(g=>`<a href="#${route}${g?'-'+g:''}"${g===genre?' aria-current="true"':''}>${g?I[GENRES[g].icone]:I.grille}<span>${g?GENRES[g].nom:'Tout'}</span></a>`).join('')}</nav>
   <div class="c-choix"></div>
   ${cle?`<div class="budgets" role="group" aria-label="Budget"><span>Budget${genre==='vacances'?' par nuit':genre==='mois'||genre==='vivre'?' par mois':''}</span>${[0,...BUDGETS[cle]].map(n=>`<button type="button" data-max="${n}" aria-pressed="${!n}">${n?'Jusqu’à '+court(n):'Tous'}</button>`).join('')}</div>`
    :'<p class="doux conseil">Choisissez une durée pour filtrer par budget</p>'}
  </div>
  <p class="doux compte" role="status"></p>
  <div class="resultats"><div id="resultat"></div>
   <aside class="vue-carte" aria-label="Les biens sur la carte"><div class="c-hote"></div></aside></div>
  <button type="button" class="bouton-carte"></button></div>`;
 const bascule=()=>{$('.liste',v).classList.toggle('sur-carte',surCarte);$('.bouton-carte',v).innerHTML=surCarte?I.grille+'Voir la liste':I.lieu+'Voir la carte'};
 const rendre=()=>{
  const tous=dansType(),l=tous.filter(b=>!quartier||b.quartier===quartier);
  $('.c-choix',v).innerHTML=champQuartier(quartier);
  $$('[data-max]',v).forEach(o=>o.setAttribute('aria-pressed',+o.dataset.max===max));
  $('.compte',v).textContent=pl(l.length,'bien')+(quartier?' à '+quartier:'');
  $('#resultat',v).innerHTML=l.length?`<div class="grille">${l.map(carteGalerie).join('')}</div>`
   :`<div class="vide"><h2>Rien ${quartier?'à '+quartier:'à ce budget'} pour le moment</h2><p>Élargissez votre recherche</p><button type="button" class="btn" data-tout>Voir tous les biens</button></div>`;
 };
 const prendre=q=>{quartier=q;rendre();carteListe.maj(true)};
 v.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('bouton-carte')){surCarte=!surCarte;bascule();scrollTo(0,0);carteListe.maj(true);if(surCarte)b.scrollIntoView()}
  else if(b.dataset.max!==undefined){max=+b.dataset.max;rendre();carteListe.maj(true)}
  else if(b.dataset.tout!==undefined){max=0;prendre('')}
  else if(b.dataset.choisir!==undefined)choisirQuartier(dansType(),quartier,prendre)};
 bascule();rendre();
 carteListe=monterCarte($('.c-hote',v),{biens:dansType,choisi:()=>quartier,surChoix:q=>prendre(q===quartier?'':q),fiches:()=>surCarte});
}

/* ---------- fiche ---------- */
const ATOUTS={cour:[I.cour,'Une cour'],auto:[I.auto,'Une place de parking'],eau:[I.eau,'Eau courante'],cle:[I.cle,'Clés à la signature']};
function conditions(b){
 if(b.genre==='vacances')return ['Ce qui est compris',['Eau, électricité et wifi','Linge et ménage au départ','Un quart du prix pour réserver']];
 if(b.genre==='mois')return ['Ce qui est compris',['Meubles et cuisine équipée','Eau et wifi, électricité selon le compteur','Un mois de caution']];
 if(b.genre==='vivre')return ['Ce qu’il faut prévoir',['Un mois d’avance','Deux mois de caution','Une pièce d’identité']];
 return ['Avant d’acheter',['Les papiers vous sont montrés à la visite','La vente se signe chez un notaire','Les frais de notaire s’ajoutent au prix']];
}
const lignes=l=>`<ul class="lignes">${l.map(([i,t])=>`<li>${i}<span>${t}</span></li>`).join('')}</ul>`;
/* ce qu’on paie au départ, calculé à partir des conditions */
function paiement(b){
 const p=b.prix;
 if(b.genre==='vivre')return ['Pour entrer dans le logement',[['Un mois d’avance',f(p)],['Deux mois de caution',f(2*p)]],['À prévoir',f(3*p)]];
 if(b.genre==='mois')return ['Pour entrer dans le logement',[['Premier mois',f(p)],['Un mois de caution',f(p)]],['À prévoir',f(2*p)]];
 if(b.genre==='vacances')return ['Exemple pour trois nuits',[['À la réservation, un quart',f(Math.round(3*p/4))],['Le reste',f(3*p-Math.round(3*p/4))]],['Séjour',f(3*p)]];
 return ['Le prix en détail',[['Surface',b.surface+' m²'],['Prix au m²',f(Math.round(p/b.surface))]],['Prix affiché',f(p)]];
}
const chiffre=(i,n,t)=>`<li>${i}<b>${n}</b><span>${t}</span></li>`;
function fiche(v,b){
 const g=GENRES[b.genre],t=b.genre==='terrain',[titre,liste_]=conditions(b),[pt,pl_,total]=paiement(b),n=t?1:b.photos.length;
 const semblables=BIENS.filter(o=>o.id!==b.id&&GENRES[o.genre].route===g.route).sort((x,y)=>(y.genre===b.genre)-(x.genre===b.genre)).slice(0,3);
 const question=`Bonjour KitTOUM, j’ai une question sur ${b.nom} à ${b.quartier}`;
 v.innerHTML=`<div class="large fiche">
 <div class="galerie n${n}">
  <div class="pellicule${t?' dessin':''}" tabindex="0" aria-label="Photos">${t?plan(b):b.photos.map((p,i)=>`<button type="button" data-zoom="${i}" aria-label="Agrandir la photo ${i+1}">${photo(p,b.nom+', photo '+(i+1),!i)}</button>`).join('')}</div>
  <a class="rond retour" href="#${g.route}-${b.genre}" aria-label="Retour">${I.retour}</a>${coeur(b)}
  ${n>1?`<span class="numero" aria-hidden="true">1 sur ${n}</span><button type="button" class="toutes" data-zoom="0">${I.grille}Voir les ${n} photos</button>`:''}</div>
 <div class="corps">
 <div class="detail">
  <header><span class="genre">${ETIQ[b.genre]}</span><h1>${b.nom}</h1><p class="doux">${b.quartier}, Dakar</p></header>
  <ul class="chiffres">${t
   ?chiffre(I.surface,b.surface+' m²','Surface')+chiffre(I.terrain,b.cotes.join(' × ')+' m','Dimensions')+chiffre(I.ok,b.papier,'Papier')
   :chiffre(I.lit,b.ch,b.ch>1?'Chambres':'Chambre')+chiffre(I.bain,b.sdb,b.sdb>1?'Salles de bain':'Salle de bain')+chiffre(I.surface,b.surface+' m²','Surface')}</ul>
  <section><h2>${t?'Le terrain':'Le logement'}</h2><p>${b.texte}</p>${t?'<p class="doux">Plan indicatif. Les photos viendront après le passage de l’agence</p>':`<p class="doux">Photos d’illustration, en attendant celles de ce bien</p><ul class="atouts">${b.atouts.map(a=>`<li>${ATOUTS[a][0]}${ATOUTS[a][1]}</li>`).join('')}</ul>`}</section>
  ${t?`<section><h2>Le papier de ce terrain</h2><div class="papier"><h3>${b.papier}</h3><p>${PAPIERS[b.papier]}</p></div><p class="doux">Faites vérifier le papier par un notaire avant de payer</p></section>`:''}
  <section><h2>${pt}</h2><dl class="compte-rendu">${pl_.map(([a,m])=>`<div><dt>${a}</dt><dd>${m}</dd></div>`).join('')}<div class="somme"><dt>${total[0]}</dt><dd>${total[1]}</dd></div></dl></section>
  <section><h2>${titre}</h2>${lignes(liste_.map(x=>[I.ok,x]))}</section>
  <section><h2>Le quartier</h2>${planQuartier(b.quartier)}<p class="doux">Le repère montre le quartier, pas l’adresse</p>${liensRue(b)}${VUES[b.quartier]?`<figure class="vue-quartier">${photo(VUES[b.quartier][0],VUES[b.quartier][1])}<figcaption>${VUES[b.quartier][1]}</figcaption></figure>`:''}</section>
 </div>
 <aside class="cote">
  <div class="action"><p>${prix(b)}</p><div class="boutons">${t?'':'<button type="button" class="btn" data-visite>Visite 3D</button>'}<button type="button" class="btn${t?'':' clair'}" id="demander">${geste(b)}</button></div></div>
  <div class="question"><h3>Une question sur ce bien</h3><div><a target="_blank" rel="noopener" href="${wa(question)}">${I.bulle}WhatsApp</a><a href="tel:+221338000000">${I.tel}Appeler</a></div></div>
 </aside></div>
 <section class="semblables"><h2>Vous aimerez aussi</h2><div class="rang">${semblables.map(carte).join('')}</div></section>
 </div>`;
 const p=$('.pellicule',v);
 if(n>1)p.onscroll=()=>$('.numero',v).textContent=(Math.round(p.scrollLeft/p.clientWidth)+1)+' sur '+n;
 v.onclick=e=>{
  if(e.target.closest('#demander'))demander(b);
  const z=e.target.closest('[data-zoom]');if(z)visionneuse(b,+z.dataset.zoom)};
}
const vision=$('#vision');
function visionneuse(b,i){
 vision.innerHTML=`<button type="button" class="fermer" aria-label="Fermer">${I.croix}</button><div class="bande">${b.photos.map((p,k)=>`<figure>${photo(p,b.nom+', photo '+(k+1))}<figcaption>${k+1} sur ${b.photos.length}</figcaption></figure>`).join('')}</div>`;
 vision.onclick=e=>{if(e.target.closest('.fermer'))vision.close()};
 vision.showModal();
 const s=$('.bande',vision);s.scrollLeft=i*s.clientWidth;
}

/* ---------- demande de visite ou réservation ---------- */
const feuille=$('#feuille');
const iso=d=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const jour=s=>new Date(s+'T12:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
function demander(b){
 const vac=b.genre==='vacances',titre=geste(b);
 const demain=new Date(Date.now()+864e5);
 const jours=[...Array(9)].map((_,i)=>iso(new Date(demain.getTime()+i*864e5))).filter(j=>new Date(j+'T12:00').getDay()).slice(0,6); // fermé le dimanche
 let choix={jour:'',moment:''};
 const tete=t=>`<div class="entete"><h2 id="feuille-titre">${t}</h2><button type="button" class="fermer" aria-label="Fermer">${I.croix}</button></div>`;
 feuille.innerHTML=`${tete(titre)}<p class="doux">${b.nom}, ${b.quartier}</p><div class="forme" style="margin-top:16px">
 ${vac?`<div class="deux">${[['arrivee','Arrivée',I.entrer],['depart','Départ',I.sortir]].map(([k,t,ic])=>`<button type="button" class="saisie date vide-s" data-date="${k}" aria-expanded="false">${ic}<span class="txt"><b>${t}</b><span id="v-${k}"></span></span></button>`).join('')}</div>
  <div class="calendrier" id="calendrier" hidden></div>
  <div class="champ"><span id="t-gens">Voyageurs</span><div class="saisie compteur vide-s" role="group" aria-labelledby="t-gens"><button type="button" data-gens="-1" aria-label="Une personne de moins">${I.moins}</button><output id="v-gens">Combien de personnes</output><button type="button" data-gens="1" aria-label="Une personne de plus">${I.plus}</button></div></div>
  <p class="total" id="total" role="status"><span>Total</span><b>Selon vos dates</b></p>`
 :`<fieldset><legend>Quel jour</legend><div class="puces">${jours.map(j=>`<button type="button" data-jour="${j}" aria-pressed="false">${new Date(j+'T12:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'})}</button>`).join('')}</div></fieldset>
  <fieldset><legend>Quel moment</legend><div class="puces">${['Matin','Après-midi'].map(m=>`<button type="button" data-moment="${m}" aria-pressed="false">${m}</button>`).join('')}</div></fieldset>`}
 <label class="champ">Votre prénom<span class="saisie">${I.personne}<input id="prenom" autocomplete="given-name" placeholder="Par exemple Awa"></span></label>
 <p class="erreur" role="alert" hidden></p><button type="button" class="btn plein" id="suite">Préparer mon message</button></div>`;
 const dates={arrivee:'',depart:''};let gens=0,cible='',mois;
 const nuits=()=>dates.arrivee&&dates.depart?Math.round((new Date(dates.depart)-new Date(dates.arrivee))/864e5):0;
 const dateCourte=s=>new Date(s+'T12:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
 const debut=()=>cible==='depart'&&dates.arrivee?iso(new Date(new Date(dates.arrivee+'T12:00').getTime()+864e5)):iso(new Date());
 const calendrier=()=>{
  const c=$('#calendrier',feuille);c.hidden=!cible;
  $$('[data-date]',feuille).forEach(o=>{const k=o.dataset.date;o.setAttribute('aria-expanded',k===cible);o.classList.toggle('vide-s',!dates[k]);$('#v-'+k,feuille).textContent=dates[k]?dateCourte(dates[k]):''});
  const n=nuits();$('#total',feuille).innerHTML=n>0?`<span>${pl(n,'nuit')}</span><b>${f(n*b.prix)}</b>`:'<span>Total</span><b>Selon vos dates</b>';
  if(!cible)return;
  const an=mois.getFullYear(),m=mois.getMonth(),vide=(new Date(an,m,1).getDay()+6)%7,der=new Date(an,m+1,0).getDate(),min=debut();
  c.innerHTML=`<p class="cal-aide">Quel jour allez-vous ${cible==='arrivee'?'arriver':'partir'} ?</p><div class="cal-tete"><button type="button" data-mois="-1" aria-label="Mois précédent"${iso(new Date(an,m,1))<=iso(new Date())?' disabled':''}>${I.retour}</button><b>${mois.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</b><button type="button" data-mois="1" aria-label="Mois suivant">${I.retour}</button></div>
  <div class="cal-jours">${['L','M','M','J','V','S','D'].map(x=>`<i aria-hidden="true">${x}</i>`).join('')}${'<span></span>'.repeat(vide)}${[...Array(der)].map((_,i)=>{const j=iso(new Date(an,m,i+1));return `<button type="button" data-j="${j}" aria-label="${jour(j)}"${j<min?' disabled':''} aria-pressed="${j===dates.arrivee||j===dates.depart}" class="${dates.depart&&j>dates.arrivee&&j<dates.depart?'entre':''}">${i+1}</button>`}).join('')}</div>`;
 };
 feuille.onclick=e=>{
  if(e.target===feuille||e.target.closest('.fermer'))return feuille.close();
  const x=e.target.closest('button');if(!x)return;
  $('.erreur',feuille).hidden=true;
  if(x.dataset.date){cible=cible===x.dataset.date?'':x.dataset.date;const d=new Date((dates[cible]||dates.arrivee||iso(new Date()))+'T12:00');mois=new Date(d.getFullYear(),d.getMonth(),1);calendrier();if(cible)$('#calendrier',feuille).scrollIntoView({block:'nearest'});return}
  if(x.dataset.mois){mois=new Date(mois.getFullYear(),mois.getMonth()+ +x.dataset.mois,1);calendrier();$(`[data-mois="${x.dataset.mois}"]`,feuille).focus();return}
  if(x.dataset.j){dates[cible]=x.dataset.j;if(cible==='arrivee'){if(dates.depart<=dates.arrivee)dates.depart='';cible=dates.depart?'':'depart'}else cible=dates.arrivee?'':'arrivee';calendrier();$(`[data-date="${cible||'depart'}"]`,feuille).focus({preventScroll:true});return}
  if(x.dataset.gens){gens=Math.min(8,Math.max(1,gens+ +x.dataset.gens));$('#v-gens',feuille).textContent=pl(gens,'personne');$('.compteur',feuille).classList.remove('vide-s');return}
  for(const k of ['jour','moment'])if(x.dataset[k]){choix[k]=x.dataset[k];$$(`[data-${k}]`,feuille).forEach(o=>o.setAttribute('aria-pressed',o===x))}
  if(x.dataset.jour){const sam=new Date(x.dataset.jour+'T12:00').getDay()===6,am=$('[data-moment="Après-midi"]',feuille);am.hidden=sam;if(sam&&choix.moment==='Après-midi'){choix.moment='';am.setAttribute('aria-pressed','false')}}
  if(x.id!=='suite')return;
  const err=$('.erreur',feuille),manque=vac?(!nuits()?'Choisissez le jour d’arrivée et le jour de départ':!gens?'Indiquez combien de personnes':''):(!choix.jour?'Choisissez un jour':!choix.moment?'Choisissez un moment':'');
  if(manque){err.textContent=manque;err.hidden=false;return}
  const nom=$('#prenom',feuille).value.trim().replace(/[<>&]/g,'');
  const msg=`Bonjour KitTOUM${nom?', je suis '+nom:''}\n`+(vac
   ?`Je voudrais réserver ce bien, ${b.nom} à ${b.quartier}, du ${jour(dates.arrivee)} au ${jour(dates.depart)}, pour ${pl(gens,'personne')}\nTotal affiché ${f(nuits()*b.prix)}`
   :`Je voudrais voir ce bien, ${b.nom} à ${b.quartier}, ${jour(choix.jour)}, ${{Matin:'le matin','Après-midi':'l’après-midi'}[choix.moment]}\nPrix affiché ${tarif(b)}`);
  feuille.innerHTML=`${tete('Votre message est prêt')}<p class="message">${msg}</p><div class="forme" style="margin-top:16px">
   <a class="btn plein" target="_blank" rel="noopener" href="https://wa.me/${NUMERO}?text=${encodeURIComponent(msg)}">Envoyer sur WhatsApp</a>
   <p class="doux">${vac?'La réservation est faite quand l’agence vous la confirme':'La visite est fixée quand l’agence vous la confirme'}</p></div>`;
  $('a.btn',feuille).focus();
 };
 feuille.showModal();
}

/* ---------- favoris ---------- */
function mesFavoris(v){
 const l=BIENS.filter(b=>favoris.includes(b.id));
 const idees=['blanche','couchant','clair'].map(i=>BIENS.find(b=>b.id===i));
 v.innerHTML=`<div class="large page"><h1>Vos favoris</h1>${l.length
 ?`<p class="doux compte">${pl(l.length,'bien')} gardé${l.length>1?'s':''} sur cet appareil</p><div class="grille">${l.map(carte).join('')}</div>
   <div class="envoi"><div><h2>Visiter plusieurs biens</h2><p>Envoyez votre liste à l’agence en un seul message</p></div><a class="btn" target="_blank" rel="noopener" href="${wa('Bonjour KitTOUM, ces biens m’intéressent\n'+l.map(b=>`${b.nom} à ${b.quartier}, ${tarif(b)}`).join('\n'))}">${I.bulle}Envoyer ma liste</a></div>`
 :`<div class="accueil-vide"><span>${I.coeur}</span><h2>Gardez les biens qui vous plaisent</h2><p>Touchez le cœur sur une photo, le bien vous attend ici</p><div><a class="btn" href="#louer">Voir les locations</a><a class="btn clair" href="#acheter">Voir les ventes</a></div></div>
   <h2 class="suite">Pour commencer</h2><div class="rang">${idees.map(carte).join('')}</div>`}</div>`;
}

/* ---------- contact ---------- */
function ouverture(){ // Dakar est à l’heure UTC
 const d=new Date(),j=d.getUTCDay(),h=d.getUTCHours();
 const ouvert=j>0&&h>=9&&h<(j===6?13:18);
 return [ouvert,ouvert?`Ouvert jusqu’à ${j===6?13:18} h`:'Fermé pour le moment'];
}
function contact(v){
 const [ouvert,etat]=ouverture();
 v.innerHTML=`<section class="bandeau">${photo('dk-plage','La plage de Ngor')}<div class="large"><h1>Contactez KitTOUM</h1><p class="etat${ouvert?' oui':''}">${etat}</p></div></section>
 <div class="large contact">
  <div class="voies">
   <a target="_blank" rel="noopener" href="${wa('Bonjour KitTOUM, je cherche un bien')}">${I.bulle}<b>WhatsApp</b><span>Écrire un message</span></a>
   <a href="tel:+221338000000">${I.tel}<b>Appeler</b><span>33 800 00 00</span></a>
   <a href="mailto:contact@kittoum.sn">${I.mail}<b>E-mail</b><span>contact@kittoum.sn</span></a>
  </div>
  <form class="demande" onsubmit="return false"><h2>Dites-nous ce que vous cherchez</h2>
   <label class="champ">Je cherche<span class="saisie liste-s">${I.loupe}<select id="d-quoi"><option value="un bien">Louer ou acheter</option><option value="à louer pour quelques jours">Louer quelques jours</option><option value="à louer pour quelques mois">Louer quelques mois</option><option value="à louer à l’année">Louer à l’année</option><option value="à acheter une maison">Acheter une maison</option><option value="à acheter un terrain">Acheter un terrain</option></select></span></label>
   <label class="champ">Quartier<span class="saisie liste-s">${I.lieu}<select id="d-ou"><option value="Peu importe">Choisir un quartier</option><option>Peu importe</option>${QUARTIERS().map(q=>`<option>${q}</option>`).join('')}</select></span></label>
   <label class="champ">Votre budget en francs CFA<span class="saisie">${I.etiquette}<input id="d-budget" inputmode="numeric" placeholder="Par exemple 300 000"><b>F</b></span></label>
   <p class="message" id="apercu"></p>
   <a class="btn" id="envoyer" target="_blank" rel="noopener">Envoyer sur WhatsApp</a>
  </form>
  <div class="agence"><h2>Passez nous voir</h2>${planQuartier('Mermoz','12, rue des Baobabs')}
   <dl class="horaires"><div><dt>Lundi au vendredi</dt><dd>9 h à 18 h</dd></div><div><dt>Samedi</dt><dd>9 h à 13 h</dd></div><div><dt>Dimanche</dt><dd>Fermé</dd></div></dl></div>
 </div>`;
 const maj=()=>{
  const q=$('#d-ou',v).value,bu=propre($('#d-budget',v).value);
  const m=`Bonjour KitTOUM\nJe cherche ${$('#d-quoi',v).value}${q==='Peu importe'?'':' à '+q}${bu?`\nMon budget est de ${bu} F`:''}`;
  $('#apercu',v).textContent=m;$('#envoyer',v).href=wa(m);
 };
 v.oninput=v.onchange=maj;maj();
}

/* ---------- routeur ---------- */
const vue=$('#vue');
function rendre(){
 const r=location.hash.slice(1)||'accueil';
 if(feuille.open)feuille.close();
 if(vision.open)vision.close();
 vue.onclick=vue.onchange=vue.oninput=null;
 demonterCartes();
 const [a,...reste]=r.split('-'),x=reste.join('-');
 const b=a==='bien'&&BIENS.find(o=>o.id===x);
 let nav=a;
 if(b){fiche(vue,b);nav=GENRES[b.genre].route}
 else if(a==='louer'||a==='acheter')liste(vue,a,GENRES[x]&&GENRES[x].route===a?x:'');
 else if(a==='favoris')mesFavoris(vue);
 else if(a==='contact')contact(vue);
 else{accueil(vue);nav='accueil'}
 $$('[data-nav]').forEach(l=>l.dataset.nav===nav?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
 document.body.classList.toggle('sur-fiche',!!b);
 document.body.classList.toggle('sans-appel',!!b||a==='contact');
 document.body.classList.toggle('ample',nav==='accueil'||(!b&&(a==='louer'||a==='acheter')));
 scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-aimer]');if(!c)return;
 e.preventDefault();
 const id=c.dataset.aimer;
 favoris=favoris.includes(id)?favoris.filter(x=>x!==id):[...favoris,id];
 try{localStorage.setItem('kt-favoris',JSON.stringify(favoris))}catch(e){}
 $$(`[data-aimer="${id}"]`).forEach(o=>o.setAttribute('aria-pressed',favoris.includes(id)));
 if(location.hash==='#favoris')rendre();
});
document.addEventListener('click',e=>{const p=e.target.closest('[data-glisse]');if(!p)return;
 const g=$('.glisse',p.parentElement);g.scrollBy({left:p.dataset.glisse*g.clientWidth,behavior:'smooth'})});
document.addEventListener('scroll',e=>{const g=e.target;if(!g.classList||!g.classList.contains('glisse'))return;
 const i=Math.round(g.scrollLeft/g.clientWidth),m=g.parentElement;
 $$('.points i',m).forEach((o,k)=>o.classList.toggle('ici-meme',k===i));
 $('.avant',m).hidden=!i;$('.apres',m).hidden=i===g.children.length-1},true);
addEventListener('hashchange',rendre);
addEventListener('popstate',rendre);
addEventListener('DOMContentLoaded',rendre);
