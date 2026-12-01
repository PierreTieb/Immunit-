const root=document.getElementById('app'),
  homeBtn=document.getElementById('home'),backBtn=document.getElementById('back'),hud=document.getElementById('hud'),prog=document.getElementById('prog');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c='',h='',f)=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;if(f)e.onclick=()=>f(e);return e};
const mix=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[r[i],r[j]]=[r[j],r[i]]}return r};
const tone=i=>['g','y','o'][i%3];
const row=(...n)=>{const r=el('div','row');r.append(...n);return r};
const ix=c=>CAS.indexOf(c);
const replay=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};   // relance une animation CSS
const glide=(e,block='start')=>e.scrollIntoView({behavior:reduce?'auto':'smooth',block});

/* ---------- Écrans, minuteur et verrou ---------- */
let timer=0,lock=false;                                 // lock : pendant l'affichage du ✓, aucun autre clic n'est pris en compte
const later=(f,ms)=>{clearTimeout(timer);timer=setTimeout(f,ms)};
const LAYERS='.overlay,.lvl,.zoom';
function show(...n){
  clearTimeout(timer);lock=false;
  document.querySelectorAll(LAYERS).forEach(o=>o.remove());
  root.replaceChildren(...n);window.scrollTo(0,0);replay(root,'enter');
}

/* fenêtre par-dessus l'écran ; les clics trop rapides (double-clic) sont ignorés */
function layer(cls,content,close,delay=450){
  const o=el('div',cls),t0=Date.now();
  if(typeof content==='string')o.innerHTML=content;else o.append(...content);
  o.tabIndex=-1;o.setAttribute('role','dialog');
  o.onclick=ev=>{if(Date.now()-t0<delay)return;close(o,ev)};
  document.body.append(o);o.focus({preventScroll:true});
  return o;
}
const note=(t,f)=>layer('overlay','<div class="card">'+t+'</div><small>Touche l’écran pour continuer</small>',o=>{o.remove();if(f)f()});
function confirmer(msg,oui){
  const non=el('button','btn g','Non',()=>o.remove());
  const o=layer('overlay',[el('div','card',msg),row(el('button','btn o','Oui',()=>{o.remove();oui()}),non)],(o,ev)=>{if(ev.target===o)o.remove()});
  non.focus({preventScroll:true});
}
/* clavier : Échap, Entrée ou Espace ferment la fenêtre du dessus */
document.addEventListener('keydown',ev=>{
  const o=[...document.querySelectorAll(LAYERS)].pop();
  if(!o||!['Escape','Enter',' '].includes(ev.key))return;
  if(ev.key!=='Escape'&&o.contains(ev.target)&&ev.target.closest('button'))return;   // bouton de la fenêtre : comportement normal
  ev.preventDefault();o.click();
});

/* ---------- Sauvegarde (étoiles et meilleurs scores par cas) ---------- */
const KEY='immunite-svt-v1';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};
const reset=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
const starsTxt=n=>'★'.repeat(n)+'☆'.repeat(3-n);

/* ---------- Niveaux : calculés sur le total des meilleurs scores des cas ---------- */
const qn=c=>(c.lymph?1:2)+c.steps.length;                       // nombre de questions d'un cas
const perfect=n=>Array.from({length:n},(_,i)=>10+5*Math.min(i,3)).reduce((a,b)=>a+b,0);
const MAX=CAS.reduce((s,c)=>s+perfect(qn(c)),0);                // score parfait sur tous les cas
const seuil=i=>Math.round(NIVEAUX[i].f*MAX/5)*5;
const totalPts=d=>CAS.reduce((s,_,i)=>s+((d[i]||{}).pts||0),0);
const niveau=t=>{let l=0;NIVEAUX.forEach((_,i)=>{if(t>=seuil(i))l=i});return l};
function info(){
  const d=load(),t=totalPts(d),i=niveau(t),last=i>=NIVEAUX.length-1,a=seuil(i),b=last?a:seuil(i+1);
  return{d,t,i,n:i+1,nom:NIVEAUX[i].nom,b,last,pct:last?100:Math.round((t-a)/(b-a)*100)};
}

/* ---------- Partie en cours : points, série, erreurs, progression ---------- */
let run=null;
const hudUpdate=()=>{
  hud.textContent=run?'⭐ '+run.pts+' pts'+(run.streak>1?'  🔥 ×'+run.streak:''):'';
  prog.hidden=!run;if(run)prog.firstElementChild.style.width=run.got.size/run.n*100+'%';
};
const newRun=c=>{run={pts:0,err:0,streak:0,slip:false,got:new Set(),n:qn(c),order:mix(c.steps.map(x=>x.ok)),over:false};hudUpdate()};
/* chaque question ne rapporte des points qu'une fois (même si on revient en arrière) */
const win=k=>{if(!run||run.got.has(k))return 0;run.got.add(k);let p;
  if(run.slip){run.streak=0;p=5}else{run.streak++;p=10+5*Math.min(run.streak-1,3)}
  run.pts+=p;run.slip=false;hudUpdate();replay(hud,'bump');return p};
