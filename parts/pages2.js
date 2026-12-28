/* ================================================================== 11 the counter: a full wheel pushes the next one */
page({id:'count',title:'A full wheel pushes the next one',
  say:'<q>One, at its end, becomes two. Two, at its end, becomes three. Three, at its end, pushes on.</q>',
  more(s){const P=this,pic=$('.pic',s);P.n=1;P.turns=[0,0,0,0];P.tm=[];
    P.dials=H('div',{class:'dials'});P.now=H('div',{class:'now','aria-live':'polite'});
    P.run=H('button',{class:'btn sec',type:'button',onclick:()=>P.toggle()},'Run');
    P.ruler=H('div',{class:'rule','data-noflip':''});
    pic.append(H('div',{class:'counter'},P.dials,P.now,H('div',{class:'ctl'},H('button',{class:'btn',type:'button',onclick:()=>{P.stop();P.next()}},'Count on'),P.run),
      H('div',{style:'width:100%;display:grid;justify-items:center;gap:.5rem'},P.ruler,H('p',{class:'note',style:'max-width:60rem;text-align:center;text-wrap:balance',html:'<q>What is over in the family goes into the department, from there into the province, from there into the region. What is over in the region is the dark one.</q><br>For \u201Cpushes on\u201D the old commentary of about 300 AD reads \u201Cworks it out\u201D.'}))))},
  draw(pic,w0,h0){const P=this,w=P.dials.clientWidth,u=rem(),ph=w<520,W=Math.min(w,2060),pit=W/(ph?4.42:4.6),lab=Math.max(ph?12.5:13,u*(ph?.78:1.05));
    P.dials.style.height='0';const rest=[...$('.counter',pic).children].slice(1).reduce((a,c)=>a+c.offsetHeight+u*1.1,0),h=Math.min(h0-rest-4,pit*.77+lab*(ph?7:8.5));
    P.dials.style.height=r2(h)+'px';const v=SVG(w,h);P.dials.replaceChildren(v);
    const r=Math.min(pit*.385,(h-lab*4.4)/2),y=h/2,x0=(w-W)/2+pit*(ph?.4:.6);
    P.arrows=[];P.rot=[];P.dg=[];const sx=(w-W)/2+pit*(ph?.17:.24),sr=Math.min(pit*.13,r*.4);
    P.sd=E('g',{transform:`translate(${r2(sx)} ${r2(y)})`},seed(sr,{glow:0}));v.append(P.sd);
    [0,1,2,3].forEach(i=>{const x=x0+pit*(i+.5),g=E('g',{transform:`translate(${r2(x)} ${r2(y)})`}),t=E('g',{class:'rot'}),q=r*.79,sw=r*.2;
      g.append(E('circle',{r:r2(r),fill:'#262637',stroke:'#45475a','stroke-width':1.5}));
      THREE.forEach(d=>{const c=180-120*(d-1),L=60-r*.075/q/RAD;t.append(ringLine(q,c-L,c+L,d,r*.13,sw))});
      const[kx,ky]=P2(r,150);t.append(E('circle',{cx:kx,cy:ky,r:r2(Math.max(3,r*.062)),fill:'#cdd6f4'}));
      g.append(t);const D=E('text',{'text-anchor':'middle',y:r2(r*.24),'font-size':r2(r*.68),class:'ser'});g.append(D);
      g.append(E('path',{d:`M0 ${r2(-r*1.03)}l${r2(r*.085)} ${r2(-r*.14)}h${r2(-r*.17)}Z`,fill:'#cdd6f4'}));
      v.append(g,T(x,y-r-lab*1.15-r*.1,LV[i],{'text-anchor':'middle','font-size':r2(lab),'font-weight':500}),T(x,y+r+lab*1.7,'a step is '+(VAL[i][2]-VAL[i][1]),{'text-anchor':'middle','font-size':r2(Math.max(13,lab*.9)),style:'fill:var(--sub0)'}));
      const ax=i?x-pit/2:(sx+sr+x-r)/2,al=Math.max(5,Math.min((pit-2*r)*.27,34)),a=E('g',{transform:`translate(${r2(ax)} ${r2(y)})`,class:'arrow'},E('path',{d:`M${al} 0H${-al}M${-al*.35} ${-al*.62}L${-al} 0L${-al*.35} ${al*.62}`,fill:'none',stroke:'#585b70','stroke-width':ph?2:3.4,'stroke-linecap':'round','stroke-linejoin':'round'}));
      if(!ph)a.append(E('text',{'text-anchor':'middle',y:r2(-al*.95),'font-size':r2(Math.max(13,lab*.86)),style:'fill:#cba6f7;opacity:0'},'push'));
      v.append(a);P.arrows.push(a);P.rot.push(t);P.dg.push(D)});
    P.ruleDraw();P.show(true)},
  ruleDraw(){const P=this,b=P.ruler,w=b.clientWidth,h=b.clientHeight,v=SVG(w,h),p=w/N;b.replaceChildren(v);
    S.forEach(s=>{const n=s.n,d=dig(s)[3],l=n%27===0?1:n%9===0?.78:n%3===0?.56:.34,H1=h-20;v.append(E('rect',{x:r2((n-.5)*p-Math.max(1,p*.16)),y:r2(H1*(1-l)),width:r2(Math.max(2,p*.32)),height:r2(H1*l),rx:1,class:'tick',style:`fill:var(--d${d});opacity:.8`}))});
    [1,...S.filter(s=>s.n%(w<520?27:9)===0).map(s=>s.n)].forEach(n=>v.append(T(clamp(6,(n-.5)*p,w-9),h-4,n,{'text-anchor':'middle','font-size':13,style:'fill:var(--sub0)'})));
    P.mk=E('rect',{y:-6,height:h-10,rx:4,width:r2(Math.max(8,p*.95)),fill:'none',stroke:'#cba6f7','stroke-width':2});v.append(P.mk);
    b.onclick=e=>{P.stop();P.jump(clamp(1,Math.ceil((e.clientX-b.getBoundingClientRect().left)/p),N))}},
  jump(n){const a=this.n?dig(S[this.n-1]):[1,1,1,1],b=dig(S[n-1]);b.forEach((d,i)=>this.turns[i]+=((d-a[i])%3+3)%3);this.n=n;this.show()},
  next(){const P=this;if(P.n===0){P.n=1;P.show();return}
    const t=dig(S[P.n-1]);let c=0;while(c<4&&t[3-c]===3)c++;               // so many wheels are full
    for(let i=0;i<=Math.min(c,3);i++)P.turns[3-i]++;
    P.n=P.n===N?0:P.n+1;P.pushes=c;P.show(false,c)},
  show(still,c=0){const P=this,s=P.n?S[P.n-1]:null,t=s?dig(s):null,fast=still||calm();                 // the dark one has no numberP.tm.forEach(clearTimeout);P.tm=[];
    P.rot.forEach((g,i)=>{const dl=fast?0:(3-i)*190*(3-i<=c?1:0);g.style.transition=fast?'none':`transform .34s cubic-bezier(.5,0,.3,1.15) ${dl}ms`;g.style.transform=`rotate(${P.turns[i]*120}deg)`;
      const put=()=>{P.dg[i].textContent=t?t[i]:'';P.dg[i].setAttribute('class','ser c d'+(t?t[i]:1))};fast||P.dg[i].textContent===''?put():P.tm.push(setTimeout(put,dl+170))});
    for(let i=0;i<c;i++){const a=P.arrows[3-i],o={delay:fast?0:i*190+90,duration:900,easing:'ease-out'};
      $('path',a).animate([{stroke:'#cba6f7',strokeWidth:6,transform:'translateX(10px)'},{stroke:'#cba6f7',transform:'translateX(-7px)',offset:.35},{stroke:'#585b70',transform:'none'}],o);
      const x=$('text',a);if(x)x.animate([{opacity:1},{opacity:1,offset:.7},{opacity:0}],o)}
    P.sd.style.filter=P.n?'none':'drop-shadow(0 0 14px #cba6f7)';
    const p=P.ruler.clientWidth/N;P.mk.style.display=P.n?'':'none';if(P.n)P.mk.setAttribute('x',r2((P.n-.5)*p-Math.max(8,p*.95)/2));
    P.now.replaceChildren(...(s?[H('div',{class:'no'},s.n),H('div',{class:'nm'},s.name,H('span',{class:'zh',lang:'zh'},s.zh))]:[H('div',{class:'nm'},'The dark one',H('span',{class:'zh',lang:'zh'},'\u7384')),H('div',{class:'note'},'All four wheels were full. It starts again.')]))},
  toggle(){if(this.iv){this.stop();return}this.run.textContent='Stop';this.iv=setInterval(()=>this.next(),430);this.next()},
  stop(){clearInterval(this.iv);this.iv=0;this.run.textContent='Run'},
  leave(){this.stop()}});
