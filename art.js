// Decorative drawings for the page headers. ART.home, and ART[1] to ART[7] for the seven sections.
const ART=(()=>{
 const P=(d,c='l')=>`<path d="${d}" class="${c}"/>`, C=(x,y,r,c='l')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`, at=(x,y,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
const sun=C(0,-8,24,'a')+Array.from({length:12},(_,i)=>{const t=i*Math.PI/6,f=r=>`${(r*Math.cos(t)).toFixed(1)} ${(r*Math.sin(t)-8).toFixed(1)}`;return P(`M${f(33)}L${f(i%2?41:48)}`,'t');}).join('')+P('M-90 56Q-45 24 0 44T90 38')+P('M-70 56V40M-70 40q-10 -4 -8 -16q10 2 8 16M-70 40q10 -4 8 -16q-10 2 -8 16');
 const candle=P('M-14 56V-10H14V56z','b')+P('M0 -10V-20','t')+P('M0 -58Q18 -34 0 -22Q-18 -34 0 -58z','a')+C(0,-38,34,'d')+P('M-44 56H44','t')+P('M-14 6q6 8 0 18')+P('M52 56Q50 20 74 6Q80 38 52 56M-52 56Q-50 20 -74 6Q-80 38 -52 56');
 const dove=P('M-62 20Q-30 24 -12 4Q-22 -34 -58 -44Q-14 -48 12 -8Q22 -26 40 -24Q52 -22 56 -12L70 -6L56 0Q48 34 4 38Q-24 40 -62 20z','b')+C(43,-13,2.500,'l')+P('M70 -6Q86 4 82 26')+P('M80 10q10 -6 14 2q-8 6 -14 -2M83 18q-12 -2 -14 6q10 4 14 -6','a')+P('M-10 6Q4 14 18 8')+P('M-84 56H84','t');
 const scales=P('M0 -56V48M-34 56H34','t')+P('M-60 -36H60','t')+C(0,-58,6,'a')+P('M-60 -36L-84 14M-60 -36L-36 14M60 -36L36 14M60 -36L84 14')+P('M-88 14H-32Q-38 34 -60 34Q-82 34 -88 14z','a')+P('M32 14H88Q82 34 60 34Q38 34 32 14z','b');
 const book=P('M0 -30Q-34 -50 -84 -38V38Q-34 26 0 46Q34 26 84 38V-38Q34 -50 0 -30z','b')+P('M0 -30V46','t')+P('M-70 -22Q-42 -28 -16 -16M-70 -6Q-42 -12 -16 0M-70 10Q-42 4 -16 16M16 -16Q42 -28 70 -22')+P('M42 -10V22M30 0H54','x')+P('M-6 46L0 60L6 46');
 const star=P('M0 -66L7 -34L36 -28L7 -22L0 18L-7 -22L-36 -28L-7 -34z','a')+P('M-92 56Q-50 36 -10 52Q40 66 92 44','t')+P('M-70 44V22H-40V42M-74 24L-55 8L-36 24','l')+P('M52 50V30H84V46M48 32L68 14L88 32')+P('M0 26v10M-10 22l-6 8M10 22l6 8','x');
 const church=P('M-62 56V6L-20 -18V56z','b')+P('M-20 56V-26H20V56z','b')+P('M-24 -26L0 -62L24 -26z','a')+P('M20 -10L64 14V56H20z','b')+P('M0 -62V-78M-6 -72H6','t')+P('M-9 56V34Q0 22 9 34V56z','a')+P('M-48 40V24Q-42 16 -36 24V40zM38 44V28Q44 20 50 28V44z')+C(0,-4,8)+P('M-90 56H90','t');
 const svg=(w,h,b,c='')=>`<svg viewBox="0 0 ${w} ${h}" class="art ${c}" aria-hidden="true" focusable="false">${b}</svg>`, one=b=>svg(200,150,at(100,80,b));
 const line=P('M10 226H550','t');
 return {home:svg(560,250,at(92,168,candle,.95)+at(232,150,book,.8)+at(378,168,church,.95)+at(500,140,dove,.62)+line,'big'),1:one(sun),2:one(candle),3:one(dove),4:one(scales),5:one(book),6:one(star),7:one(church)};
})();