const slip=()=>{if(!run)return;run.err++;run.slip=true;run.streak=0;hudUpdate()};
const enCours=()=>run&&!run.over&&(run.got.size||run.err);
const quitter=f=>()=>enCours()?confirmer('Quitter ce cas ? Ta progression sera perdue.',f):f();

/* « +10 » qui s'envole du bouton */
const plus=(e,p)=>{if(!p||reduce)return;
  const r=e.getBoundingClientRect(),f=el('span','plus','+'+p);
  f.style.left=r.left+r.width/2+'px';f.style.top=r.top+'px';
  document.body.append(f);setTimeout(()=>f.remove(),1000)};

const off=e=>{e.classList.add('off');e.disabled=true};
const bad=e=>{if(lock||e.disabled)return false;e.classList.add('bad');off(e);replay(e,'shake');slip();return true};
const good=(e,k,f)=>{if(lock)return;plus(e,win(k));e.classList.add('ok');lock=true;
  later(()=>{lock=false;e.classList.remove('ok');f()},650)};

/* ---------- Boutons de l'en-tête ---------- */
let backFn=null;
const nav=b=>{backFn=b;backBtn.hidden=!b;homeBtn.hidden=!b};   // pas de bouton Accueil… sur l'accueil
backBtn.onclick=()=>{if(!lock&&backFn)backFn()};
homeBtn.onclick=()=>{if(!lock)quitter(start)()};

/* ---------- Accueil ---------- */
function start(){
  run=null;hudUpdate();nav(null);
  const f=info();
  const card=el('div','card','<div class="lc"><div class="lc-badge">'+badge(f.n)+'</div><div><b>Niveau '+f.n+'</b><br>'+f.nom
    +'<div class="bar"><i style="width:'+f.pct+'%"></i></div><small>'
    +(f.last?'Niveau maximum atteint !':f.t+' / '+f.b+' pts pour le niveau '+(f.n+1))+'</small></div></div>');
  show(el('h1','titre','L’immunité'),card,
    row(el('button','btn g','Rappel<small>le schéma bilan</small>',rappel),
        el('button','btn o','Teste<small>3 cas d’entraînement</small>',menu)),
    el('button','lien','↺ Recommencer à zéro',()=>
      confirmer('Effacer ton niveau et tous tes scores pour recommencer à 0 ?',()=>{reset();start()})));
}

/* ---------- Rappel : schéma bilan ---------- */
function zoom(){
  const img=el('img');img.src='schema-bilan.jpg';img.alt='Schéma bilan de la réaction immunitaire, agrandi';
  layer('zoom',[img,el('button','btn y','✕ Fermer')],o=>o.remove());       // un clic n'importe où (ou Échap) ferme
}
function rappel(){
  nav(start);
  const sc=el('div','card schema','<img src="schema-bilan.jpg" alt="Schéma bilan de la réaction immunitaire : réponse immédiate non spécifique avec le phagocyte, réponse lente et spécifique avec les lymphocytes B et T"><small>Touche le schéma pour l’agrandir</small>',zoom);
  sc.tabIndex=0;sc.setAttribute('role','button');
  sc.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();zoom()}};
  show(el('h2','','Rappel : la réaction immunitaire'),sc);
}

/* ---------- Teste : les 3 cas ---------- */
function menu(){
  run=null;hudUpdate();nav(start);
  const f=info();
  show(
    el('h1','','Choisis un cas'),
    el('p','rank','Niveau '+f.n+' · '+f.nom+' · '+f.t+' pts'),
    row(...CAS.map((c,i)=>{const r=f.d[i]||{};
      return el('button','btn '+tone(i),'Cas n°'+(i+1)+'<small>'+starsTxt(r.stars||0)+(r.pts?' · '+r.pts+' pts':'')+'</small>',()=>story(c))})),
    row(el('button','btn y','❓ Comment gagner des points ?',aide))
  );
}