function P2(r,a){return P(r,a).map(r2)}

/* ================================================================== 12 the tree bends into a wheel */
page({id:'bend',title:'Bend the tree until its ends meet',say:'Then look at it from above. The tree is a wheel.',
  more(s){const P=this,pic=$('.pic',s);P.stage=H('div',{class:'stage'});P.t=1;
    P.sl=H('input',{type:'range',min:0,max:1000,value:1000,'aria-label':'from the flat tree to the wheel',oninput:()=>{P.halt();P.t=P.sl.value/1000;P.frame()}});
    pic.append(H('div',{class:'bend'},P.stage,H('div',{class:'ctl'},H('span',{},'tree'),P.sl,H('span',{},'wheel'))))},
  draw(){const P=this,w=P.stage.clientWidth,h=P.stage.clientHeight,v=SVG(w,h);P.stage.replaceChildren(v);P.w=w;P.h=h;
    P.R=Math.min(w*.485,h*.47);P.L=Math.min(w*.95,h*2.6);P.Hf=Math.min(h*.72,P.L*.5);
    P.lk=[0,1,2,3].map(k=>THREE.map(d=>E('path',{fill:'none',class:'lk d'+d})));P.ln=[0,1,2,3].map(k=>THREE.map(d=>E('path',{class:'ln d'+d,'stroke-linejoin':'round'})));
    P.sd=E('g',{},seed(1,{glow:0}));P.sd.querySelector('circle').setAttribute('stroke-width',.05);v.append(E('g',{style:'opacity:.62'},P.lk),E('g',{},P.ln),P.sd);P.frame()},
  at(u,d,w,e){                                       // u along the tree (-.5 to .5), d the level, w how far it is bent, e how high the eye is
    const f=2*Math.PI*w,r=this.R*(d/4)*.97,len=lerp(this.L,2*Math.PI*r,w);let X,Z;
    if(w<1e-3){X=this.L*u;Z=0}else{const q=len/f;X=q*Math.sin(f*u);Z=q*(1-Math.cos(f*u))-r*w}
    return[X,-((.5-d/4)*this.Hf*Math.cos(e)-Z*Math.sin(e))]},
  frame(){const P=this,t=P.t,w=ease(clamp(0,t/.72,1)),e=ease(clamp(0,(t-.12)/.88,1))*Math.PI/2;
    // the eye steps back so that the whole tree stays in the picture
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let d=0;d<=4;d+=2)for(let i=0;i<=48;i++){const[x,y]=P.at(i/48-.5,d,w,e);if(d||i===24){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}
    const z=Math.min(1,P.w*.97/(x1-x0),P.h*.9/(y1-y0)),mx=(x0+x1)/2,my=(y0+y1)/2,big=P.R/520*z,B=(u,d)=>{const[x,y]=P.at(u,d,w,e);return[P.w/2+(x-mx)*z,P.h/2+(y-my)*z]},A=(u,d)=>B(u,d).map(r2).join(' '),thin=1-.4*Math.sin(Math.PI*t);
    const S0=B(0,0);
    LEVEL.forEach((l,k)=>{const acc=['','',''],bcc=['','',''],size=27/3**k/N,fl=[.34,.5,.66,.76][k],full=size*lerp(fl*(k?1:.9),.9,w),r=P.R*(k+1)/4*.97;
      const gap=lerp(full*.13,[24,15,9,4.2][k]*P.R/520/(2*Math.PI*r),w),step=Math.max(2,Math.ceil(size*130));
      l.forEach(g=>{const m=(g.from-1+g.to)/2/N-.5,pm=k?(Math.floor((g.from-1)/(27/3**(k-1)))+.5)*(27/3**(k-1))/N-.5:0;
        if(!k){const C=B(m,.95),h=(S0[1]+C[1])/2,q=(i,j)=>[lerp(i[0],j[0],w),lerp(i[1],j[1],w)],a=q([S0[0],h],[lerp(S0[0],C[0],.33),lerp(S0[1],C[1],.33)]),c=q([C[0],h],[lerp(S0[0],C[0],.67),lerp(S0[1],C[1],.67)]);
          acc[g.d-1]+=`M${S0.map(r2).join(' ')}C${a.map(r2).join(' ')} ${c.map(r2).join(' ')} ${C.map(r2).join(' ')}`}
        else{const n=[0,18,12,8][k];for(let i=0;i<=n;i++){const q=i/n,y=q*q*(3-2*q);acc[g.d-1]+=(i?'L':'M')+A(lerp(pm,m,y),lerp(k+.07,k+.93,q))}}
        for(const[a,L]of pieces(full,g.d,gap)){for(let i=0;i<=step;i++)bcc[g.d-1]+=(i?'L':'M')+A(m-full/2+a+L*i/step,k+1)}});
      [0,1,2].forEach(j=>{P.lk[k][j].setAttribute('d',acc[j]);P.lk[k][j].setAttribute('stroke-width',r2([5,3.2,2,1.2][k]*big));P.ln[k][j].setAttribute('d',bcc[j]);P.ln[k][j].setAttribute('stroke-width',r2(lerp([20,15,11,7.5][k],[24,20,16,12][k],w)*big*thin))})});
    P.sd.setAttribute('transform',`translate(${r2(S0[0])} ${r2(S0[1])}) scale(${r2(lerp(26,54,w)*big)})`);P.sl.value=Math.round(t*1000)},
  halt(){cancelAnimationFrame(this.raf);clearTimeout(this.to)},
  enter(dir){if(calm()||dir<0){return}const P=this;P.halt();P.t=0;P.frame();P.to=setTimeout(()=>{const t0=performance.now(),go=n=>{P.t=clamp(0,(n-t0)/4600,1);P.frame();if(P.t<1)P.raf=requestAnimationFrame(go)};P.raf=requestAnimationFrame(go)},900)},
  leave(){this.halt()}});

