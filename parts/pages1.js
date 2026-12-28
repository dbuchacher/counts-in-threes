/* ================================================================== 1 cover */
page({id:'cover',title:'A book that counts in threes',cls:'cover',
  build(s){s.append(H('div',{},H('h1',{},this.title),
      H('p',{class:'sub'},'An old Chinese tree and an old Chinese wheel, drawn again in plain English.'),
      H('p',{class:'facts'},'Written about 2 BC. Printed in 1626.'),
      H('p',{class:'hint'},'Turn the page: arrow keys, space, click or swipe.')),H('div',{class:'pic'}))},
  draw(pic,w,h){
    const R=Math.min(w,h)*.49,g=E('g',{transform:`translate(${r2(w/2)} ${r2(h/2)})`}),q=[.27,.47,.67,.87].map(x=>x*R);
    ringsOf(q,[.115,.115,.115,.115].map(x=>x*R),[.022,.016,.011,.0075].map(x=>x*R),[.034,.024,.016,.009].map(x=>x*R),'bloom')
      .forEach((l,k)=>l.forEach(p=>{p.style.setProperty('--k',k);g.append(p)}));
    g.append(seed(R*.125));pic.append(SVG(w,h,g))}});

/* ================================================================== 2 three kinds of line */
page({id:'lines',title:'Three kinds of line',say:'Count the pieces: one, two, three. With these three the whole book counts. It has no zero.',
  draw(pic,w,h){
    const v=SVG(w,h),ph=w<520,row=Math.min(h/3.15,ph?170:270),bh=clamp(20,row*.3,72),fs=bh*1.95,lab=ph?rem()*1.05:rem()*1.3,low=w<1000;
    const dw=Math.max(...THREE.map(d=>tw(d,fs,600,'Book Serif'))),lw=low?0:tw(PCS[3],lab,500)+bh*.7,bw=Math.min(w-dw-bh*.9-lw-(ph?0:20),1050),x0=(w-(dw+bh*.8+bw+lw))/2,y0=(h-row*3)/2;
    THREE.forEach((d,j)=>{const y=y0+row*(j+.5),x=x0+dw+bh*.8,b=bar(x,y-bh/2,bw,bh,d,{g:bw*.085,rx:bh*.16});
      $$('rect',b).forEach((r,i)=>{r.classList.add('slip');r.style.setProperty('--dx',r2((j/2-i)*bw*.085)+'px')});
      v.append(b,T(x0+dw/2,y+fs*.35,d,{class:'c ser d'+d,'font-size':r2(fs),'text-anchor':'middle'}),...
        low?[E('text',{x:r2(x),y:r2(y+bh/2+lab*1.5),'font-size':r2(lab)},E('tspan',{class:'c d'+d,'font-weight':500},PCS[d]),E('tspan',{style:'fill:var(--sub0)'},', '+GAPS[d]))]
          :[T(x+bw+bh*.7,y-lab*.1,PCS[d],{'font-size':r2(lab),'font-weight':500,class:'c d'+d}),T(x+bw+bh*.7,y+lab*1.15,GAPS[d],{'font-size':r2(lab*.8),style:'fill:var(--sub0)'})])});
    pic.append(v)}});

/* ================================================================== 3 low, middle, high */
// the three signs, drawn as strokes in a box of 100: first the part that is the line, then the part that is the mark
const STROKES=[['M8 17H92','M47 23.5V95M54.5 40L77 56'],['M16 30H84V66H16Z','M50 4V97'],['M8 86H92','M46 79.5V7M52.5 43H80']];
const MARK=['a mark below the line','a line through the middle','a mark above the line'];
const glyph3=(d,x,y,s)=>E('g',{class:'d'+d,transform:`translate(${r2(x)} ${r2(y)}) scale(${r2(s/100)})`,fill:'none','stroke-width':8.6,'stroke-linejoin':'round'},
  E('path',{d:STROKES[d-1][0],stroke:'#cdd6f4',pathLength:1,class:'link',style:`--i:${d*3-3};--st:.12s`}),E('path',{d:STROKES[d-1][1],style:`stroke:var(--c);--i:${d*3-1};--st:.12s`,pathLength:1,class:'link'}));
