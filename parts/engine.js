/* ------------------------------------------------------------------ the book: turning pages */
const book=$('#book'), TOTAL=pages.length, edges=['l','r'].map(c=>H('div',{class:'edge '+c}));
let cur=-1, turning=null;
pages.forEach(p=>book.append(p.el));book.append(...edges);
const NUM=$('#num'), DOTS=$('#dots'), PREV=$('#prev'), NEXT=$('#next');
pages.forEach((p,i)=>DOTS.append(H('button',{type:'button','aria-label':`Page ${i+1}: ${p.title}`,title:`${i+1}. ${p.title}`,onclick:()=>go(i)},H('i'))));

function mode(){const w=innerWidth,h=innerHeight,m=w<560?'phone':w/h<.95?'tall':w/h<1.35?'mid':'wide';
  for(const x of['phone','tall','mid','wide'])root.classList.toggle(x,x===m)}
function draw(p){if(!p.dirty||!p.draw)return;const pic=$('.pic',p.el);p.dirty=false;
  if(p.more)$$(':scope>svg',pic).forEach(c=>pic.removeChild(c));else pic.replaceChildren();
  if(p.pre)p.pre();p.draw(pic,pic.clientWidth,pic.clientHeight,p.el,p)}
function finish(){if(!turning)return;const t=turning;turning=null;t.a.forEach(a=>a.cancel());t.done()}
function go(i,o={}){
  i=clamp(0,i,TOTAL-1);if(i===cur)return;finish();
  const old=pages[cur],p=pages[i],dir=Math.sign(i-cur),fast=o.still||calm()||!old;
  if(old&&old.leave)old.leave();
  if(!root.classList.contains('phone')){root.style.setProperty('--left',i+'px');root.style.setProperty('--right',(TOTAL-1-i)+'px')}
  cur=i;draw(p);p.el.classList.add('on');
  $$('button',DOTS).forEach((b,k)=>k===i?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  NUM.textContent=`${i+1} / ${TOTAL}`;PREV.disabled=i===0;NEXT.disabled=i===TOTAL-1;
  if(location.hash!=='#'+(i+1))history.replaceState(null,'','#'+(i+1));
  const grow=!o.quick&&!calm()&&dir>=0,ms=o.quick?150:520;
  p.el.classList.remove('grow');if(grow){p.el.style.setProperty('--w',fast?'.1s':'.3s');void p.el.offsetWidth;p.el.classList.add('grow')}
  if(p.enter)p.enter(fast?1:dir);
  const rest=()=>{pages.forEach((q,k)=>{if(k!==cur)q.el.classList.remove('on','grow');q.el.style.zIndex='';q.el.style.willChange='';q.el.style.boxShadow=''});ahead()};
  if(fast){rest();return}
  const leaf=(dir>0?old:p).el,under=(dir>0?p:old).el,ez='cubic-bezier(.45,.03,.45,.98)',k=[{transform:'rotateY(0deg)'},{transform:'rotateY(-93deg)'}],s=[{'--shade':0},{'--shade':.75}],d=[{'--shade':.55},{'--shade':0}];
  leaf.style.zIndex=3;under.style.zIndex=1;leaf.style.willChange='transform';leaf.style.boxShadow='0 0 60px #000a';
  if(dir<0){k.reverse();s.reverse();d.reverse()}
  const opt={duration:ms,easing:ez,fill:'both'},a=[leaf.animate(k,opt),leaf.animate(s,opt),under.animate(d,opt)];
  const t=turning={a,done:rest};a[0].finished.then(()=>{if(turning===t){turning=null;a.forEach(x=>x.cancel());rest()}},()=>{})}
let idle=0;
function ahead(){clearTimeout(idle);idle=setTimeout(()=>{for(const i of[cur+1,cur-1])if(pages[i]&&pages[i].dirty)draw(pages[i])},700)}
const next=o=>go(cur+1,o), prev=o=>go(cur-1,o);

/* the chosen sign, for the pages that show it */
heard.add(()=>pages.forEach(p=>{if(p.onSel&&!p.dirty)p.onSel()}));

/* keys, clicks, swipes */
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;const z=$('#zoom');
  if(z.classList.contains('on')){if(['Escape','Enter',' '].includes(e.key)){z.classList.remove('on');e.preventDefault()}return}
  const t=e.target,range=t.matches&&t.matches('input[type=range]'),btn=t.closest&&t.closest('button'),p=pages[cur],o={quick:e.repeat};
  const k=e.key;
  if(k==='ArrowRight'&&!range||k==='PageDown'){next(o);e.preventDefault()}
  else if(k==='ArrowLeft'&&!range||k==='PageUp'){prev(o);e.preventDefault()}
  else if(k===' '&&!btn){e.shiftKey?prev(o):next(o);e.preventDefault()}
  else if(k==='Home'&&!range){go(0);e.preventDefault()}
  else if(k==='End'&&!range){go(TOTAL-1);e.preventDefault()}
  else if((k==='ArrowUp'||k==='ArrowDown')&&!range){const d=k==='ArrowDown'?1:-1;
    if(p.step){p.byKey=true;choose(sel+d);p.byKey=false;e.preventDefault()}else if(p.onStep){p.onStep(d);e.preventDefault()}}});
let swiped=0;
book.addEventListener('click',e=>{
  if(Date.now()-swiped<400||e.target.closest('button,a,input,.live svg,[data-noflip],.strip'))return;
  if(String(getSelection()))return;
  const r=book.getBoundingClientRect();(e.clientX-r.left)<r.width*.3?prev():next()});
let ts=null;
book.addEventListener('touchstart',e=>{ts=e.touches.length===1&&!e.target.closest('input')?{x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()}:null},{passive:true});
book.addEventListener('touchend',e=>{if(!ts)return;const q=e.changedTouches[0],dx=q.clientX-ts.x,dy=q.clientY-ts.y,dt=Date.now()-ts.t;ts=null;
  if(Math.abs(dx)>45&&Math.abs(dx)>1.6*Math.abs(dy)&&dt<700&&!(window.visualViewport&&visualViewport.scale>1.05)){swiped=Date.now();dx<0?next():prev()}},{passive:true});
PREV.onclick=()=>prev();NEXT.onclick=()=>next();
$('#zoom').onclick=e=>e.currentTarget.classList.remove('on');
addEventListener('hashchange',()=>{const n=parseInt(location.hash.slice(1),10);if(n)go(n-1)});
let rs=0,last='';
addEventListener('resize',()=>{const k=innerWidth+'x'+innerHeight;if(k===last)return;last=k;clearTimeout(rs);rs=setTimeout(()=>{finish();mode();pages.forEach(p=>{p.dirty=true});pages[cur].el.classList.remove('grow');draw(pages[cur]);ahead()},90)});
const start=()=>{mode();last=innerWidth+'x'+innerHeight;go((parseInt(location.hash.slice(1),10)||1)-1,{still:true})};
start();
// the letters are inside this file too, but they need a moment: then measure and draw once more
Promise.all(['400 20px "Book Sans"','500 20px "Book Sans"','600 20px "Book Sans"','600 20px "Book Serif"','500 20px "Book Han"'].map(f=>document.fonts.load(f,'A81\u7384'))).then(()=>{
  pages.forEach(p=>{p.dirty=true});draw(pages[cur]);if(pages[cur].enter)pages[cur].enter(1)});
// a handle for tests: book.go(12), book.choose(41)
window.book={S,pages,go,choose,get cur(){return cur},get sel(){return sel},wheel,STEP};
