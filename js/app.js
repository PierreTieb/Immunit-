const root=document.getElementById('app');
const el=(t,c='',h='',f)=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;if(f)e.onclick=()=>f(e);return e};
const show=(...n)=>root.replaceChildren(...n);
const mix=a=>[...a].sort(()=>Math.random()-.5);
const tone=i=>['g','y','o'][i%3];
const bad=e=>e.classList.add('bad');
const good=(e,f)=>{e.classList.add('ok');root.style.pointerEvents='none';
  setTimeout(()=>{e.classList.remove('ok');root.style.pointerEvents='';f()},1000)};
const row=(...n)=>{const r=el('div','row');r.append(...n);return r};

function start(){document.querySelectorAll('.overlay').forEach(o=>o.remove());show(el('button','word','L’immunité',menu))}
function menu(){show(el('h1','','Choisis un cas'),row(...CAS.map((c,i)=>el('button','btn '+tone(i),'Cas n°'+(i+1),()=>story(c)))))}
function story(c){show(el('div','card',c.intro),row(el('button','btn g','Suite',()=>ask(c))))}

function ask(c){
  const sub=row();
  const a=el('button','btn g','Réaction inflammatoire<small>rapide et non-spécifique</small>',e=>c.lymph?bad(e):good(e,()=>cells(c)));
  const b=el('button','btn o','Réaction immunitaire à médiation humorale<small>lente et spécifique</small>',()=>{
    if(sub.children.length)return;
    sub.replaceChildren(...['B','T'].map(l=>el('button','btn y','Lymphocyte '+l,e=>l===c.lymph?good(e,()=>consigne(c)):bad(e))));
  });
  show(el('h2','','Quelle réaction du système immunitaire est la plus adaptée pour ce cas ?'),row(a,b),sub);
}

function cells(c){
  show(el('h2','','Quelle cellule est impliquée dans cette réaction ?'),
    row(...[['LB','LB',MINI.LB],['LT','LT',MINI.LT],['P','Phagocyte',MINI.P]].map(([k,n,s])=>
      el('button','fig',s+'<span>'+n+'</span>',e=>k==='P'?good(e,()=>consigne(c)):bad(e)))));
}

function consigne(c){
  show(el('div','overlay','<p>Consigne : choisis le nom qui correspond à l’étape de la réaction qui s’affiche.</p><small>Touche l’écran pour continuer</small>',()=>step(c,0)));
}

function note(t,f){
  const n=el('div','overlay','<div class="card">'+t+'</div><small>Touche l’écran pour continuer</small>',()=>{n.remove();f()});
  document.body.append(n);
}

function step(c,i){
  const s=c.steps[i],L=mix(c.steps.map(x=>x.ok)),h=Math.ceil(L.length/2);
  const mk=l=>el('button','btn '+tone(L.indexOf(l)),l,e=>{
    if(l===s.ok)return good(e,()=>note(s.good,()=>i+1<c.steps.length?step(c,i+1):menu()));
    note(s.ko.replace('{v}',VERBES[l]||''),()=>e.classList.add('off'));
  });
  show(row(...L.slice(0,h).map(mk)),el('div','art',ART[s.art]),row(...L.slice(h).map(mk)));
}

document.getElementById('home').onclick=start;
start();