page({id:'words3',title:`${cap(WORD[0])}, ${WORD[1]}, ${WORD[2]}`,say:'The book has a word for each of the three. And each word is a small picture.',
  draw(pic,w,h){
    const v=SVG(w,h),u=rem(),rows=w<520;
    THREE.forEach((d,j)=>{
      if(rows){const rh=h/3,q=Math.min(rh*.66,w*.36),y=rh*j+rh/2,x=q+u*1.4;
        v.append(glyph3(d,u*.4,y-q/2,q),T(x,y-u*1.05,WORD[j],{class:'c ser d'+d,'font-size':u*2}),lines(x,y+u*.35,wrap(MARK[j],w-x-4,u),u,{class:'dimt'}),
          bar(x,y+u*1.55,u*5.2,u*.62,d),T(x+u*6.1,y+u*2.12,d,{class:'c d'+d,'font-size':u*1.5,'font-weight':600}));return}
      const W=Math.min(w,1560),c=W/3,x=(w-W)/2+c*(j+.5),q=Math.min(c*.66,h*.38,390),H0=q+u*11,y=(h-H0)/2;
      v.append(glyph3(d,x-q/2,y,q),T(x,y+q+u*3.5,WORD[j],{class:'c ser d'+d,'font-size':u*3,'text-anchor':'middle'}),
        lines(x,y+q+u*5.75,wrap(MARK[j],c-u,u*1.12),u*1.12,{'text-anchor':'middle'}),
        bar(x-u*5.1,y+q+u*8.8,u*7.6,u*.95,d),T(x+u*4.3,y+q+u*10.1,d,{class:'c d'+d,'font-size':u*2.3,'font-weight':600,'text-anchor':'middle'}))});
    pic.append(v)}});

/* ================================================================== 4 the dark seed */
const DARK=[['In heaven','it is what no one sees.'],['On earth','it is what has no shape.'],['In people','it is what is in the heart.']];
const seedAt=(w,h)=>{const ph=w<520;return{x:w/2,y:h*(ph?.29:.37),r:Math.min(w*(ph?.24:.2),h*(ph?.17:.225))}};
page({id:'seed',title:'One dark seed',say:'The book calls it <i>xuan</i>: the dark one, the mystery.',
  draw(pic,w,h){
    const v=SVG(w,h),u=rem(),p=seedAt(w,h),ph=w<520,g=E('g',{transform:`translate(${r2(p.x)} ${r2(p.y)})`},seed(p.r,{glow:2.3}));v.append(g);
    g.classList.add('pulse');const W=Math.min(w,1500),fs=Math.min(u*(ph?1.12:1.32),(ph?99:1)*(W/3-u*.8)/Math.max(...DARK.map(x=>tw(x[1],1))));
    DARK.forEach(([a,b],i)=>{const x=ph?w/2:(w-W)/2+W/3*(i+.5),y=ph?h*.58+i*u*3.9:h*.76;
      v.append(E('g',{class:'show',style:`--i:${i};--st:.25s`},T(x,y,a,{'text-anchor':'middle','font-size':r2(fs*1.18),class:'ser'}),
        lines(x,y+fs*1.55,wrap(b,W/(ph?1:3)-u*.6,fs),fs,{'text-anchor':'middle',style:'fill:var(--sub1)'})))});
    pic.append(v)}});

