/* ================================================================== 14 the rim: low, middle, high, said twice */
// where the words stand in the cut-out of the old rim (1302 by 450), for each sign: first word, second word, foot of the column
const RIM={W:1344,H:462,at:{5:[96,190,68,284,76],4:[229,240,217,330,212],3:[388,267,366,365,362],2:[545,270,532,370,530],1:[702,273,698,366,694],81:[826,291,828,367,836],80:[964,272,962,355,978],79:[1107,238,1122,331,1124],78:[1246,235,1277,334,1272]}};
page({id:'rim',title:`${cap(WORD[0])}, ${WORD[1]}, ${WORD[2]}, said twice`,say:'On the rim every sign has two of these words. That makes nine pairs. They are the last two lines of the sign, in words.',
  draw(pic,w,h){
    const u=rem(),wide=w/h>1.35,ph=w<520,box=H('div',{class:'rim'});pic.append(box);
    // the old rim with the words marked, and the same columns in English under it
    const W=wide?Math.min(w*.5,1240):Math.min(w,ph?w:1000),k=W/RIM.W,fs=ph?14:Math.max(13.5,Math.min(u*.95,W*.0165)),rows=ph?1:4,H0=RIM.H*k+fs*1.45*rows+fs*1.1,v=SVG(W,H0),id='rc'+(++gid);
    v.append(E('defs',{},E('clipPath',{id},E('rect',{width:W,height:r2(RIM.H*k),rx:10}))),E('image',{href:IMG.rim,width:r2(W),height:r2(RIM.H*k),'clip-path':`url(#${id})`,preserveAspectRatio:'none'}));
    for(const n in RIM.at){const s=S[n-1],t=dig(s),c=RIM.at[n];
      [0,1].forEach(j=>{const hh=n==81?72:84,X=(c[j*2]-52)*k,Y=(c[j*2+1]-hh/2)*k,q={x:r2(X),y:r2(Y),width:r2(104*k),height:r2(hh*k),rx:r2(13*k)};v.append(E('rect',{...q,class:'d'+t[2+j],style:'fill:var(--c);mix-blend-mode:multiply'}),E('rect',{...q,fill:'none',class:'d'+t[2+j],style:'stroke:var(--c)','stroke-width':r2(Math.max(1.5,3.6*k))}))});
      const hw=ph?6:tw(WORD[1],fs,600)/2+1,x=clamp(hw,c[4]*k,W-hw),y=RIM.H*k+fs*1.75,L=[[s.k],[s.element],[s.rank[0],t[2]],[s.rank[1],t[3]]].slice(0,rows);
      L.forEach(([x1,d],i)=>v.append(T(x,y+i*fs*1.45,x1,{'text-anchor':'middle','font-size':r2(fs),'font-weight':d==null?400:600,class:d==null?null:'c d'+d,style:d==null?'fill:var(--sub1)':null})))}
    // the nine as a square: first word down, second word across
    const G=wide?Math.min(w*.41,h*.98,1040):Math.min(w,ph?w:760),left=h-H0-u*1.8,GH=wide?Math.min(G*.88,h*.94):Math.min(left,G*(ph?1.05:.8)),q=SVG(G,GH),c0=G*(ph?.195:.15),r0=GH*.09,cw=(G-c0)/3,ch=(GH-r0)/3,fw=ph?14:Math.max(14,u*1.15);
    THREE.forEach((d,j)=>{q.append(T(c0+cw*(j+.5),r0*.62,WORD[j],{'text-anchor':'middle','font-size':r2(fw),class:'c ser d'+d}),T(c0-u*.7,r0+ch*(j+.5)+fw*.3,WORD[j],{'text-anchor':'end','font-size':r2(fw),class:'c ser d'+d}))});
    NINE.forEach(s=>{const t=dig(s),x=c0+cw*(t[3]-1),y=r0+ch*(t[2]-1),p=cw*.035,bw=cw*(ph?.42:.4),bh=Math.min(ch*.085,17),g=E('g',{class:'cell','data-k':s.k});
      g.append(E('rect',{x:r2(x+p),y:r2(y+p),width:r2(cw-2*p),height:r2(ch-2*p),rx:r2(Math.min(14,cw*.06)),fill:'#26263a',stroke:'#3b3d53'}),
        T(x+cw*.13,y+ch*(cw<140?.345:.40),s.k,{'font-size':r2(Math.min(ch*.3,cw*.24)),class:'ser'}),
        bar(x+cw*.90-bw,y+ch*(cw<140?.165:.22),bw,bh,t[2],{g:bw*.12}),bar(x+cw*.90-bw,y+ch*(cw<140?.165:.22)+bh*1.9,bw,bh,t[3],{g:bw*.12}));
      const tight=cw<140,f=tight?13:Math.max(13.5,Math.min(u*.98,cw*.085)),yb=y+ch*(tight?.575:.66),ye=y+ch*(tight?.9:.84),wd=E('text',{x:r2(x+cw*.13),y:r2(yb),'font-size':r2(f),'font-weight':600});[2,3].forEach((j,i)=>wd.append(tight?E('tspan',{class:'c d'+t[j],x:r2(x+cw*.13),y:r2(yb+i*f*1.16)},s.rank[i]):E('tspan',{class:'c d'+t[j]},(i?' ':'')+s.rank[i])));
      g.append(wd,icon(s.element,x+cw*.13+f*.6,ye-f*.35,f*1.3),T(x+cw*.13+f*1.5,ye,s.element,{'font-size':r2(f),style:'fill:var(--sub1)'}));q.append(g)});
    box.append(H('figure',{class:'old'},v,ph?null:H('figcaption',{class:'note'},'A piece of the old rim, at the bottom of the wheel. Here it runs from right to left.')),H('figure',{class:'ninebox'},q))}});