/* ================================================================== 13 the whole wheel */
function radial(r,a,str,fs,o={}){                    // words along a spoke, never upside down. r is where they begin, seen from the middle
  a=(a%360+360)%360;const left=a>0&&a<180,[x,y]=P(r,a);
  return E('text',{transform:`translate(${r2(x)} ${r2(y)}) rotate(${r2(left?a-90:a+90)})`,'text-anchor':left?'end':'start',dy:'.35em','font-size':r2(fs),...o},str)}
function curved(r,a,str,fs,o={}){                    // words along a ring, never upside down
  a=(a%360+360)%360;const up=a>90&&a<270,id='cu'+(++gid),q=Math.min(86,44/Math.max(.2,r/200)+20),R=up?r-fs*.34:r+fs*.34;
  return[E('path',{id,d:up?arc(R,a-q,a+q):back(R,a-q,a+q),fill:'none'}),E('text',{'font-size':r2(fs),'text-anchor':'middle',...o},E('textPath',{href:'#'+id,startOffset:'50%'},str))]}
function wheel(R,o={}){
  const u=rem(),g=E('g',{class:'wheel'}),small=o.small??R<395;
  const fN=small?R*.0385:clamp(11,R*.0265,17.5),fR=small?0:clamp(10.5,R*.0212,14),fI=small?0:clamp(10.5,R*.0218,14),ic=small?0:clamp(11,R*.027,18);
  const wN=Math.max(...S.map(s=>tw(s.name,fN)))+R*.012,wR=small?0:tw(`${WORD[1]} ${WORD[1]}`,fR,500)+R*.02,wK=small?0:fI*.9+ic*1.35+R*.012,wI=small?R*.02:fI*1.9;
  const in0=R-R*.012-wR-wK-wN-wI,s0=in0*.2,share=[.27,.215,.185,.13],b=[s0+in0*.005];share.forEach(x=>b.push(b[b.length-1]+x*in0));
  const sw=[.05,.042,.034,.03].map(x=>x*in0),rl=b.slice(1).map((x,k)=>x-sw[k]*.5-in0*.012),T0=E('g'),M=E('g'),A=E('g',{class:'rings'}),X=E('g',{class:'words'});
  LEVEL.forEach((l,k)=>l.forEach(q=>T0.append(E('path',{class:'tile','data-from':q.from,'data-to':q.to,d:tile(b[k],b[k+1],from(q.from),from(q.to+1)),stroke:'#1e1e2e','stroke-width':small?.7:1.5}))));
  S.forEach(s=>T0.append(E('path',{d:tile(b[4],R,from(s.n),from(s.n+1)),fill:s.n%2?'#242436':'#212131'})));
  g.append(T0,M,A,X);
  ringsOf(rl,sw,[.02,.016,.011,.0085].map(x=>x*in0),[.034,.026,.016,.0095].map(x=>x*in0)).forEach(l=>A.append(...l));
  const f1=Math.max(small?8.5:12,in0*.066);
  LEVEL[0].forEach((q,i)=>X.append(...curved((b[0]+rl[0]-sw[0]/2)/2,(from(q.from)+from(q.to+1))/2,cap(WORLD[i]),f1,{class:'ser'})));
  if(!small)[1,2].forEach(k=>LEVEL[k].forEach(q=>{const[x,y]=P((b[k]+rl[k]-sw[k]/2)/2,(from(q.from)+from(q.to+1))/2),f=Math.max(11.5,in0*(k===1?.06:.048));X.append(T(x,y+f*.35,q.d,{'text-anchor':'middle','font-size':r2(f),'font-weight':600,class:'c d'+q.d}))}));
  const rI=in0+wI/2,rN=in0+wI,rK=rN+wN+fI*.45,rR=rN+wN+wK;
  S.forEach(s=>{const a=midA(s.n),t=dig(s);
    if(!small){const[x,y]=P(rI,a);X.append(T(x,y+fI*.35,s.n,{'text-anchor':'middle','font-size':r2(fI),class:'num',style:'fill:var(--sub0)','data-n':s.n}))}
    X.append(radial(rN,a,s.name,fN,{class:'name','data-n':s.n}));
    if(small)return;
    const[x,y]=P(rK,a),[X1,Y1]=P(rK+fI*.5+ic*.68,a);X.append(T(x,y+fI*.35,s.k,{'text-anchor':'middle','font-size':r2(fI),style:'fill:var(--sub1)'}),icon(s.element,X1,Y1,ic));
    const w2=[t[2],t[3]],e=radial(rR,a,'',fR,{class:'rank','font-weight':500,'data-n':s.n});[0,1].forEach((j,i)=>e.append(E('tspan',{class:'c d'+w2[j]},(i?' ':'')+s.rank[j])));X.append(e)});
  g.append(E('circle',{r:r2(R),fill:'none',stroke:'#585b70','stroke-width':1.5}),seed(s0*.93,{glow:0}));
  return{g,M,A,T0,b,R,in0,rN}}
