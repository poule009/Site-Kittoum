/* carte réelle de Dakar, choix du quartier et vue de la rue */
/* positions approchées au niveau du quartier, à remplacer par b.pos quand l’agence donnera les rues */
const POS={'Almadies':[-17.5180,14.7440],'Ngor':[-17.5124,14.7471],'Yoff':[-17.4700,14.7580],'Ouakam':[-17.4900,14.7240],'Mermoz':[-17.4745,14.7085],'Fann':[-17.4660,14.6925],'Point E':[-17.4585,14.6965],'Sacré-Cœur':[-17.4640,14.7170],'Keur Massar':[-17.3110,14.7810],'Diamniadio':[-17.1850,14.7200],'Lac Rose':[-17.2340,14.8380]};
const LOIN=['Keur Massar','Diamniadio','Lac Rose'];
const tries=qs=>[...qs].sort((a,z)=>LOIN.includes(a)-LOIN.includes(z)||a.localeCompare(z,'fr'));
Object.assign(I,{
 oeil:trait('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),
 reglages:trait('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'),
 moins:trait('<path d="M5 12h14"/>'),plus:trait('<path d="M12 5v14M5 12h14"/>'),
 agrandir:trait('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>')
});

/* boutons vers Google Maps, sans clé ni compte */
function liensRue(b){
 const [lon,lat]=b.pos||POS[b.quartier];
 return `<div class="c-rue"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lon}">${I.oeil}Voir la rue</a><a class="btn contour" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${lat},${lon}">${I.lieu}Google Maps</a></div>`;
}

/* le champ « Choisir un quartier » */
const champQuartier=q=>`<button type="button" class="c-champ" data-choisir aria-haspopup="dialog">${q?I.lieu:I.loupe}<span>${q||'Choisir un quartier'}</span><i>${I.reglages}</i></button>`;
const choixQ=document.createElement('dialog');
choixQ.id='choix-quartier';choixQ.setAttribute('aria-label','Choisir un quartier');
document.body.appendChild(choixQ);
function choisirQuartier(biens,actuel,suite){
 const nb=q=>biens.filter(b=>!q||b.quartier===q).length;
 choixQ.innerHTML=['',...tries(new Set(biens.map(b=>b.quartier)))].map(q=>`<button type="button" data-q="${q}" aria-pressed="${q===actuel}">${q?I.lieu:I.grille}${q||'Partout'}<span>${I.maison}${nb(q)}</span></button>`).join('')+`<button type="button" class="sortir">${I.croix}Fermer</button>`;
 choixQ.onclick=e=>{if(e.target===choixQ)return choixQ.close();
  const b=e.target.closest('button');if(!b)return;choixQ.close();if(!b.classList.contains('sortir'))suite(b.dataset.q)};
 choixQ.showModal();
}

/* la carte */
const ficheCarte=b=>{const v=b.genre==='maison'||b.genre==='terrain',d=(i,t)=>`<span>${i}${t}</span>`;
 return `<article class="c-fiche"><a href="#bien-${b.id}"><span class="photo${b.genre==='terrain'?' dessin':''}">${image(b)}</span><span class="c-texte"><span class="c-ligne">${d(v?I.etiquette:I.cle,v?'À vendre':'À louer')}</span><b>${b.nom}</b><b>${tarif(b)}</b><span class="c-ligne">${b.genre==='terrain'?d(I.surface,b.surface+' m²'):d(I.lit,b.ch)+d(I.bain,b.sdb)+d(I.surface,b.surface+' m²')}</span></span></a>${liensRue(b)}</article>`};

let fermerCartes=[];
function monterCarte(hote,{biens,choisi,surChoix,fiches=()=>true}){
 hote.innerHTML=`<div class="c-zone"><div class="c-cadre"><div class="c-fond"></div></div>
  <p class="c-source">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> <a href="https://openmaptiles.org" target="_blank" rel="noopener">OpenMapTiles</a> <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a></p>
  <div class="c-barre"><button type="button" data-c="moins" aria-label="Voir plus large">${I.moins}</button><button type="button" data-c="plus" aria-label="Voir de plus près">${I.plus}</button><button type="button" class="c-grand" data-c="grand">${I.agrandir}Agrandir</button><button type="button" class="c-sortir" data-c="fermer">${I.croix}Fermer</button></div>
  </div><div class="c-biens" aria-live="polite"></div>`;
 const zone=$('.c-zone',hote),liste=$('.c-biens',hote);
 let carte=null,prete=false,reperes=[],plein=false;

 const lister=()=>{const q=choisi();liste.innerHTML=fiches()&&q?biens().filter(b=>b.quartier===q).map(ficheCarte).join(''):''};
 /* les repères trop proches sont réunis en un seul, avec le total */
 const placer=()=>{
  if(!prete)return;
  reperes.forEach(m=>m.remove());reperes=[];
  const l=biens(),tas=[];
  for(const q of tries(new Set(l.map(b=>b.quartier)))){const pt=carte.project(POS[q]);const g=tas.find(g=>Math.hypot(g.pt.x-pt.x,g.pt.y-pt.y)<58);g?g.q.push(q):tas.push({pt,q:[q]})}
  for(const g of tas){
   const e=document.createElement('button');e.type='button';e.className='c-repere';
   const n=l.filter(b=>g.q.includes(b.quartier)).length;
   const centre=[0,1].map(i=>g.q.reduce((s,q)=>s+POS[q][i],0)/g.q.length);
   e.innerHTML=I.maison+n;e.setAttribute('aria-label',g.q.join(', ')+', '+pl(n,'bien'));
   e.setAttribute('aria-pressed',g.q.includes(choisi()));
   e.onclick=ev=>{ev.stopPropagation();g.q.length===1?surChoix(g.q[0]):carte.flyTo({center:centre,zoom:carte.getZoom()+1.6,duration:700})};
   reperes.push(new maplibregl.Marker({element:e}).setLngLat(centre).addTo(carte));
  }
 };
 const cadrer=(duree=800)=>{
  if(!prete)return;
  const q=choisi();
  if(q)return carte.flyTo({center:POS[q],zoom:14,duration:duree});
  let qs=[...new Set(biens().map(b=>b.quartier))];
  const proches=qs.filter(x=>!LOIN.includes(x));if(proches.length)qs=proches;
  if(!qs.length)return;
  const bo=new maplibregl.LngLatBounds();qs.forEach(x=>bo.extend(POS[x]));
  carte.fitBounds(bo,{padding:44,maxZoom:13.5,duration:duree});
 };
 const creer=()=>{
  if(carte||!hote.offsetParent)return;
  if(!window.maplibregl){$('.c-cadre',hote).innerHTML='<p class="c-panne">La carte ne se charge pas, vérifiez la connexion</p>';$('.c-barre',hote).hidden=true;return}
  carte=new maplibregl.Map({container:$('.c-fond',hote),style:'https://tiles.openfreemap.org/styles/positron',center:[-17.475,14.723],zoom:11,cooperativeGestures:true,dragRotate:false,pitchWithRotate:false,attributionControl:false,
   locale:{'CooperativeGesturesHandler.MobileHelpText':'Utilisez deux doigts','CooperativeGesturesHandler.WindowsHelpText':'Gardez Ctrl enfoncé et tournez la molette','CooperativeGesturesHandler.MacHelpText':'Gardez ⌘ enfoncé et tournez la molette'}});
  carte.touchZoomRotate.disableRotation();
  /* les couleurs du site sur la vraie carte */
  carte.on('style.load',()=>{for(const c of carte.getStyle().layers){const id=c.id,t=c.type,p=(k,x)=>carte.setPaintProperty(id,k,x),eau=/water/.test(id);
   if(t==='background')p('background-color','#EBD6AC');
   else if(t==='fill')p('fill-color',eau?'#12327A':/building/.test(id)?'#E0C78F':'#E6CE9C');
   else if(t==='line'&&eau)p('line-color','#12327A');
   else if(t==='line'&&/highway|road|tunnel|bridge/.test(id))p('line-color','#FFFFFF');
   else if(t==='symbol'){try{p('text-color',eau?'#C9D4F2':'#4A3F28');p('text-halo-color',eau?'#12327A':'#F3E6C6')}catch(e){}}
  }});
  carte.on('load',()=>{prete=true;cadrer(0);placer()});
  carte.on('moveend',placer);
 };
 const agrandir=oui=>{
  plein=oui;
  document.body.classList.toggle('c-plein',oui);hote.classList.toggle('c-ouvert',oui);
  if(oui)zone.insertBefore(liste,$('.c-barre',zone));else hote.appendChild(liste);
  if(carte){oui?carte.cooperativeGestures.disable():carte.cooperativeGestures.enable();setTimeout(()=>{carte.resize();cadrer(0)},60)}
 };
 $('.c-barre',hote).onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();
  const c=b.dataset.c;
  if(c==='grand')agrandir(true);else if(c==='fermer')agrandir(false);else if(carte)c==='plus'?carte.zoomIn():carte.zoomOut()};
 const echap=e=>{if(e.key==='Escape'&&plein)agrandir(false)};
 addEventListener('keydown',echap);
 const obs=new ResizeObserver(()=>{if(!carte)creer();else if(hote.offsetParent)carte.resize()});
 obs.observe(hote);
 fermerCartes.push(()=>{obs.disconnect();removeEventListener('keydown',echap);if(carte)carte.remove();document.body.classList.remove('c-plein')});
 creer();lister();
 return {maj(recadrer){lister();placer();if(recadrer)cadrer()}};
}
function demonterCartes(){fermerCartes.forEach(x=>x());fermerCartes=[];if(choixQ.open)choixQ.close()}