/* ================================================================== 15 one wave in nine steps */
const STEP9=['it stirs in the heart','it is turned over and over','the idea is finished','it flows out freely','it shines clear','it is at its biggest','it gets damaged','it peels off','it is wiped out'];
const ZONE=[['thought','it is still inside'],['fortune','things go well'],['misfortune','it went too far']];
const HIGH=[.03,.25,.52,.80,1,.86,.56,.27,.03], BALL=[.16,.26,.38,.54,.74,1,.84,.62,.4];
function ball(k,r,d){                                // it grows, it is full, it breaks up
  const g=E('g',{class:'d'+d}),c={r:r2(r),style:'fill:var(--c)'};
  if(k===5)g.append(E('circle',{r:r2(r*1.75),style:'fill:var(--c);opacity:.16'}),E('circle',{r:r2(r*1.38),style:'fill:var(--c);opacity:.2'}));
  if(k===9){g.append(E('circle',{r:r2(r),fill:'none',style:'stroke:var(--c)','stroke-width':2,'stroke-dasharray':'2.5 5','stroke-linecap':'round'}));return g}
  if(k===8){g.append(E('circle',{r:r2(r*.52),style:'fill:var(--c)'}));[[70,.86,54],[168,1.0,46],[262,1.12,40],[334,1.3,34]].forEach(([a,q,w])=>g.append(E('path',{d:tile(r*q,r*(q+.2),a-w/2,a+w/2),style:'fill:var(--c)',opacity:r2(1.35-q*.55)})));return g}
  g.append(E('circle',c));
  if(k===2)for(const o of[0,180]){const q=r*1.85,e=o+128,[x,y]=P(q,e),[a1,b1]=P(q*1.24,e-26),[a2,b2]=P(q*.74,e-24);g.append(E('path',{d:arc(q,o+4,e)+`M${r2(a1)} ${r2(b1)}L${r2(x)} ${r2(y)}L${r2(a2)} ${r2(b2)}`,fill:'none',style:'stroke:var(--c)','stroke-width':r2(Math.max(1.6,r*.2)),'stroke-linecap':'round','stroke-linejoin':'round'}))}
  if(k===7)g.append(E('path',{d:`M${r2(-r*.05)} ${r2(-r*1.06)}L${r2(r*.2)} ${r2(-r*.45)}L${r2(-r*.16)} ${r2(-r*.05)}L${r2(r*.2)} ${r2(r*.4)}L${r2(-r*.02)} ${r2(r*1.06)}`,fill:'none',stroke:'#1e1e2e','stroke-width':r2(Math.max(2.5,r*.17)),'stroke-linejoin':'round'}));
  return g}