const sigmaCard=(el)=>{                               // one spoke, read from the inside out
  const s=S[sel-1],t=dig(s),pl=place(s),u=rem(),ph=root.classList.contains('phone'),W=ph?u*4.4:root.classList.contains('wide')?u*9.3:u*6.9,hh=u*(ph?.62:.8);
  el.replaceChildren(H('div',{class:'top'},H('div',{class:'no'},s.n),H('div',{class:'nm'},s.name,H('span',{class:'zh',lang:'zh'},s.zh))),
    H('div',{class:'rows'},t.map((d,i)=>H('div',{class:'row d'+d},SVG(W,hh,bar(0,0,W,hh,d,{g:W*.1})),H('b',{},d),H('span',{},i?pl[i]:pl[0]+', '+ORD[d]+' '+LV[0])))),
    H('div',{class:'facts'},H('div',{},when(s),H('span',{class:'half'},'nine half days')),H('div',{},iconSvg(s.element,u*1.25),H('span',{},`${s.k}, ${s.element}`)),H('div',{},H('b',{class:'c d'+t[2],style:'font-weight:600'},s.rank[0]),H('b',{class:'c d'+t[3],style:'font-weight:600'},s.rank[1]))))};
page({id:'wheel',title:'The whole wheel',say:'It starts at the bottom and runs like a clock. Point at a piece to read it, from the inside out.',cls:'side',live:true,pre(){sigmaCard(this.card)},
  more(s){this.card=H('div',{class:'card','aria-live':'polite'});s.append(this.card,H('p',{class:'note foot'},'In the old wheel every piece also says: nine verses, the day, the star, the season.'))},
  draw(pic,w,h){const P=this,R=Math.min(w,h)/2-3,v=SVG(w,h),q=wheel(R),cx=w/2,cy=h/2;
    q.g.setAttribute('transform',`translate(${r2(cx)} ${r2(cy)})`);v.append(q.g);pic.append(v);P.q=q;P.mark=E('path',{fill:'#cdd6f41f',stroke:'#cdd6f4','stroke-width':1.4,'stroke-linejoin':'round'});q.M.append(P.mark);P.show();
    const pick=e=>{const r=v.getBoundingClientRect(),x=e.clientX-r.left-cx,y=e.clientY-r.top-cy,d=Math.hypot(x,y);if(d>R*1.02||d<q.b[0]*.7)return;choose(Math.floor(((Math.atan2(-x,y)/RAD+360)%360)/STEP)+1)};
    v.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')pick(e)});v.addEventListener('click',pick)},
  show(){const q=this.q;if(!q)return;this.mark.setAttribute('d',tile(q.b[4],q.R,from(sel),from(sel+1)));
    $$('.sel',q.g).forEach(e=>e.classList.remove('sel'));$$(`[data-n="${sel}"]`,q.g).forEach(e=>e.classList.add('sel'));
    [...$$('.ln',q.A),...$$('.tile',q.T0)].forEach(e=>{if(+e.dataset.from<=sel&&+e.dataset.to>=sel)e.classList.add('sel')})},
  onSel(){sigmaCard(this.card);this.show()},step:1});
