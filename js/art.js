/* Schémas inspirés du schéma bilan : phagocyte (noyau en haricot), lymphocytes B/T,
   bactéries vertes à antigènes rouges, cellule infectée, anticorps en Y. */
const K='#4a3a2a',PK='#f2b6ef',PU='#a21fb0',GR='#2f9e4b',RD='#e02b2b',BL='#2f6fc4',CG='#a8f2d3',OR='#f2a01c',AB='#222';
const S=(b,v='0 0 400 240')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" role="img" aria-label="Schéma">${b}</svg>`;
const g=(x,y,k,a,b)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${b}</g>`;
const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const ang=(n,f)=>Array.from({length:n},(_,i)=>f(i*360/n)).join('');
const xy=(r,a)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)];
/* groupe animé (classes définies dans style.css, section « Animations des schémas ») */
const an=(c,b,d=0,st='')=>`<g class="${c}"${d||st?` style="${d?'animation-delay:'+d+'s;':''}${st}"`:''}>${b}</g>`;

/* forme irrégulière (pseudopodes, cellule infectée) */
const blob=(x,y,r,seed,amp,n,f,sw=3)=>{
  let d='';
  for(let i=0;i<=80;i++){
    const t=i/80*2*Math.PI,k=r*(1+amp*Math.sin(n*t+seed)+amp*.5*Math.sin((n+3)*t+2*seed));
    d+=(i?'L':'M')+(x+k*Math.cos(t)).toFixed(1)+' '+(y+k*Math.sin(t)).toFixed(1);
  }
  return `<path d="${d}Z" fill="${f}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>`;
};

/* phagocyte : noyau en haricot */
const NP='M-22 14C-28-22 20-30 24 4';
const nuc=(x,y,k)=>g(x,y,k,0,`<path d="${NP}" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="${NP}" fill="none" stroke="${PU}" stroke-width="16" stroke-linecap="round"/>`);
const ph=(x,y,k)=>g(x,y,k,0,`<circle r="50" fill="${PK}" stroke="${K}" stroke-width="3"/>`)+nuc(x,y,k);
const phA=(x,y,r,seed)=>blob(x,y,r,seed,.1,6,PK)+nuc(x-r*.12,y-r*.1,r/58);
const pocket=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fdf1fb" stroke="${K}" stroke-width="2.5"/>`;

/* lymphocytes */
const ly=(x,y,r,l)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${PK}" stroke="${K}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*.68}" fill="${PU}" stroke="#5a1463" stroke-width="2"/><text x="${x}" y="${y+r*.04}" font-size="${r*.85}" font-weight="bold" fill="#fff" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif">${l}</text>`;
const mem=(x,y,r,l)=>ly(x,y,r,l)+`<text x="${x}" y="${y+r+15}" font-size="13" text-anchor="middle" fill="${K}" font-family="Georgia,serif">Mémoire</text>`;

/* bactéries (bâtonnets verts, antigènes rouges) */
const BD=[[-21,-5],[-21,5],[21,-5],[21,5],[-7,-10],[7,-10],[-7,10],[7,10]];
const bcBody=`<rect x="-18" y="-8" width="36" height="16" rx="8" fill="${GR}" stroke="#175c2b" stroke-width="2"/>`+BD.map(([x,y])=>dot(x,y,2.6,RD)).join('');
const bc=(x,y,a,k)=>g(x,y,k,a,bcBody);
const frag=(x,y,a)=>g(x,y,1,a,`<rect x="-8" y="-4" width="16" height="8" rx="4" fill="${GR}" stroke="#175c2b" stroke-width="1.5"/>`+dot(-9,-3,2,RD)+dot(9,3,2,RD));