page({id:'wave',title:'The middle is good, high is too much',say:`<q>${cap(WORD[0])} is thought, ${WORD[1]} is fortune, ${WORD[2]} is misfortune. Each of the three has ${WORD[0]}, ${WORD[1]} and ${WORD[2]} again.</q>`,
  draw(pic,w,h){
    const u=rem(),v=SVG(w,h),ph=w<520,Vv=w/h<.95,f=ph?13.5:Vv?u*1.02:Math.max(15,Math.min(u*1.06,w*.0135)),fw=ph?13:Math.max(13.5,f*.88),curve=x=>{const i=clamp(0,Math.floor(x),7),t=x-i,m=j=>j===4?0:(HIGH[clamp(0,j+1,8)]-HIGH[clamp(0,j-1,8)])/2,a=HIGH[i],b=HIGH[i+1],t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*a+(t3-2*t2+t)*m(i)+(-2*t3+3*t2)*b+(t3-t2)*m(i+1)};
    const pts=[];for(let x=0;x<=8.0001;x+=.05)pts.push([x,curve(Math.min(x,8))]);
    const seg=(z,F)=>{const a=z*3-.5,b=z*3+2.5,q=pts.filter(p=>p[0]>=a-.001&&p[0]<=b+.001);return q.map((p,i)=>(i?'L':'M')+F(p[0],p[1]).map(r2).join(' ')).join('')};
    if(!Vv){
      v.append(T(w/2,h-u*.45,VERSES,{'text-anchor':'middle','font-size':r2(u*1.15),style:'fill:var(--sub1)'}));h-=u*2.2;
      const pw=w/9,axis=h-u*6.6,base=axis-u*4.9,amp=Math.min(base-u*4.6,h*.62),F=(x,y)=>[(x+.5)*pw,base-y*amp],R=Math.min(pw*.19,u*1.9);
      [0,1,2].forEach(z=>{const x=z*3*pw,c='d'+(z+1);v.append(E('rect',{x:r2(x+5),y:0,width:r2(3*pw-10),height:r2(h),rx:16,class:c,style:'fill:var(--c);opacity:.045'}),
        E('path',{d:seg(z,F)+`L${r2(Math.min((z*3+3)*pw,w)-(z===2?pw/2:0))} ${r2(axis-u*.4)}L${r2(x+(z?0:pw/2))} ${r2(axis-u*.4)}Z`,class:c,style:'fill:var(--c);opacity:.07'}),
        E('path',{d:seg(z,F),class:'c-line '+c,fill:'none',style:'stroke:var(--c)','stroke-width':r2(Math.max(3,u*.2)),'stroke-linecap':'round'}));
        const t=E('text',{x:r2(x+1.5*pw),y:r2(h-u*1.05),'text-anchor':'middle','font-size':r2(u*1.18)});t.append(E('tspan',{class:'c ser '+c,'font-size':r2(u*1.5)},cap(ZONE[z][0])),E('tspan',{style:'fill:var(--sub1)'},':  '+ZONE[z][1]));v.append(t)});
      NINE.forEach((s,i)=>{const t=dig(s),[x,y]=F(i,HIGH[i]),r=R*BALL[i],g=E('g',{transform:`translate(${r2(x)} ${r2(y)})`},ball(s.k,r,t[2])),side=i===4?0:i<4?1:-1,L=wrap(STEP9[i],pw*1.75,f),gap=Math.max(r*(i===1?2.3:1.12),R*.3)+f*.55;v.append(g,i===5?lines(x+r+f*.7,y-f*.1,L,f):side?lines(x+side*gap,y+f*1.15,L,f,{'text-anchor':side>0?'start':'end'}):amp<340?lines(x+r*1.75+f*.6,y+f*.1,L,f):lines(x,y+r*1.75+f*1.5,L,f,{'text-anchor':'middle'}));
        const bw=pw*.3,bh=Math.max(4,u*.27);v.append(T(x-bw*.5-u*.75,axis+u*1.02,s.k,{'text-anchor':'end','font-size':r2(u*1.35),class:'ser'}),bar(x-bw*.5,axis+u*.18,bw,bh,t[2],{g:bw*.13}),bar(x-bw*.5,axis+u*.18+bh*2,bw,bh,t[3],{g:bw*.13}));
        const q=E('text',{x:r2(x),y:r2(axis+u*2.65),'text-anchor':'middle','font-size':r2(fw),'font-weight':600});[2,3].forEach((j,n)=>q.append(E('tspan',{class:'c d'+t[j]},(n?' ':'')+s.rank[n])));v.append(q)});
      const[tx,ty]=F(4,1),r5=R*BALL[4]*1.75;v.append(T(tx,ty-r5-u*.65,'the balance',{'text-anchor':'middle','font-size':r2(u*1.3),class:'ser c d2'}));
      v.append(lines(u*1.3,u*1.9,wrap(`Below ${s5} it grows.`,pw*2.4,u*1.15),u*1.15,{style:'fill:var(--sub1)'}),lines(w-u*1.3,u*1.9,wrap(`Above ${s5} it shrinks.`,pw*2.4,u*1.15),u*1.15,{'text-anchor':'end',style:'fill:var(--sub1)'}));
    }else{
      const foot=ph?u*2.75:u*3.4,ff=ph?13.5:u*1.05,hh=ph?u*1.75:u*2.6,rh=(h-foot-3*hh)/9,Zh=hh+3*rh,x0=ph?w*.31:w*.265,amp=ph?w*.2:w*.36,R=Math.min(rh*.4,ph?16:36);
      const row=i=>(Math.floor(i/3)+1)*hh+(i+.5)*rh,Y=x=>{const i=clamp(0,Math.floor(x),7);return x<0||x>8?row(clamp(0,Math.round(x),8)):lerp(row(i),row(i+1),x-i)},F=(x,y)=>[x0+y*amp,Y(x)];
      const cut=[[0,2.5],[2.5,5.5],[5.5,8]];
      [0,1,2].forEach(z=>{const c='d'+(z+1),y=z*Zh,q=pts.filter(p=>p[0]>=cut[z][0]-.001&&p[0]<=cut[z][1]+.001),fz=ph?14.5:u*1.45;
        v.append(E('rect',{x:0,y:r2(y+3),width:r2(w),height:r2(Zh-6),rx:12,class:c,style:'fill:var(--c);opacity:.05'}),E('path',{d:q.map((p,i)=>(i?'L':'M')+F(...p).map(r2).join(' ')).join(''),class:'c-line '+c,fill:'none',style:'stroke:var(--c)','stroke-width':r2(Math.max(2.5,u*.18)),'stroke-linecap':'round'}));
        const t=E('text',{x:r2(ph?w-u*.5:u*1.1),y:r2(y+hh*.78),'font-size':r2(Math.max(13,fz*.82)),'text-anchor':ph?'end':'start'});t.append(E('tspan',{class:'c ser '+c,'font-size':r2(fz)},cap(ZONE[z][0])),E('tspan',{style:'fill:var(--sub1)'},':  '+ZONE[z][1]));v.append(t)});
      NINE.forEach((s,i)=>{const t=dig(s),[x,y]=F(i,HIGH[i]),r=R*BALL[i],xt=x+Math.max(r*(i===4?1.75:i===1?2.2:i===7?1.6:1.12),R*.35)+u*.6;v.append(E('g',{transform:`translate(${r2(x)} ${r2(y)})`},ball(s.k,r,t[2])));
        const L=wrap(STEP9[i],w-u*.5-xt,f),up=i===4;v.append(lines(xt,y+f*.35-(L.length-1)*f*.64+(up?f*.62:0),L,f));
        if(up)v.append(T(xt,y-f*.42,'the balance',{'font-size':r2(f*1.12),class:'ser c d2'}));
        const bw=ph?w*.085:w*.075,bh=Math.max(3.5,u*.24),bx=ph?u*1.75:u*2.4;v.append(T(bx-u*.5,y+(ph?-1:1),s.k,{'text-anchor':'end','font-size':r2(ph?17:u*1.4),class:'ser'}),bar(bx,y-bh*(ph?3.4:3.3),bw,bh,t[2],{g:bw*.13}),bar(bx,y-bh*(ph?1.4:1.3),bw,bh,t[3],{g:bw*.13}));
        const q=E('text',{x:r2(ph?u*.6:bx),y:r2(y+fw*1.2),'font-size':r2(fw),'font-weight':600});[2,3].forEach((j,n)=>q.append(E('tspan',{class:'c d'+t[j]},(n?' ':'')+s.rank[n])));v.append(q)});
      v.append(lines(w/2,h-foot+ff*1.32,[`Below ${s5} it grows. Above ${s5} it shrinks.`,VERSES],ff,{'text-anchor':'middle',style:'fill:var(--sub1)'}))}
    pic.append(v)}});