/* ================================================================== the tree */
// H: the seed is on top and the tree grows down, V (narrow windows): the seed is on the left and it grows to the right
function tree(w,h,o){
  const V=o.V??w/h<.95,u=rem(),depth=o.depth,v=SVG(w,h),by=new Map(),K=[0,1,2,3];v.classList.add('tree');
  const L0=E('g',{class:'links',fill:'none'}),B0=E('g',{class:'bars'}),X0=E('g',{class:'words'});
  const geo=o.geo(w,h,V,u),{p,start,pos,bw,bh,lw,off,root:rt}=geo;
  const at=n=>start+(n-.5)*p;                                   // the middle of place n, along the tree
  const node=(k,g)=>{const c=(at(g.from)+at(g.to))/2;return V?{x:pos[k+1],y:c}:{x:c,y:pos[k+1]}};
  K.slice(0,depth).forEach(k=>LEVEL[k].forEach((g,i)=>{
    const q=node(k,g),par=k?by.get(g.key.slice(0,-1)):null,fresh=k===o.fresh;
    const a=V?[k?par.x+bw[k-1]/2+off:rt.x+rt.r,k?par.y:rt.y]:[k?par.x:rt.x,k?par.y+bh[k-1]/2+off:rt.y+rt.r],b=V?[q.x-bw[k]/2-off,q.y]:[q.x,q.y-bh[k]/2-off];
    const m=V?(a[0]+b[0])/2:(a[1]+b[1])/2,d=V?`M${r2(a[0])} ${r2(a[1])}C${r2(m)} ${r2(a[1])} ${r2(m)} ${r2(b[1])} ${r2(b[0])} ${r2(b[1])}`:`M${r2(a[0])} ${r2(a[1])}C${r2(a[0])} ${r2(m)} ${r2(b[0])} ${r2(m)} ${r2(b[0])} ${r2(b[1])}`;
    const st=`--i:${i};--st:${[.1,.045,.022,.0085][k]}s`,l=E('path',{d,class:'lk d'+g.d+(fresh?' link':''),'stroke-width':r2(lw[k]),pathLength:1,style:st});
    const B=bw[k]<34&&!V?tiny(q.x-bw[k]/2,q.y-bh[k]/2,bw[k],Math.max(3,bh[k]),g.d,bw[k]*.15):bar(q.x-bw[k]/2,q.y-bh[k]/2,bw[k],bh[k],g.d,{g:Math.max(2,Math.min(bw[k]*.12,bh[k]*1.3))});
    B.classList.add('nodeln');if(fresh){B.classList.add('pop');B.setAttribute('style',st)}
    B.setAttribute('data-key',g.key);L0.append(l);B0.append(B);by.set(g.key,{...q,l,B,g})}));
  // names of the three worlds on the first three branches
  LEVEL[0].forEach((g,i)=>{if(!depth||o.bare)return;const q=by.get(g.key),fs=u*(geo.wfs||1.25);
    X0.append(E('g',{class:o.fresh===0?'show':null,style:`--i:${i};--st:.1s`},V?T(q.x-bw[0]/2,q.y-bh[0]/2-fs*.55,cap(WORLD[i]),{'font-size':r2(fs),class:'ser'})
      :T(q.x+u*(i?.7:-.7),q.y-bh[0]/2-fs*.62,cap(WORLD[i]),{'font-size':r2(fs),class:'ser','text-anchor':i?'start':'end'})))});
  const sd=E('g',{transform:`translate(${r2(rt.x)} ${r2(rt.y)})`},E('g',{class:'sd'},seed(rt.r)));
  v.append(L0,B0,X0,sd);
  return{v,V,by,at,geo,root:rt,X0}}

/* the counts beside the tree: 1 3 9 27 81 */
function ladder(t,w,h,depth,fresh){
  const u=rem(),{V,geo}=t,all=[1,...COUNT];
  // small dots where the next branches will grow
  for(let k=depth;k<4;k++)for(const g of LEVEL[k]){const c=(t.at(g.from)+t.at(g.to))/2,p=geo.pos[k+1];t.v.prepend(E('circle',{cx:r2(V?p:c),cy:r2(V?c:p),r:r2([4,3.2,2.4,1.8][k]*(w<520?.7:1)),fill:'#3f4157'}))}
  all.forEach((c,k)=>{const on=k<=depth,now=k===fresh+1,name=k?LVS[k-1]:'seed';
    if(V){const x=k?geo.pos[k]:geo.root.x+u*.1,f=u*(w<520?1.3:1.75);
      t.X0.append(T(x,f*.86,c,{'text-anchor':'middle','font-size':r2(f),class:'ser',style:`fill:${now?'var(--mauve)':on?'var(--text)':'#6c7086'}`}));
      if(on)t.X0.append(T(x,f*.86+Math.max(13,u*.72)*1.25,name,{'text-anchor':'middle','font-size':r2(Math.max(13,u*.72)),style:`fill:${now?'var(--mauve)':'var(--sub0)'}`}))}
    else{const y=k?geo.pos[k]:geo.root.y,f=u*1.9;
      t.X0.append(T(w,y+f*.34,c,{'text-anchor':'end','font-size':r2(f),class:'ser',style:`fill:${now?'var(--mauve)':on?'var(--text)':'#6c7086'}`}));
      if(on)t.X0.append(T(0,y+u*.3,name,{'font-size':r2(Math.max(13,u*.88)),style:`fill:${now?'var(--mauve)':'var(--sub0)'}`}))}})}

