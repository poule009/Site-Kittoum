/* visite 360, simulation avec des pièces d'exemple */
(()=>{
const PIECES=[['salon','Salon',.75],['cuisine','Coin cuisine',2.5],['chambre','Chambre',1.4]];
const d=document.getElementById('tour');
let gl,cv,prog,tex,yaw=0,pitch=0,fov=75,images={},courante='',retour;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
function init(){
 cv=d.querySelector('canvas');gl=cv.getContext('webgl');if(!gl)return false;
 prog=gl.createProgram();
 gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}'));
 gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D t;uniform float y,x,f,r;
 void main(){vec3 d=normalize(vec3(v.x*f*r,v.y*f,-1.));
 float c=cos(x),s=sin(x);d=vec3(d.x,c*d.y-s*d.z,s*d.y+c*d.z);
 c=cos(y);s=sin(y);d=vec3(c*d.x-s*d.z,d.y,s*d.x+c*d.z);
 gl_FragColor=texture2D(t,vec2(atan(d.x,-d.z)/6.2831853+.5,.5-asin(clamp(d.y,-1.,1.))/3.1415926));}`));
 gl.linkProgram(prog);gl.useProgram(prog);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const p=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
 tex=gl.createTexture();
 const doigts=new Map();let ecart=0;
 const dist=()=>{const [a,b]=[...doigts.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);doigts.set(e.pointerId,[e.clientX,e.clientY]);if(doigts.size===2)ecart=dist();d.classList.add('touche')};
 cv.onpointermove=e=>{const a=doigts.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];doigts.set(e.pointerId,[e.clientX,e.clientY]);
  if(doigts.size===2){const n=dist();zoom((ecart-n)*.2);ecart=n;return}
  const k=fov/cv.clientHeight*Math.PI/180;tourne(-dx*k,dy*k)};
 cv.onpointerup=cv.onpointercancel=e=>doigts.delete(e.pointerId);
 cv.onwheel=e=>{e.preventDefault();zoom(e.deltaY*.05)};
 cv.onkeydown=e=>{const m={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(m){e.preventDefault();tourne(...m)}else if(e.key==='+'||e.key==='-')zoom(e.key==='+'?-6:6)};
 addEventListener('resize',()=>d.open&&dessine());
 return true;
}
function zoom(n){fov=Math.min(105,Math.max(40,fov+n));dessine()}
function tourne(a,b){yaw+=a;pitch=Math.min(1.35,Math.max(-1.35,pitch+b));d.dataset.yaw=yaw.toFixed(3);dessine()}
function dessine(){
 const q=Math.min(devicePixelRatio||1,2),w=Math.round(cv.clientWidth*q),h=Math.round(cv.clientHeight*q);
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 gl.viewport(0,0,w,h);
 /* angle de vue vertical, élargi sur les écrans en hauteur */
 const t=Math.tan(fov*Math.PI/360),r=w/h;
 const u=n=>gl.getUniformLocation(prog,n);
 gl.uniform1f(u('y'),yaw);gl.uniform1f(u('x'),pitch);gl.uniform1f(u('f'),r<1?t:t*.8);gl.uniform1f(u('r'),r);
 gl.drawArrays(gl.TRIANGLES,0,3);
}
function texture(img){
 const max=gl.getParameter(gl.MAX_TEXTURE_SIZE);let s=img;
 if(img.width>max){s=document.createElement('canvas');s.width=max;s.height=max/2;s.getContext('2d').drawImage(img,0,0,max,max/2)}
 gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s);
 [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]].forEach(([k,v])=>gl.texParameteri(gl.TEXTURE_2D,k,v));
}
function aller(id){
 courante=id;const [,nom,depart]=PIECES.find(p=>p[0]===id);
 d.querySelectorAll('[data-piece]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.piece===id));
 const etat=d.querySelector('.etat');
 const montre=img=>{if(courante!==id)return;yaw=depart;pitch=-.2;fov=cv.clientWidth<cv.clientHeight?95:75;texture(img);dessine();etat.hidden=true;d.dataset.piece=id};
 if(images[id])return montre(images[id]);
 etat.hidden=false;etat.textContent='Chargement de la pièce';
 const i=new Image();i.onload=()=>{images[id]=i;montre(i)};
 i.onerror=()=>{if(courante===id)etat.textContent='La pièce ne s’affiche pas, réessayez'};
 if(location.protocol!=='file:')i.src=`img/360-${id}.webp`;
 else{const s=document.createElement('script');s.src=`img/360-${id}.js`;s.onload=()=>i.src=PANO[id];s.onerror=i.onerror;document.head.append(s)}
}
function ouvrir(){
 if(!d.firstElementChild){
  d.innerHTML=`<canvas tabindex="0" aria-label="Vue à 360 degrés, faites glisser ou utilisez les flèches pour regarder autour de vous"></canvas>
  <div class="t-haut"><p><b>Visite 3D d’essai</b><span>Ce ne sont pas les pièces de ce logement</span></p><button type="button" class="rond fermer-tour" aria-label="Fermer la visite">✕</button></div>
  <div class="t-bas"><p class="aide">Faites glisser pour regarder autour de vous</p><p class="etat" role="status"></p>
  <div class="pieces" role="group" aria-label="Choisir la pièce">${PIECES.map(([id,n])=>`<button type="button" data-piece="${id}">${n}</button>`).join('')}</div>
  <button type="button" class="btn t-suite"></button></div>`;
  d.querySelector('.t-suite').onclick=()=>{d.close();document.getElementById('demander').click()};
  d.querySelector('.fermer-tour').onclick=()=>d.close();
  d.querySelectorAll('[data-piece]').forEach(b=>b.onclick=()=>aller(b.dataset.piece));
  if(!init()){d.querySelector('.etat').textContent='Votre téléphone ne permet pas la visite';d.showModal();return}
 }
 d.querySelector('.t-suite').textContent=document.getElementById('demander').textContent;d.classList.remove('touche');d.showModal();if(gl)aller(courante||'salon');
}
document.addEventListener('click',e=>{if(e.target.closest('[data-visite]'))ouvrir()});
addEventListener('hashchange',()=>d.open&&d.close());
})();