const s5='five',VERSES='Every sign has nine verses, one for each step.';

/* ================================================================== 16 the wheel is a year */
const qDate=new URLSearchParams(location.search).get('date'), NOW=()=>qDate?new Date(qDate+'T12:00:00'):new Date();
function yearDay(d){const y=d.getFullYear(),n=Date.UTC(y,d.getMonth(),d.getDate());let s=Date.UTC(y,11,21);if(n<s)s=Date.UTC(y-1,11,21);return{d:(n-s)/864e5+(d.getHours()+d.getMinutes()/60)/24,y:new Date(s).getUTCFullYear()}}
const mixc=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)).toString(16).padStart(2,'0')).join('');
page({id:'year',title:'The wheel is a year',say:'Midwinter is at the bottom, midsummer at the top. The hand shows today. Turn it to any day you like.',cls:'side',live:true,pre(){this.show()},
  more(s){this.card=H('div',{class:'card today','aria-live':'polite'});s.append(this.card);const q=yearDay(NOW());this.day=q.d;this.y=q.y},
  draw(pic,w,h){const P=this,u=rem(),ph=w<520,lab=ph?13:Math.max(14,u*.95),R=Math.min(w/2-4,h/2-lab*2.1),v=SVG(w,h),cx=w/2,cy=h/2,g=E('g',{transform:`translate(${r2(cx)} ${r2(cy)})`}),A=x=>x/YEAR*360,D=360/YEAR*PER;
    const r=[.17,.33,.47,.60,.70].map(x=>x*R),sw=[.05,.042,.034,.026].map(x=>x*R),pad=[.018,.014,.011,.007].map(x=>x*R),gap=[.03,.022,.015,.0085].map(x=>x*R);
    LEVEL.forEach((l,k)=>l.forEach(q=>{const c=pad[k]/r[k+1]/RAD;g.append(ringLine(r[k+1],(q.from-1)*D+c,q.to*D-c,q.d,gap[k],sw[k],{cls:'yl'}))}));
    S.forEach((s,i)=>{const L=(1-Math.cos((i+.5)*D*RAD))/2;g.append(E('path',{d:tile(R*.745,R*.865,i*D+.12,(i+1)*D-.12),fill:mixc('#1d2650','#f7e6de',Math.pow(L,1.15))}))});
    const M=[];for(let m=0;m<12;m++){const a=(Date.UTC(2026,m,1)-Date.UTC(2025,11,21))/864e5,b=(Date.UTC(2026,m+1,1)-Date.UTC(2025,11,21))/864e5;M.push([a,b,new Intl.DateTimeFormat('en-GB',{month:ph?'short':'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,m,15)))])}
    g.append(E('circle',{r:r2(R),fill:'none',stroke:'#585b70','stroke-width':1.5}));
    M.forEach(([a,b,name])=>{const[x,y]=P2(R*.875,A(a)),[X,Y]=P2(R,A(a));g.append(E('path',{d:`M${x} ${y}L${X} ${Y}`,stroke:'#585b70','stroke-width':1.5}),...curved(R*.937,A((a+b)/2),name,ph?11.5:Math.max(13,R*.034),{style:'fill:var(--sub1)'}))});
    // sun and moon
    const sun=E('g',{transform:`translate(0 ${r2(-R*.805)}) scale(${r2(R*.0021)})`,fill:'none',stroke:'#1e1e2e','stroke-width':3.2,'stroke-linecap':'round'},E('circle',{r:8.5,fill:'#1e1e2e'}),[...Array(8)].map((_,i)=>{const[x,y]=P2(14,i*45),[X,Y]=P2(19.5,i*45);return E('path',{d:`M${x} ${y}L${X} ${Y}`})}));
    const moon=E('path',{transform:`translate(0 ${r2(R*.805)}) scale(${r2(R*.0021)})`,d:'M7 -14A15.5 15.5 0 1 0 14.5 7.5A12.5 12.5 0 0 1 7 -14Z',fill:'#f5e0dc'});
    P.hand=E('g',{},E('path',{d:`M0 ${r2(R*.13)}L0 ${r2(R*1.0)}`,stroke:'#1e1e2e','stroke-width':r2(Math.max(7,R*.02)),'stroke-linecap':'round'}),E('path',{d:`M0 ${r2(R*.13)}L0 ${r2(R*1.0)}`,stroke:'#cba6f7','stroke-width':r2(Math.max(3,R*.0085)),'stroke-linecap':'round'}),E('circle',{cy:r2(R),r:r2(Math.max(9,R*.024)),fill:'#cba6f7',stroke:'#1e1e2e','stroke-width':3}));
    g.append(sun,moon,P.hand,seed(R*.115,{glow:0}));v.append(g,T(cx,cy-R-lab*.75,'midsummer, the longest day',{'text-anchor':'middle','font-size':r2(lab)}),T(cx,cy+R+Math.max(9,R*.024)+lab*1.15,'midwinter, the longest night',{'text-anchor':'middle','font-size':r2(lab)}));pic.append(v);P.show();
    const set=e=>{const b=v.getBoundingClientRect(),x=e.clientX-b.left-cx,y=e.clientY-b.top-cy;if(Math.hypot(x,y)>R*1.12||Math.hypot(x,y)<R*.1)return false;P.day=clamp(0,((Math.atan2(-x,y)/RAD+360)%360)/360*YEAR,YEAR-.01);P.show();return true};
    let down=false;v.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&set(e)){down=true;v.setPointerCapture(e.pointerId)}});v.addEventListener('pointermove',e=>{if(down)set(e)});v.addEventListener('pointerup',()=>down=false);v.addEventListener('click',e=>set(e))},
  show(){const P=this;if(P.hand)P.hand.setAttribute('transform',`rotate(${r2(P.day/YEAR*360)})`);const q=yearDay(NOW()),now=Math.floor(P.day)===Math.floor(q.d),d=Math.floor(P.day),half=Math.min(Math.floor(P.day*2)+1,731),rest=half>HALF;
    const n=rest?0:Math.ceil(half/9),s=n?S[n-1]:null,u=rem(),k=root.classList.contains('phone')?2.5:3.7,six=rest?null:[243,81,27,9,3,1].map(p=>Math.floor((half-1)/p)%3+1);   // six digits, each 1 2 or 3
    P.card.replaceChildren(H('div',{},H('div',{class:'big'},FMT.format(dayDate(d+1,P.y))),H('p',{},now?'today, ':'',`day ${d+1} of the wheel`),six?H('p',{class:'six'},H('b',{},[...six].map((c,i)=>[i===4?H('i',{}):null,H('span',{class:'c d'+c},c)])),H('span',{class:'note'},(now?'today':'this day')+' in threes: the sign, then the half day in it')):null),
      H('div',{class:'sg'},...(s?[signSvg(n,u*k*1.1,u*k),H('div',{class:'no'},n),H('div',{class:'nm'},s.name,H('span',{class:'zh',lang:'zh'},s.zh))]:[H('div',{class:'nm'},'The bit that is left over')])),
      H('button',{class:'btn sec',type:'button',onclick:()=>{const x=yearDay(NOW());P.day=x.d;P.y=x.y;P.show()}},'Today'));P.card.querySelector('.btn').style.visibility=now?'hidden':'visible'},
  onStep(x){this.day=((this.day+x)%YEAR+YEAR)%YEAR;this.show()}});

/* ================================================================== 17 what is left over */
page({id:'over',title:'A little is left over',say:`${N} signs fill ${frac(DAYS)} days, but a year is a bit longer. Two small extra verses fill the rest. Then it starts again.`,
  draw(pic,w,h){
    const u=rem(),v=SVG(w,h),Vv=w/h<1.02,ph=w<520,f=ph?14:Math.max(15,u*1.1),D=360/YEAR*PER;
    const a=Vv?{x:w/2,y:h*.245,R:Math.min(w*.4,h*.225)}:{x:w*.25,y:h*.47,R:Math.min(w*.215,h*.43)},b=Vv?{x:w/2,y:h*.715,R:Math.min(w*.47,h*.205)}:{x:w*.735,y:h*.455,R:Math.min(w*.235,h*.41)};
    const g=E('g',{transform:`translate(${r2(a.x)} ${r2(a.y)})`});
    S.forEach((s,i)=>{const t=dig(s);g.append(E('path',{d:tile(a.R*.8,a.R,i*D+.16,(i+1)*D-(i===N-1?0:.16)),class:'d'+t[0],style:`fill:var(--c);opacity:${t[3]===2?.8:.62}`}))});
    g.append(T(0,f*.1-f*.3,`${N} \u00D7 ${frac(PER)}`,{'text-anchor':'middle','font-size':r2(a.R*.2),class:'ser'}),T(0,a.R*.2,`= ${frac(DAYS)} days`,{'text-anchor':'middle','font-size':r2(a.R*.12),style:'fill:var(--sub1)'}));
    // the small ring at the seam and the big round glass over it
    const m={x:a.x+a.R*Math.sin((YEAR-DAYS)/2/YEAR*2*Math.PI),y:a.y+a.R*.9,r:a.R*.135},dx=b.x-m.x,dy=b.y-m.y,L=Math.hypot(dx,dy),th=Math.atan2(dy,dx),al=Math.acos((m.r-b.R)/L);
    [1,-1].forEach(q=>{const c=th+q*al;v.append(E('path',{d:`M${r2(m.x+m.r*Math.cos(c))} ${r2(m.y+m.r*Math.sin(c))}L${r2(b.x+b.R*Math.cos(c))} ${r2(b.y+b.R*Math.sin(c))}`,stroke:'#585b70','stroke-width':1.5,'stroke-dasharray':'3 5'}))});
    v.append(E('circle',{cx:r2(a.x),cy:r2(a.y),r:r2(a.R),fill:'#1e1e2e'}),g,E('circle',{cx:r2(m.x),cy:r2(m.y),r:r2(m.r),fill:'none',stroke:'#cdd6f4','stroke-width':2}));
    const id='le'+(++gid),sc=b.R*.92,x0=b.x+sc*.375,y0=b.y-b.R*.2,H1=b.R*.44,C=E('g',{'clip-path':`url(#${id})`});
    v.append(E('defs',{},E('clipPath',{id},E('circle',{cx:r2(b.x),cy:r2(b.y),r:r2(b.R)}))),E('circle',{cx:r2(b.x),cy:r2(b.y),r:r2(b.R),fill:'#171724'}),C);
    const A=dig(S[N-1])[0],B=dig(S[0])[0],e=2;
    C.append(E('rect',{x:r2(x0+e),y:r2(y0),width:r2(b.R*1.2),height:r2(H1),class:'d'+A,style:'fill:var(--c);opacity:.75'}),E('rect',{x:r2(b.x-b.R*1.2),y:r2(y0),width:r2(x0-.75*sc-e-(b.x-b.R*1.2)),height:r2(H1),class:'d'+B,style:'fill:var(--c);opacity:.75'}),
      E('rect',{x:r2(x0-.5*sc+e),y:r2(y0),width:r2(.5*sc-2*e),height:r2(H1),fill:'#cba6f7'}),E('rect',{x:r2(x0-.75*sc+e),y:r2(y0),width:r2(.25*sc-2*e),height:r2(H1),fill:'#89b4fa'}));
    const dk='fill:#1e1e2e',big=Math.min(H1*.42,sc*.15);
    v.append(T(x0-.25*sc,y0+H1*.62,'\u00BD',{'text-anchor':'middle','font-size':r2(big*1.15),'font-weight':600,style:dk}),T(x0-.625*sc,y0+H1*.62,'\u00BC',{'text-anchor':'middle','font-size':r2(big*1.15),'font-weight':600,style:dk}),
      T(x0+sc*.215,y0+H1*.62,N,{'text-anchor':'middle','font-size':r2(big),'font-weight':600,style:dk}),T(x0-.75*sc-sc*.18,y0+H1*.62,1,{'text-anchor':'middle','font-size':r2(big),'font-weight':600,style:dk}));
    const fy=y0+H1+f*1.6,ff=Math.min(f,b.R*.082),f1=Math.max(13,ff);
    v.append(T(x0-.25*sc,fy,'half a day',{'text-anchor':'middle','font-size':r2(f1),style:'fill:#cba6f7'}),T(x0-.68*sc,fy+f1*2,'a quarter',{'text-anchor':'middle','font-size':r2(f1),style:'fill:#89b4fa'}),
      E('path',{d:`M${r2(x0-.625*sc)} ${r2(y0+H1+6)}V${r2(fy+f1*.95)}`,stroke:'#89b4fa','stroke-width':1.5}));
    const ay=y0-b.R*.17;v.append(E('path',{d:`M${r2(b.x+b.R*.5)} ${r2(ay)}Q${r2(b.x)} ${r2(ay-b.R*.2)} ${r2(b.x-b.R*.5)} ${r2(ay)}m${r2(b.R*.035)} ${r2(-b.R*.085)}l${r2(-b.R*.035)} ${r2(b.R*.085)}l${r2(b.R*.09)} ${r2(b.R*.012)}`,fill:'none',stroke:'#cdd6f4','stroke-width':2.4,'stroke-linecap':'round','stroke-linejoin':'round'}),
      T(b.x+b.R*.06,fy+f1*2+b.R*.22,`= ${frac(DAYS+.75)} days`,{'text-anchor':'middle','font-size':r2(b.R*.15),class:'ser'}),T(b.x,ay-b.R*.2,'and on',{'text-anchor':'middle','font-size':r2(Math.max(13,ff)),style:'fill:var(--sub1)'}),E('circle',{cx:r2(b.x),cy:r2(b.y),r:r2(b.R),fill:'none',stroke:'#cdd6f4','stroke-width':3}));
    const qf=ph?15:Math.max(16,u*1.25),qt='\u201COne hands on to the next, and it never ends.\u201D',ql=even(qt,w*.94,qf,600,'Book Serif');
    v.append(lines(w/2,h-qf*.5-(ql.length-1)*qf*1.28,ql,qf,{'text-anchor':'middle',class:'ser'}));pic.append(v)}});

/* ================================================================== 18 the old words beside the wheel */
const SAYA=['The one dark one covers all <b>three</b> regions.','The regions together hold <b>nine</b> provinces.','Like branches they carry the many departments,','and the many families are set in order.'];
const SAYB=['One, to its end, makes <b>three</b>.','Three, to its end, makes <b>nine</b>.','Nine, to its end, makes <b>twenty-seven</b>.','Twenty-seven, to its end, makes <b>eighty-one</b>.'];
page({id:'say',title:'The old words beside the wheel',
  draw(pic,w,h){
    const u=rem(),wide=w/h>1.35,ph=w<520,box=H('div',{class:'words'+(ph?'':' two')}),tx=H('div',{class:'txs'}),sh=Math.min(h,u*50),sw=sh*212/1640,W=ph?w:wide?Math.min(w-sw-u*3.2,u*84):Math.min(w-sw-u*2.2,u*44);
    const bars=(k,bw,d)=>{const p=bw/COUNT[k],hh=[.62,.5,.38,.3][k]*u*(ph?.8:1),v=SVG(bw,hh);LEVEL[k].forEach((g,i)=>v.append(bar(i*p+p*.06,0,p*.88,hh,g.d,{g:Math.max(1,p*.1)})));v.classList.add('show');v.style.setProperty('--i',k);v.style.setProperty('--st','.35s');return v};
    if(!ph)box.append(H('div',{class:'strip-old',style:`height:${r2(sh)}px;width:${r2(sw)}px`},H('img',{src:IMG.strip,alt:'The words in the book of 1626, three columns, read from right to left',style:'height:100%;width:100%;display:block'})));
    if(wide){
      tx.append(H('p',{class:'tx pre'},'The Picture says:'));SAYA.forEach((a,k)=>tx.append(H('div',{class:'rw'},H('p',{class:'tx',html:a}),H('p',{class:'tx b',html:SAYB[k]}),bars(k,W))))}
    else{tx.append(H('p',{class:'tx pre'},'The Picture says:'));SAYA.forEach((a,k)=>tx.append(H('div',{class:'rw one'},H('p',{class:'tx',html:a}),bars(k,W))));tx.append(H('p',{class:'tx b',html:SAYB.map(x=>`<span>${x}</span>`).join('')}))}
    tx.append(H('p',{class:'tx end'},'So it is born: from the inside out.'),
      H('p',{class:'note',html:'\u201CThe Picture\u201D is a chapter of the old book. The print of 1626 has <span lang="zh">\u90E1</span>, \u201Cdistrict families\u201D. The text of 2 BC has <span lang="zh">\u7FA4</span>, \u201Cthe many families\u201D. The two look almost the same, so this follows the older one. \u201CTo its end\u201D can also mean \u201Cat its limit\u201D.'}));
    tx.style.width=W+'px';box.append(tx);pic.append(box)}});

/* ================================================================== 19 the old pictures next to the new ones */
page({id:'both',title:'The old pictures and the new ones',
  draw(pic,w,h){
    const u=rem(),wide=w/h>1.35,ph=w<520,box=H('div',{class:'both'}),tall=!wide;
    const q=wide?Math.min(w*.272,h*.66,740):Math.min((w-u*1.6)/2,h*(ph?.3:.4)),TW=wide?w-2*q-u*1.6-u*2.4:w,old=(src,W,H0,alt)=>H('button',{class:'old',type:'button','aria-label':alt+', make it bigger',style:`width:${r2(W)}px;height:${r2(H0)}px`,onclick:()=>zoom(src,alt)},H('img',{src,alt,style:'height:100%'}));
    const vq=Math.max(q,560),wv=E('svg',{width:r2(q),height:r2(q),viewBox:`0 0 ${r2(vq)} ${r2(vq)}`}),ww=wheel(vq/2-2,{small:true});ww.g.setAttribute('transform',`translate(${r2(vq/2)} ${r2(vq/2)})`);wv.append(ww.g);
    const th=TW*1197/8192,nh=Math.max(TW*.19,ph?70:150),vt=Math.max(TW,1000),t=tree(vt,nh*vt/TW,{depth:4,V:false,bare:true,geo:(w,h)=>{const p=w/N;return{p,start:0,pos:[.08,.33,.58,.80,.965].map(y=>y*h),bw:[p*8,p*3.8,p*1.9,p*.74],bh:[h*.045,h*.036,h*.03,h*.028],lw:[h*.016,h*.011,h*.007,h*.005],off:h*.016,root:{x:w/2,y:h*.07,r:h*.065},wfs:ph?.72:1}}});
    t.v.setAttribute('width',r2(TW));t.v.setAttribute('height',r2(nh));
    const wheels=H('div',{class:'pair'},H('figure',{},old(IMG.wheel,q,q*1597/1574,'The wheel in the book of 1626'),H('figcaption',{},'the wheel, printed in 1626')),H('figure',{},wv,H('figcaption',{style:'margin-top:calc(.4rem + 6px)'},'the same wheel in English'))),
      trees=H('div',{style:'display:grid;gap:1rem;justify-items:center'},H('figure',{},old(IMG.tree,TW,th,'The tree in the book of 1626'),H('figcaption',{},'the tree, printed in 1626, reads from right to left')),H('figure',{},t.v,H('figcaption',{},'the same tree, turned around, reads from left to right')));
    const short=S.filter(s=>s.name!==s.unicode_name).length;
    trees.append(H('p',{class:'note',style:'max-width:56rem;text-align:center;text-wrap:balance'},`The old pictures: Harvard, by Wikimedia Commons, public domain, printed in 1626. The short English names are the ones of the Unicode standard, ${['no one','one','two','three','four'][short]||short} of them made shorter. Click an old picture to see it big.`));
    box.append(wheels,trees);pic.append(box)}});
function zoom(src,alt){const z=$('#zoom');z.replaceChildren(H('img',{src,alt}));z.classList.add('on');z.focus()}