const bigTree=(w,h,V,u)=>{                                      // one shape for the pages 5 to 8, so it grows on the spot
  if(V){const ph=w<520,top=u*(ph?3:3.6),p=(h-top-4)/N,f=ph?[.055,.225,.46,.68,.905]:[.055,.225,.455,.68,.9];
    return{p,start:top,pos:f.map(x=>x*w),bw:[w*.15,w*.135,w*.115,w*.1],bh:[p*2.1,p*1.3,p*.82,p*.46],lw:[p*.75,p*.45,p*.27,p*.16],off:w*.012,root:{x:w*(ph?.06:.055),y:top+p*N/2,r:w*(ph?.045:.038)},wfs:ph?1:1.2}}
  const gut=u*5.9,p=(w-2*gut)/N,s=clamp(.6,h/1130,1.1);
  return{p,start:gut,pos:[.055,.27,.51,.735,.935].map(y=>y*h),bw:[Math.min(p*27*.36,250),Math.min(p*9*.54,140),Math.min(p*3*.7,60),p*.78],bh:[24*s,17*s,12*s,8*s],lw:[8*s,5*s,3*s,1.8*s],off:7*s,root:{x:w/2,y:h*.05,r:28*s}}};
[['The seed splits into three',`${WORLD.map((x,i)=>i?x:cap(x)).join(', ').replace(/, (\w+)$/,' and $1')}. The book calls them regions.`],
 ['Each one splits into three',`Now there are ${COUNT[1]}. The book calls them provinces.`],
 ['And each of those again',`Now there are ${COUNT[2]}. The book calls them departments.`],
 ['And one more time',`Now there are ${COUNT[3]}. The book calls them families. The tree is full.`]].forEach(([title,say],k)=>
  page({id:'tree'+COUNT[k],title,say,
    draw(pic,w,h){const t=tree(w,h,{depth:k+1,fresh:k,geo:bigTree});ladder(t,w,h,k+1,k);pic.append(t.v);this.t=t;this.wh=[w,h]},
    enter(dir){if(k||dir<=0||calm())return;                    // the big seed of the page before moves to its place
      const a=seedAt(...this.wh),b=this.t.root;$('.sd',this.t.v).animate([{transform:`translate(${a.x-b.x}px,${a.y-b.y}px) scale(${a.r/b.r})`},{transform:'none'}],{duration:760,easing:'cubic-bezier(.6,0,.25,1)',fill:'backwards',delay:120})}}));

/* ================================================================== 9 all the names */
const nameTree=(w,h,V,u)=>{
  const names=S.map(s=>s.name);
  if(V){const ph=w<520,p=ph?17.5:h/N,fs=ph?14:Math.min(p*.94,u*.8,14.5),nx=w-Math.max(...names.map(x=>tw(x,fs,600)))-(ph?3:w*.07),sx=nx-fs*2,W=sx-w*.012;
    return{p,start:0,pos:[.06,.24,.51,.74,.925].map(x=>x*W),bw:[.2,.17,.14,.125].map(x=>x*W),bh:[Math.min(p*1.5,20),p*.95,p*.6,p*.38],lw:[p*.5,p*.32,p*.2,p*.12],off:w*.01,
      root:{x:W*.06,y:p*N/2,r:W*.05},fs,wfs:ph?.95:1.15,sx,nx}}
  const gut=u*.4,p=(w-2*gut)/N,fs=Math.min(p*.8,17.5),nl=Math.max(...names.map(x=>tw(x,fs)))+4,s=clamp(.6,h/900,1.05),sh=Math.round(p*.92/4)*4,L=h-nl-fs*1.5-sh-24*s;
  return{p,start:gut,pos:[.06,.33,.59,.81,1].map(y=>y*(L-4)),bw:[Math.min(p*27*.3,210),Math.min(p*9*.46,110),Math.min(p*3*.66,52),p*.72],bh:[20*s,14*s,10*s,7*s],lw:[7*s,4.4*s,2.6*s,1.6*s],off:6*s,root:{x:w/2,y:26*s,r:24*s},fs,sh,sy:L+14*s,ny:h-nl,wfs:1.15}};