function aide(){
  nav(menu);
  const lv=NIVEAUX.map((n,i)=>'<li><span class="mb">'+badge(i+1)+'</span><span><b>Niveau '+(i+1)+'</b> · '+n.nom+'<br><small>à partir de '+seuil(i)+' pts</small></span></li>').join('');
  show(el('h2','','Comment ça marche ?'),el('div','help',
    '<div class="card"><h3>🎯 Gagner des points</h3><ul>'
    +'<li>Bonne réponse du premier coup : <b>10 points</b>.</li>'
    +'<li>Série 🔥 : plusieurs bonnes réponses d’affilée sans erreur donnent un bonus (+5, +10, puis +15 points par réponse).</li>'
    +'<li>Après une erreur, la bonne réponse ne vaut que <b>5 points</b> et la série repart de zéro.</li></ul></div>'
    +'<div class="card"><h3>⭐ Les étoiles</h3><ul>'
    +'<li>★★★ : aucune erreur dans le cas.</li><li>★★☆ : 1 ou 2 erreurs.</li><li>★☆☆ : plus de 2 erreurs.</li></ul></div>'
    +'<div class="card"><h3>🏅 Changer de niveau</h3>'
    +'<p>Ton niveau dépend du total de tes <b>meilleurs scores</b> sur les 3 cas (maximum : '+MAX+' pts). Rejoue un cas pour battre ton record et faire monter ton total !</p><ul class="lvls">'+lv+'</ul></div>'
    +'<div class="card"><h3>🎆 Feux d’artifice</h3>'
    +'<p>À chaque nouveau niveau, un feu d’artifice éclate : des phagocytes avec le cas n°1, des lymphocytes T avec le cas n°2 et des anticorps avec le cas n°3. Plus le niveau est haut, plus il est spectaculaire !</p></div>'));
}

/* ---------- Feux d'artifice de niveau ---------- */
function levelUp(n,k){
  const th=['P','LT','A'][k%3];
  let raf=0;
  const o=layer('lvl','<canvas></canvas><div class="lvl-in"><small>Nouveau niveau !</small><div class="lvl-badge">'+badge(n)+'</div><h2>Niveau '+n+'</h2><p>'+NIVEAUX[n-1].nom+'</p><small>Touche l’écran pour continuer</small></div>',
    o=>{cancelAnimationFrame(raf);o.remove()},900);
  if(reduce)return;
  const cv=o.querySelector('canvas'),ctx=cv.getContext('2d'),U=devicePixelRatio||1;
  const W=cv.width=Math.round(innerWidth*U),H=cv.height=Math.round(innerHeight*U);
  const imgs=FW[th].map(s=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);return i});
  const lv=Math.min(Math.max(n-2,0),4);                 // 0 (niveau 2) … 4 (niveau 6)
  const nR=[4,6,8,11,15][lv],per=[22,28,34,40,48][lv],px=(34+lv*5)*U,gap=lv>=3?280:380;
  let R=[],P=[],sent=0,next=0,last=performance.now(),fin=false;
  const burst=(x,y)=>{for(let i=0;i<per;i++){
    const a=i/per*6.283+Math.random()*.3,s=(2.5+Math.random()*3.5)*U*(1+lv*.12);
    P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:Math.random()*6.28,vr:(Math.random()-.5)*.15,t:0,m:80+Math.random()*50,s:px*(.7+Math.random()*.6),i:imgs[(Math.random()*imgs.length)|0]})}};
  const tick=now=>{
    if(!o.isConnected)return;
    const dt=Math.min(3,(now-last)/16.7);last=now;
    ctx.clearRect(0,0,W,H);
    if(sent<nR&&now>=next){R.push({x:W*(.15+Math.random()*.7),y:H,ty:H*(.12+Math.random()*.38),vy:-H*.014});sent++;next=now+gap}
    R=R.filter(r=>{r.y+=r.vy*dt;ctx.fillStyle='#fff6dc';ctx.beginPath();ctx.arc(r.x,r.y,3*U,0,7);ctx.fill();
      if(r.y<=r.ty){burst(r.x,r.y);return false}return true});
    if(lv>=3&&!fin&&sent===nR&&!R.length){fin=true;for(let j=0;j<4;j++)burst(W*(.2+j*.2),H*(.25+Math.random()*.2))}
    P=P.filter(p=>{p.t+=dt;if(p.t>p.m)return false;
      const dr=Math.pow(.985,dt);p.vx*=dr;p.vy=p.vy*dr+.035*U*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
      if(p.i.complete&&p.i.naturalWidth){ctx.globalAlpha=p.t>p.m*.7?1-(p.t-p.m*.7)/(p.m*.3):1;
        ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.drawImage(p.i,-p.s/2,-p.s/2,p.s,p.s);ctx.restore()}
      return true});
    ctx.globalAlpha=1;
    if(sent<nR||R.length||P.length||(lv>=3&&!fin))raf=requestAnimationFrame(tick);
  };
  raf=requestAnimationFrame(tick);
}

/* ---------- Un cas ---------- */
function story(c){
  nav(menu);newRun(c);
  show(el('div','card',c.intro),row(el('button','btn g','Suite',()=>ask(c))));
}

