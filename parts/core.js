/* ------------------------------------------------------------------ the 81 signs, all from the data block above */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const S=JSON.parse($('#signs').textContent), N=S.length;
const uniq=a=>[...new Set(a)], cap=s=>s[0].toUpperCase()+s.slice(1), dig=s=>[...s.lines];   // dig: the four lines, top first, 1 2 or 3
const WORLD=uniq(S.map(s=>s.world)), WORD=uniq(S.map(s=>s.rank[1]));          // heaven earth human / low middle high
const NINE=S.slice(0,9);                                                       // one round of the rim
const LV=['region','province','department','family'], LVS=['regions','provinces','departments','families'];
const THREE=[1,2,3];                                                           // a line has one, two or three pieces. there is no zero
const ORD={1:'first',2:'second',3:'third'}, GAPS={1:'no gap',2:'one gap',3:'two gaps'}, PCS={1:'one piece',2:'two pieces',3:'three pieces'};
const LEVEL=[0,1,2,3].map(k=>{const m=new Map();for(const s of S){const key=dig(s).slice(0,k+1).join('');if(!m.has(key))m.set(key,{k,key,d:+key[k],from:s.n,to:s.n});m.get(key).to=s.n}return[...m.values()]});
const COUNT=LEVEL.map(l=>l.length);                                            // 3 9 27 81
const VAL=[0,1,2,3].map(i=>Object.fromEntries(THREE.map(d=>[d,S.find(s=>dig(s)[i]===d).sum[3-i]]))); // what line i (top first) adds. the old book says: at one add nothing
const HALF=S[N-1].half_days[1], DAYS=HALF/2, PER=DAYS/N;                        // 729 half days, 364.5 days, 4.5 days a sign
const place=s=>{const t=dig(s);return[cap(s.world),ORD[t[1]]+' province',ORD[t[2]]+' department',ORD[t[3]]+' family']};
const frac=x=>{const w=Math.floor(x),f=x-w;return (w||!f?w:'')+(f===.5?'\u00BD':f===.25?'\u00BC':f===.75?'\u00BE':f?String(f).slice(1):'')};

/* days: sign 1 begins on 21 December */
const YEAR=365.25, FMT=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',timeZone:'UTC'});
const dayDate=(d,y=2025)=>new Date(Date.UTC(y,11,21)+(d-1)*864e5);
const when=s=>{const a=FMT.format(dayDate(s.day_from)).split(' '),b=FMT.format(dayDate(s.day_to)).split(' ');return a[1]===b[1]?`${a[0]} to ${b[0]} ${b[1]}`:`${a.join(' ')} to ${b.join(' ')}`};

/* ------------------------------------------------------------------ small tools */
const NS='http://www.w3.org/2000/svg';
const E=(t,a={},...c)=>{const e=document.createElementNS(NS,t);for(const k in a)if(a[k]!=null)e.setAttribute(k,a[k]);for(const x of c.flat(9))if(x!=null)e.append(x);return e};
const H=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(a[k]==null)continue;if(k==='html')e.innerHTML=a[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),a[k]);else e.setAttribute(k,a[k])}for(const x of c.flat(9))if(x!=null)e.append(x);return e};
const r2=x=>Math.round(x*100)/100, clamp=(a,x,b)=>Math.max(a,Math.min(b,x)), lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const rem=()=>parseFloat(getComputedStyle(document.documentElement).fontSize);
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const SVG=(w,h,...c)=>E('svg',{width:r2(w),height:r2(h),viewBox:`0 0 ${r2(w)} ${r2(h)}`},...c);
const T=(x,y,str,a={})=>E('text',{x:r2(x),y:r2(y),...a},str);
const cx2=document.createElement('canvas').getContext('2d');
const tw=(str,fs,w=400,f='Book Sans')=>{cx2.font=`${w} ${fs}px "${f}"`;return cx2.measureText(str).width};
const wrap=(str,max,fs,w=400,f)=>{const out=[];let l='';for(const p of str.split(' ')){const t=l?l+' '+p:p;if(l&&tw(t,fs,w,f)>max){out.push(l);l=p}else l=t}out.push(l);return out};
const even=(str,max,fs,w,f)=>{const n=wrap(str,max,fs,w,f).length;if(n<2)return[str];let lo=max/n,hi=max;for(let i=0;i<12;i++){const m=(lo+hi)/2;wrap(str,m,fs,w,f).length>n?lo=m:hi=m}return wrap(str,hi,fs,w,f)};
const lines=(x,y,arr,fs,a={},lh=1.28)=>E('text',{'font-size':r2(fs),...a},arr.map((l,i)=>E('tspan',{x:r2(x),y:r2(y+i*fs*lh)},l)));

