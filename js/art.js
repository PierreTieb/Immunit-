const PH='#f3b968',TC='#8ec1e6',BC='#f0a3b9',IC='#cfe3a3',K='#5b4a2e';
const S=(b,v='0 0 400 240')=>`<svg viewBox="${v}" role="img" aria-label="Schéma">${b}</svg>`;
const C=(x,y,r,f,n=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${K}" stroke-width="3"/>`+(n?`<circle cx="${x+r*.15}" cy="${y+r*.1}" r="${r*.4}" fill="${K}" opacity=".3"/>`:'');
const B=(x,y,a=0,k=1)=>`<rect transform="translate(${x} ${y}) rotate(${a}) scale(${k})" x="-16" y="-7" width="32" height="14" rx="7" fill="#8a5a9c" stroke="#4b2d57" stroke-width="2"/>`;
const T=(x,y)=>`<path d="M${x-6} ${y+5}l6-11l6 11z" fill="#e0a21b" stroke="#7a5200" stroke-width="1.5"/>`;
const Y=(x,y,a=0)=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 12V0M0 0l-7-10M0 0l7-10" fill="none" stroke="#2f7d4f" stroke-width="3" stroke-linecap="round"/>`;
const D=(x,y,c='#8a5a9c')=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>`;
const ring=(x,y,r,n,f)=>Array.from({length:n},(_,k)=>{const a=k*360/n,t=a*Math.PI/180;return f(x+r*Math.cos(t),y+r*Math.sin(t),a)}).join('');
const arrow=(x,y)=>`<path d="M${x} ${y}h28m-8-7l8 7l-8 7" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
const pod=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="20" fill="${PH}" stroke="${K}" stroke-width="3"/>`;
const Yo=(x,y,a)=>Y(x,y,a+90), Yl=(x,y)=>Y(x,y,-90);
const five=f=>[[110,70],[210,60],[300,100],[160,165],[270,180]].map(([x,y])=>C(x,y,34,f)).join('');
const ART={
 adh:S(C(150,120,80,PH)+B(250,100,35)),
 ing:S(pod(240,78)+pod(240,162)+C(150,120,80,PH)+B(245,120)),
 dig:S(C(200,120,95,PH,0)+`<circle cx="200" cy="120" r="38" fill="#fff" fill-opacity=".6" stroke="${K}" stroke-width="2" stroke-dasharray="5 4"/>`+ring(200,120,52,6,(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="#d9822b"/>`)+D(188,112)+D(210,128)+D(196,134)+D(214,108)),
 exp:S(C(130,120,80,PH)+arrow(215,120)+D(270,100)+D(295,128)+D(272,152)+D(310,98)),
 lt1:S(C(120,120,82,IC)+D(95,105)+D(130,140)+D(110,160)+T(204,92)+T(210,122)+T(204,152)+C(300,120,48,TC)+Yl(254,98)+Yl(250,120)+Yl(254,142)),
 lt2:S(five(TC)),
 lt3:S(C(95,120,46,TC)+[160,190,220].map(x=>D(x,120,'#d9822b')).join('')+C(310,120,66,IC)+`<path d="M280 90l14 20l-10 14l16 24" fill="none" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 4"/>`),
 lt4:S(C(130,120,78,PH)+arrow(222,120)+D(295,95)+D(320,125)+D(298,152)+D(335,90)),
 lb1:S(C(110,120,52,BC)+Yl(165,98)+Yl(168,120)+Yl(165,142)+B(290,120,90,2.2)+T(262,95)+T(260,120)+T(262,145)),
 lb2:S(five(BC)),
 lb3:S(C(200,120,52,BC)+ring(200,120,52,8,Yo)),
 lb4:S(B(120,110,20,1.8)+B(280,150,-30,1.8)+ring(120,110,30,6,Yo)+ring(280,150,30,6,Yo)),
 lb5:S(C(120,120,78,PH)+arrow(215,120)+B(300,120,0,1.8)+ring(300,120,28,6,Yo))
};
const V='0 0 120 120';
const MINI={
 P:S(`<ellipse cx="60" cy="60" rx="52" ry="42" fill="${PH}" stroke="${K}" stroke-width="3"/><ellipse cx="66" cy="64" rx="24" ry="16" fill="${K}" opacity=".3"/>`,V),
 LT:S(C(60,60,36,TC)+ring(60,60,36,5,(x,y)=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${K}"/>`),V),
 LB:S(C(60,60,34,BC)+ring(60,60,34,8,Yo),V)
};