function ask(c){
  nav(quitter(()=>story(c)));
  const sub=row();
  const a=el('button','btn g','Réaction inflammatoire<small>rapide et non-spécifique</small>',e=>c.lymph?bad(e):good(e,'reac',()=>cells(c)));
  const b=el('button','btn o','Réaction immunitaire à médiation humorale<small>lente et spécifique</small>',e=>{
    if(lock||sub.children.length)return;
    e.classList.add('sel');
    sub.replaceChildren(...['B','T'].map(l=>el('button','btn y','Lymphocyte '+l,e=>l===c.lymph?good(e,'reac',()=>step(c,0,true)):bad(e))));
    replay(sub,'appear');
  });
  show(el('h2','','Quelle réaction du système immunitaire est la plus adaptée pour ce cas ?'),row(a,b),sub);
}

function cells(c){
  nav(()=>ask(c));
  show(el('h2','','Quelle cellule est impliquée dans cette réaction ?'),
    row(...[['LB','LB',MINI.LB],['LT','LT',MINI.LT],['P','Phagocyte',MINI.P]].map(([k,n,s])=>
      el('button','fig',s+'<span>'+n+'</span>',e=>k==='P'?good(e,'cell',()=>step(c,0,true)):bad(e)))));
}

/* étape i : ajoutée sous les étapes déjà réussies (pas de reconstruction de la page) */
function step(c,i,first){
  nav(quitter(menu));
  const s=c.steps[i],L=run.order,h=Math.ceil(L.length/2);
  const cur=el('section','cur');
  const mk=l=>el('button','btn '+tone(L.indexOf(l)),l,e=>{
    if(l===s.ok)return good(e,'s'+i,()=>done(c,i,cur));
    if(!bad(e))return;
    lock=true;later(()=>{lock=false;note(s.ko.replace('{v}',VERBES[l]||''))},450);
  });
  cur.append(el('p','tag','Étape '+(i+1)+' sur '+c.steps.length),row(...L.slice(0,h).map(mk)),el('div','art',ART[s.art]),row(...L.slice(h).map(mk)));
  if(i===0){
    show(cur);
    if(first)layer('overlay','<p>Consigne : choisis le nom qui correspond à l’étape de la réaction qui s’affiche.</p><small>Touche l’écran pour continuer</small>',o=>o.remove());
  }else{
    cur.classList.add('appear');
    root.append(el('div','down appear','↓'),cur);
    glide(cur);
  }
}

/* étape réussie : la question se transforme sur place en carte bilan */
function done(c,i,cur){
  const s=c.steps[i],last=i+1===c.steps.length;
  const d=el('section','done appear','<span class="num">'+(i+1)+'</span><h3>'+s.ok+'</h3><div class="art">'+ART[s.art]+'</div><p>'+s.good+'</p>');
  const nx=el('button','btn g',last?'Voir mon résultat':'Étape suivante',()=>{if(lock)return;r.remove();last?finish(c):step(c,i+1)});
  const r=row(nx);
  cur.replaceWith(d,r);
  glide(d);
  nx.focus({preventScroll:true});
}

function finish(c){
  if(!run)return;
  const k=ix(c),d=load(),p=d[k]||{},st=run.err===0?3:run.err<=2?2:1,rec=!!p.pts&&run.pts>p.pts;
  const l0=niveau(totalPts(d));
  d[k]={stars:Math.max(st,p.stars||0),pts:Math.max(run.pts,p.pts||0)};save(d);
  const t=totalPts(d),l1=niveau(t);
  run.over=true;nav(menu);
  const stars=[1,2,3].map(n=>'<span class="star'+(n<=st?' on':'')+'" style="animation-delay:'+(n*.25)+'s">'+(n<=st?'★':'☆')+'</span>').join('');
  const msg=st===3?'Sans faute, bravo !':st===2?'Très bien joué !':'Patient guéri ! Rejoue pour décrocher plus d’étoiles.';
  const w=el('div','card win appear','<h2>Cas terminé !</h2><div class="stars">'+stars+'</div><p>'+msg+'</p><p><b>'+run.pts+' pts</b> · '+run.err+' erreur'+(run.err>1?'s':'')+(rec?' · 🎉 nouveau record !':'')
    +'</p><p class="hint">Niveau '+(l1+1)+' · '+NIVEAUX[l1].nom+' · '+t+' pts au total</p><p class="hint">Fais défiler vers le haut pour revoir toutes les étapes.</p>');
  root.append(el('div','down appear','↓'),w,row(el('button','btn g','Retour au menu',menu),el('button','btn y','Rejouer ce cas',()=>story(c))));
  glide(w,'center');
  if(l1>l0)later(()=>levelUp(l1+1,k),reduce?300:1500);   // après l'animation des étoiles
}

start();