/* ------------------------------------------------------------------ a line in 1, 2 or 3 pieces */
const pieces=(w,d,g)=>{const L=(w-(d-1)*g)/d;return Array.from({length:d},(_,i)=>[i*(L+g),L])};
function bar(x,y,w,h,d,o={}){                       // x, y = left, top
  const g=o.g??Math.max(1.6,Math.min(w*.13,h*1.25)), G=E('g',{class:'ln d'+d+(o.cls?' '+o.cls:''),'data-d':d,style:o.style});
  for(const [a,L] of pieces(w,d,g))G.append(E('rect',{x:r2(x+a),y:r2(y),width:r2(L),height:r2(h),rx:r2(o.rx??Math.min(h*.3,L*.3,6))}));
  return G}
function tiny(x,y,w,h,d,g){                         // the same on whole pixels, for the very small ones
  const G=E('g',{class:'ln d'+d,'data-d':d});x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);g=Math.max(2,Math.round(g));
  let p;if(d===1)p=[[0,w]];else if(d===2){if((w-g)%2)g++;const L=(w-g)/2;p=[[0,L],[L+g,L]]}
  else{const o=Math.floor((w-2*g+1)/3),m=w-2*g-2*o;p=[[0,o],[o+g,m],[o+g+m+g,o]]}
  for(const [a,L] of p)G.append(E('rect',{x:x+a,y,width:L,height:h}));return G}
function sign(n,x,y,w,h,small){                     // a whole sign, four lines, top line first
  const G=E('g',{class:'sign','data-n':n});
  dig(S[n-1]).forEach((d,i)=>{if(small){const p=h/4,t=Math.max(2,Math.round(p*.56));G.append(tiny(x,Math.round(y)+Math.round(i*p),w,t,d,w*.15))}
    else{const t=h/5.5,p=(h-t)/3;G.append(bar(x,y+i*p,w,t,d,{g:w*.12}))}});
  return G}
const signSvg=(n,w,h)=>{const s=SVG(w,h,sign(n,0,0,w,h));s.setAttribute('aria-hidden','true');return s};

/* ------------------------------------------------------------------ round things. angles in degrees, clockwise, 0 = straight down */
const RAD=Math.PI/180, P=(r,a)=>[-r*Math.sin(a*RAD),r*Math.cos(a*RAD)];
const arc=(r,a,b)=>{const[x,y]=P(r,a),[X,Y]=P(r,b);return`M${r2(x)} ${r2(y)}A${r2(r)} ${r2(r)} 0 ${b-a>180?1:0} 1 ${r2(X)} ${r2(Y)}`};
const back=(r,a,b)=>{const[x,y]=P(r,b),[X,Y]=P(r,a);return`M${r2(x)} ${r2(y)}A${r2(r)} ${r2(r)} 0 ${b-a>180?1:0} 0 ${r2(X)} ${r2(Y)}`};
const tile=(r0,r1,a,b)=>{const[x,y]=P(r0,a),[X,Y]=P(r1,a),[u,v]=P(r1,b),[s,t]=P(r0,b),f=b-a>180?1:0;return`M${r2(x)} ${r2(y)}L${r2(X)} ${r2(Y)}A${r2(r1)} ${r2(r1)} 0 ${f} 1 ${r2(u)} ${r2(v)}L${r2(s)} ${r2(t)}A${r2(r0)} ${r2(r0)} 0 ${f} 0 ${r2(x)} ${r2(y)}Z`};
const STEP=360/N, from=n=>(n-1)*STEP, midA=n=>(n-.5)*STEP;
function ringLine(r,a,b,d,gap,sw,o={}){             // a line bent into a ring: d pieces
  const g=gap/r/RAD,L=((b-a)-(d-1)*g)/d;let p='';
  for(let i=0;i<d;i++)p+=arc(r,a+i*(L+g),a+i*(L+g)+L);
  return E('path',{class:'ln d'+d+(o.cls?' '+o.cls:''),'data-d':d,'data-k':o.k,'data-from':o.from,'data-to':o.to,d:p,'stroke-width':r2(sw),style:o.style})}