page({id:'names',title:'Every family has a name',cls:'named',live:true,
  say:'<q>Region, province, department, family: 81 places, drawn low, middle and high, to show the whole world.</q>'.replace('81',N),
  more(s){const pic=$('.pic',s);pic.classList.add('names');pic.append(H('div',{class:'scroll'}),H('div',{class:'strip'}))},
  draw(pic,w,h,sec,self){
    const box=$('.scroll',pic),st=$('.strip',pic);this.fill(st);
    const bw=box.clientWidth,ph=bw<520,V=pic.clientWidth/pic.clientHeight<.95,bh=ph?17.5*N+8:box.clientHeight;
    const kept=box.scrollTop;box.replaceChildren();const t=tree(bw,bh,{depth:4,V,geo:nameTree}),g=t.geo,X=t.X0,sg=E('g',{class:'signs'});
    this.mark=E('rect',{rx:5,style:'fill:#45475a'});t.v.prepend(this.mark);
    S.forEach(s=>{const c=t.at(s.n);
      if(V){X.append(T(g.nx-6,c+g.fs*.35,s.n,{'text-anchor':'end','font-size':r2(g.fs*.92),class:'num',style:'fill:var(--sub0)','data-n':s.n}),T(g.nx,c+g.fs*.35,s.name,{'font-size':r2(g.fs),class:'name','data-n':s.n}))}
      else{const W=Math.round(g.p*.74);sg.append(sign(s.n,c-W/2,g.sy,W,g.sh,true));const nf=Math.min(g.p*.62,14.5);
        X.append(T(c,g.sy+g.sh+nf*1.25,s.n,{'text-anchor':'middle','font-size':r2(nf),class:'num',style:'fill:var(--sub0)','data-n':s.n}),
          E('text',{transform:`translate(${r2(c)} ${r2(g.ny)}) rotate(90)`,dy:'.34em','font-size':r2(g.fs),class:'name','data-n':s.n},s.name))}});
    t.v.append(sg);box.append(t.v);box.scrollTop=kept;this.t=t;this.V=V;this.show();
    const pick=e=>{const r=t.v.getBoundingClientRect(),q=V?e.clientY-r.top:e.clientX-r.left;choose(clamp(1,Math.ceil((q-g.start)/g.p),N))};
    t.v.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')pick(e)});t.v.addEventListener('click',pick)},
  fill(st){const s=S[sel-1];st.replaceChildren(H('div',{class:'sg'},signSvg(sel,rem()*3.4,rem()*3)),H('div',{class:'no'},s.n),
      H('div',{},H('div',{class:'nm'},s.name,H('span',{class:'zh',lang:'zh'},s.zh)),H('small',{},root.classList.contains('phone')?`${cap(s.world)}, ${when(s)}`:place(s).join(', '))),
      H('div',{class:'dg'},dig(s).map(d=>H('span',{class:'c d'+d},d))))},
  show(){const t=this.t;if(!t)return;const s=S[sel-1],g=t.geo;
    $$('.sel',t.v).forEach(e=>e.classList.remove('sel'));
    for(let k=1;k<=4;k++){const q=t.by.get(dig(s).slice(0,k).join(''));q.l.classList.add('sel');q.B.classList.add('sel')}
    $$(`text[data-n="${sel}"]`,t.v).forEach(e=>e.classList.add('sel'));
    const c=t.at(sel),m=this.mark;if(this.V){m.setAttribute('x',r2(g.sx));m.setAttribute('width',r2(t.v.clientWidth-g.sx));m.setAttribute('y',r2(c-g.p/2-1));m.setAttribute('height',r2(g.p+2))}
    else{m.setAttribute('x',r2(c-g.p/2-1.5));m.setAttribute('width',r2(g.p+3));m.setAttribute('y',r2(g.sy-7));m.setAttribute('height',r2(t.v.clientHeight-g.sy+7))}},
  onSel(){this.fill($('.strip',this.el));this.show();
    const b=$('.scroll',this.el);if(b.scrollHeight>b.clientHeight+4&&this.byKey){const y=this.t.at(sel);if(y<b.scrollTop+40||y>b.scrollTop+b.clientHeight-40)b.scrollTop=y-b.clientHeight/2}},
  enter(){const b=$('.scroll',this.el);if(b.scrollHeight>b.clientHeight+4)b.scrollTop=this.t.at(sel)-b.clientHeight/2},
  step:1});

/* ================================================================== 10 set the four lines */
// a sign is light or dark: count its lines with one gap
const HOWMANY=['no line','one line','two lines','three lines','four lines'];
const lamp=on=>E('svg',{viewBox:'0 0 24 24','aria-hidden':'true'},on?E('g',{fill:'none',stroke:'#f5e0dc','stroke-width':2,'stroke-linecap':'round'},E('circle',{cx:12,cy:12,r:4.9,fill:'#f5e0dc',stroke:'none'}),[...Array(8)].map((_,i)=>{const a=i*Math.PI/4,c=Math.cos(a),q=Math.sin(a);return E('path',{d:`M${r2(12+c*8)} ${r2(12+q*8)}L${r2(12+c*10.8)} ${r2(12+q*10.8)}`})}))
  :E('path',{transform:'translate(11.4 12.2) scale(.66)',d:'M7 -14A15.5 15.5 0 1 0 14.5 7.5A12.5 12.5 0 0 1 7 -14Z',fill:'#b4befe'}));
page({id:'set',title:'Set the four lines',say:'Four lines make one sign. Each line adds a number. Tap a line and watch.',
  more(s){
    const P=this,pic=$('.pic',s),g=H('div',{class:'grid'},H('span'),THREE.map(d=>H('span',{class:'hd c d'+d},H('b',{},d),GAPS[d])));P.lb=[];P.vb=[];
    VAL.forEach((v,i)=>{const b=H('button',{class:'lnb',type:'button',onclick:()=>P.put(i,dig(S[sel-1])[i]%3+1)});P.lb.push(b);
      const c=THREE.map(d=>H('button',{class:'v d'+d+(v[d]?'':' none'),type:'button',onclick:()=>P.put(i,d)},v[d]||'nothing'));P.vb.push(c);g.append(b,...c)});
    P.res=H('div',{class:'res','aria-live':'polite'});pic.append(H('div',{class:'setter'},g,P.res))},
  put(i,d){const t=dig(S[sel-1]);t[i]=d;const want=t.reduce((a,x,j)=>a+VAL[j][x],0);choose(want)},
  draw(pic,w){const u=rem();const big=root.classList.contains('wide');this.bw=w<520?w*.33:Math.min(w*.4,u*(big?25:20));this.bh=w<520?u*1.15:u*(big?2.15:1.75);this.onSel()},
  onSel(){const s=S[sel-1],t=dig(s),side=['top line','second line','third line','bottom line'];
    this.lb.forEach((b,i)=>{b.replaceChildren(SVG(this.bw,this.bh,bar(0,0,this.bw,this.bh,t[i],{g:this.bw*.095,rx:this.bh*.18})));b.setAttribute('aria-label',`${side[i]}, ${GAPS[t[i]]}, press to change`)});
    this.vb.forEach((c,i)=>THREE.forEach((d,j)=>{c[j].setAttribute('aria-pressed',d===t[i]);c[j].setAttribute('aria-label',`${side[i]}, ${GAPS[d]}, adds ${VAL[i][d]||'nothing'}`)}));
    const add=t.map((d,i)=>[d,VAL[i][d]]).filter(x=>x[1]),mid=t.filter(d=>d===2).length,on=mid%2===0;
    this.res.replaceChildren(H('div',{class:'add'},add.flatMap(([d,x],i)=>[i?H('span',{},'+'):null,H('b',{class:'c d'+d,style:'font-weight:600'},x)])),
      H('div',{class:'no'},s.n),H('div',{class:'nm'},s.name,H('span',{class:'zh',lang:'zh'},s.zh)),
      H('div',{class:'dg'},t.map(d=>H('span',{class:'c d'+d},d))),
      H('div',{class:'lamp'},lamp(on),H('b',{},on?'light':'dark'),H('span',{},HOWMANY[mid]+' with one gap')),
      H('p',{class:'note'},'Light or dark? Count the lines with one gap. None, two or four: light. One or three: dark.'))},
  step:1});