/* anticorps en Y : (x,y) = pointe des bras, a = direction du pied */
const Yt=(x,y,a)=>`<path transform="translate(${x} ${y}) rotate(${a-90})" d="M-9 0L0 11M9 0L0 11M0 11V28" fill="none" stroke="${AB}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
const AT=[[-13,-11,-90],[13,-11,-90],[-13,11,90],[13,11,90],[-25,0,180],[25,0,0]];
const bcAb=(x,y,a,k)=>g(x,y,k,a,bcBody+AT.map(([u,v,w])=>Yt(u,v,w)).join(''));

/* cellule infectée : antigènes rouges sur la membrane */
const ic=(x,y,r,seed)=>blob(x,y,r,seed,.06,5,CG)
  +`<circle cx="${x+r*.04}" cy="${y}" r="${r*.32}" fill="#3b98d4" stroke="${K}" stroke-width="2"/>`
  +ang(8,a=>{const[u,v]=xy(r*.8,a+10);return dot(x+u,y+v,4.5,RD)})
  +ang(8,a=>{const[u,v]=xy(r*1.07,a+30);return dot(x+u,y+v,3.5,BL)});
const deb=(x,y,r)=>blob(x,y,r,x,.25,4,CG,1.8)+dot(x+r*.3,y,r*.22,RD);

/* flèches */
const arrow=(x,y)=>`<path d="M${x} ${y}h30m-10-10l10 10l-10 10" fill="none" stroke="#555" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const darr=(x1,y1,x2,y2,c,w=4)=>{
  const a=Math.atan2(y2-y1,x2-x1),h=12,hx=t=>(x2-h*Math.cos(a+t)).toFixed(1),hy=t=>(y2-h*Math.sin(a+t)).toFixed(1);
  return `<line class="flow" x1="${x1}" y1="${y1}" x2="${(x2-7*Math.cos(a)).toFixed(1)}" y2="${(y2-7*Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-dasharray="7 6" stroke-linecap="round"/><path d="M${x2} ${y2}L${hx(.5)} ${hy(.5)}L${hx(-.5)} ${hy(-.5)}Z" fill="${c}"/>`;
};

/* multiplication : 1 lymphocyte -> plusieurs + cellule mémoire */
const multi=l=>ly(55,120,32,l)+arrow(98,120)+an('seq',ly(190,62,30,l),.2)+an('seq',ly(255,72,30,l),.4)+an('seq',ly(215,136,30,l),.6)+an('seq',darr(252,138,298,158,AB,3.5)+mem(335,168,32,l),.9);

const YF=[[105,178,20],[135,160,-50],[150,205,70],[185,170,15],[215,200,-70],[245,165,40],[262,208,100],[292,176,-25],[70,160,200],[330,168,-10],[322,205,160]];

const ART={
 /* réaction inflammatoire */
 adh:S(an('breathe',ph(135,120,1.25))+bc(205,98,-50,1.15)+bc(214,126,10,1.15)+bc(204,156,50,1.15)),
 ing:S(an('breathe',phA(140,120,75,1))+pocket(190,120,28,40)+bc(190,100,0,.8)+bc(190,140,0,.8)+an('toward',bc(275,120,0,1.1))),
 dig:S(blob(200,120,100,2,.06,6,PK)+nuc(138,72,.7)
   +`<circle cx="218" cy="132" r="38" fill="#fff" fill-opacity=".7" stroke="${K}" stroke-width="2" stroke-dasharray="5 4"/>`
   +an('spin',ang(6,a=>{const[u,v]=xy(52,a+15);return `<circle cx="${218+u}" cy="${132+v}" r="8" fill="#e08a2b" stroke="${K}" stroke-width="1.5"/>`}),0,'transform-origin:218px 132px')
   +frag(205,120,30)+frag(232,128,-40)+frag(212,146,70)+frag(228,110,10)),
 exp:S(ph(115,120,1.4)+arrow(200,120)+an('drift',frag(268,92,25)+frag(300,128,-35)+frag(272,152,60)+dot(312,98,4,RD)+dot(250,138,4,RD)+dot(330,150,4,RD))),
 /* lymphocyte T */
 lt1:S(an('near',ly(112,120,52,'T'))+ic(252,120,82,0)),
 lt2:S(multi('T')),
 lt3:S(ly(80,120,46,'T')+ic(282,120,82,1.2)+darr(132,120,252,120,'#e0359a',4.5)
   +`<path d="M258 52l14 20l-12 14l16 22" class="flow2" fill="none" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 4"/>`),
 lt4:S(an('breathe',phA(135,120,72,3))+pocket(198,122,30,40)+deb(196,104,9)+deb(206,126,9)+deb(192,142,8)+an('toward',deb(272,122,20)+deb(318,92,9)+deb(322,152,8))),
 /* lymphocyte B */
 lb1:S(an('near',ly(160,120,58,'B')+Yt(240,98,180)+Yt(240,120,180)+Yt(240,142,180))+bc(258,120,90,1.3)),
 lb2:S(multi('B')),
 lb3:S(ly(200,62,48,'B')
   +darr(172,114,148,146,OR)+darr(190,116,183,150,OR)+darr(212,116,220,150,OR)+darr(230,114,255,146,OR)
   +YF.map(([x,y,a],j)=>an('seq',Yt(x,y,a),+(.3+j*.12).toFixed(2))).join('')),
 lb4:S(an('bob',bcAb(100,100,20,1.1))+an('bob',bcAb(290,100,-30,1.1),.7)+an('bob',bcAb(195,180,75,1.1),1.4)),
 lb5:S(an('breathe',phA(125,120,75,4))+pocket(192,120,30,44)+bcAb(192,120,90,.75)+an('toward',bcAb(305,120,0,1)))
};