const ringsOf=(radii,sw,pad,gap,cls)=>LEVEL.map((l,k)=>l.map((g,i)=>{const q=pad[k]/radii[k]/RAD;
  return ringLine(radii[k],from(g.from)+q,from(g.to+1)-q,g.d,gap[k],sw[k],{k,from:g.from,to:g.to,cls})}));

/* the dark one */
let gid=0;
function seed(r,o={}){
  const id='gl'+(++gid),g=E('g',{class:'seed'});
  g.append(E('defs',{},E('radialGradient',{id},E('stop',{offset:'30%','stop-color':'#cba6f7','stop-opacity':.5}),E('stop',{offset:'62%','stop-color':'#cba6f7','stop-opacity':.13}),E('stop',{offset:'100%','stop-color':'#cba6f7','stop-opacity':0}))));
  if(o.glow!==0)g.append(E('circle',{r:r2(r*(o.glow||2.1)),fill:`url(#${id})`,class:'breathe'}));
  g.append(E('circle',{r:r2(r),fill:'#0b0b13',stroke:'#cba6f7','stroke-width':r2(Math.max(1.5,r*.035))}));
  if(o.zh!==0)g.append(E('text',{lang:'zh','text-anchor':'middle',y:r2(r*.36),'font-size':r2(r*1.02),style:'fill:#cba6f7;font-family:"Book Han",serif','aria-hidden':'true'},'\u7384'));
  return g}

/* the five elements as small pictures, 24 by 24 */
const ICON={
  water:'M12 3.2C12 3.2 5.4 10.9 5.4 15.2a6.6 6.6 0 0 0 13.2 0C18.6 10.9 12 3.2 12 3.2Z',
  fire:'M12.4 2.6c.5 3.6 5.7 5.7 5.7 11.3a6.1 6.1 0 0 1-12.2.2c0-2.8 1.5-4.3 2.4-6 1 .9 1.5 1.8 1.7 2.8 1.7-1.7 2.8-4.7 2.4-8.3Z',
  wood:'M12 2.6 6.6 9.4h2.6L5 15.2h5.6v6.2h2.8v-6.2H19l-4.2-5.8h2.6Z',
  metal:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM8.9 8.9h6.2v6.2H8.9Z',
  earth:'M2.6 19.2 9.2 7.4l3.6 5.6 2.4-3.2 6.2 9.4Z'};
const icon=(el,x,y,s)=>E('path',{d:ICON[el],transform:`translate(${r2(x-s/2)} ${r2(y-s/2)}) scale(${r2(s/24)})`,style:`fill:var(--${el})`,'fill-rule':'evenodd'});
const iconSvg=(el,s)=>{const q=E('svg',{width:s,height:s,viewBox:'0 0 24 24','aria-hidden':'true'},E('path',{d:ICON[el],style:`fill:var(--${el})`,'fill-rule':'evenodd'}));return q};
const CHEV={l:'M15 5l-7 7 7 7',r:'M9 5l7 7-7 7'};
const chev=k=>E('svg',{viewBox:'0 0 24 24','aria-hidden':'true'},E('path',{d:CHEV[k]}));

/* ------------------------------------------------------------------ the sign that is chosen, it stays the same from page to page */
let sel=(N+1)/2; const heard=new Set();
function choose(n){n=((n-1)%N+N)%N+1;if(n===sel)return;sel=n;for(const f of heard)f(n)}

/* ------------------------------------------------------------------ pages */
const pages=[], root=document.documentElement;
function page(o){
  const s=H('section',{class:'page '+(o.cls||''),'aria-label':o.title,'data-id':o.id});
  if(o.build)o.build(s);
  else{s.append(H('header',{},H('h2',{},o.title),o.say?H('p',{class:'say',html:o.say}):null),H('div',{class:'pic'+(o.live?' live':'')}));if(o.more)o.more(s)}
  o.el=s;o.dirty=true;pages.push(o);return o}
