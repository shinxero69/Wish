/* Wishora motion layer: decoration only. Pages work without it. */
(()=>{const me=document.currentScript,d=document,opt=me.dataset;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const load=f=>new Promise((ok,no)=>{const s=d.createElement('script');s.src=new URL('vendor/'+f,me.src).href;s.onload=ok;s.onerror=no;d.head.append(s)});
const css=d.createElement('style');css.textContent=`h1,h2{text-wrap:balance}p{text-wrap:pretty}
#wfx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:6;opacity:.55}
#wfl{position:fixed;inset:-20%;pointer-events:none;z-index:6;mix-blend-mode:soft-light;background:radial-gradient(35% 30% at 25% 30%,#ff7aa2aa,transparent 70%),radial-gradient(30% 35% at 78% 68%,#ffc36baa,transparent 70%);animation:wfl 16s ease-in-out infinite alternate}
@keyframes wfl{to{transform:translate(9%,-7%) scale(1.15)}}.wfx-w{display:inline-block}`;d.head.append(css);
/* ambient particles */
const kind=opt.kind||'spark',c=d.createElement('canvas'),glow=d.createElement('div');c.id='wfx';c.setAttribute('aria-hidden','true');glow.id='wfl';d.body.append(glow,c);
const g=c.getContext('2d'),N=innerWidth<700?18:34,P=Array.from({length:N},()=>({x:Math.random(),y:Math.random(),s:3+Math.random()*6,v:.00012+Math.random()*.00035,p:Math.random()*6.3})),col=['#e8a33d','#e5607a','#b98fe0'];
const size=()=>{const r=Math.min(devicePixelRatio,2);c.width=innerWidth*r;c.height=innerHeight*r;g.setTransform(r,0,0,r,0,0)};size();addEventListener('resize',size);
const shape=(s)=>{g.beginPath();if(kind==='heart'){g.moveTo(0,s*.8);g.bezierCurveTo(-s*1.4,-s*.2,-s*.6,-s*1.2,0,-s*.4);g.bezierCurveTo(s*.6,-s*1.2,s*1.4,-s*.2,0,s*.8)}else if(kind==='confetti')g.rect(-s/3,-s/2,s*.65,s);else{for(let i=0;i<8;i++){const r=i%2?s*.25:s,a=i*Math.PI/4;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}}g.fill()};
let last=0;const draw=t=>{requestAnimationFrame(draw);if(d.hidden||t-last<32)return;const k=Math.min(3,(t-last)/32);last=t;g.clearRect(0,0,innerWidth,innerHeight);P.forEach((p,i)=>{p.y-=p.v*k*2;if(p.y<-.03){p.y=1.03;p.x=Math.random()}g.save();g.translate(p.x*innerWidth+Math.sin(t/1800+p.p)*18,p.y*innerHeight);g.rotate(Math.sin(t/2200+p.p));g.globalAlpha=.25+.3*Math.abs(Math.sin(t/1300+p.p));g.fillStyle=col[i%3];shape(p.s);g.restore()})};requestAnimationFrame(draw);
load('gsap.min.js').then(()=>load('ScrollTrigger.min.js')).then(async()=>{gsap.registerPlugin(ScrollTrigger);
const seen=new WeakSet(),fresh=(q)=>[...d.querySelectorAll(q)].filter(e=>!seen.has(e)&&(seen.add(e),true));
/* word reveal, blur to focus. Words, not letters, so Bangla stays joined. */
const split=h=>{const w=d.createTreeWalker(h,4),t=[];let n;while(n=w.nextNode())t.push(n);const out=[];t.forEach(x=>{const f=d.createDocumentFragment();x.nodeValue.split(/(\s+)/).forEach(s=>{if(!s)return;if(/^\s+$/.test(s))return f.append(s);const e=d.createElement('span');e.className='wfx-w';e.textContent=s;f.append(e);out.push(e)});x.replaceWith(f)});return out};
const io=new IntersectionObserver(l=>{let i=0;l.forEach(({isIntersecting,target:e})=>{if(!isIntersecting)return;io.unobserve(e);const delay=i++*.07;
 if(e.tagName==='IMG')gsap.fromTo(e,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1,delay,ease:'power3.out',clearProps:'clipPath'});
 else gsap.from(e,{opacity:0,y:34,duration:.75,delay,ease:'power3.out',clearProps:'opacity,transform'})})},{threshold:.08});
const scan=()=>{
 if(opt.split!=='0')fresh('h1,h2').forEach(h=>{if(h.querySelector('i,span,svg,input'))return;gsap.from(split(h),{opacity:0,yPercent:60,filter:'blur(10px)',duration:.8,stagger:.07,ease:'power3.out',clearProps:'all'})});
 fresh('.ch,.soon li,.faq details,.how li,.plans section,.opt,.field,.page p,.paper,#photos:not(.ring) img').forEach(e=>io.observe(e));
 if(opt.kind==='site'){fresh('.mast h1').forEach(e=>gsap.to(e,{yPercent:-22,ease:'none',scrollTrigger:{trigger:e,start:'top 80px',end:'+=420',scrub:true}}));
  fresh('.ch svg').forEach(e=>gsap.fromTo(e,{y:18,rotate:-8},{y:-18,rotate:8,ease:'none',scrollTrigger:{trigger:e,start:'top bottom',end:'bottom top',scrub:true}}))}};
scan();let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;scan();ScrollTrigger.refresh()})}).observe(d.body,{childList:true,subtree:true});
/* 3D tilt for mouse users */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const T='.plans section,.soon li,.item';let cur;const off=()=>{if(cur)gsap.to(cur,{rotateX:0,rotateY:0,duration:.5,clearProps:'transform'});cur=null};
 addEventListener('pointermove',e=>{const el=e.target.closest?.(T);if(el!==cur)off();if(!el)return;cur=el;const r=el.getBoundingClientRect();gsap.to(el,{rotateY:((e.clientX-r.left)/r.width-.5)*6,rotateX:-((e.clientY-r.top)/r.height-.5)*6,transformPerspective:900,duration:.4})})}
/* smooth wheel scrolling on the main site only */
if(opt.kind==='site'){await load('lenis.min.js');const L=new Lenis({prevent:n=>!!n.closest?.('dialog,aside,.full')});L.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>L.raf(t*1000));gsap.ticker.lagSmoothing(0)}
}).catch(()=>{})})();