const V='0 0 120 120';
const MINI={
 P:S(ph(60,60,1),V),
 LT:S(ly(60,60,50,'T'),V),
 LB:S(ly(60,60,50,'B'),V)
};

/* ---------- Médailles de niveau ---------- */
const RIM=['#b9a77c','#cd7f32','#b4bcc4','#f0c030','#4fc3d9','#c04fe0'];
const star4=(x,y)=>`<path d="M${x} ${y-7}L${x+2.5} ${y-2.5}L${x+7} ${y}L${x+2.5} ${y+2.5}L${x} ${y+7}L${x-2.5} ${y+2.5}L${x-7} ${y}L${x-2.5} ${y-2.5}Z" fill="#ffd54a" stroke="${K}" stroke-width="1.5"/>`;
const badge=n=>S(
  (n>=4?ang(12,a=>{const[u,v]=xy(44,a),[p,q]=xy(51,a);return `<path d="M${60+u} ${52+v}L${60+p} ${52+q}" stroke="${RIM[n-1]}" stroke-width="4" stroke-linecap="round"/>`}):'')
  +`<path d="M40 84L27 114L47 107L57 116L63 88Z" fill="#d9534f" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`
  +`<path d="M80 84L93 114L73 107L63 116L57 88Z" fill="#c0392b" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`
  +`<circle cx="60" cy="52" r="38" fill="${RIM[n-1]}" stroke="${K}" stroke-width="4"/>`
  +`<circle cx="60" cy="52" r="29" fill="#fff3d0" stroke="${K}" stroke-width="2.5"/>`
  +`<text x="60" y="54" font-size="38" font-weight="bold" fill="${K}" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif">${n}</text>`
  +(n===6?[[14,16],[106,18],[10,70],[110,66]].map(([x,y])=>star4(x,y)).join(''):''),V
).replace('aria-label="Schéma"',`aria-label="Niveau ${n}"`);

/* ---------- Sprites des feux d'artifice (phagocytes, lymphocytes T, anticorps) ---------- */
const sp=s=>s.replace('<svg ','<svg width="120" height="120" ');
const AY=c=>`<path d="M28 14L60 56M92 14L60 56M60 56V108" fill="none" stroke="#2a1a40" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 14L60 56M92 14L60 56M60 56V108" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
const FW={
 P:[sp(MINI.P)],
 LT:[sp(MINI.LT)],
 A:['#ffd54a','#7fe3ff','#ff93dc','#b9f56a'].map(c=>sp(S(AY(c),V)))
};
