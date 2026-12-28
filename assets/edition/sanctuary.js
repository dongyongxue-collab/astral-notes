/* ASTRAL NOTES: a single, restrained editorial reveal. Content remains accessible without JS. */
(()=>{
 const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:760px)');
 const ease='cubic-bezier(.2,.68,.25,1)';
 const menu=document.querySelector('.mobile');
 if(menu){menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.open=false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary')?.focus()}})}
 const bar=document.querySelector('.reading-track i');let raf=0;
 function progress(){raf=0;if(bar){const max=root.scrollHeight-innerHeight;bar.style.transform='scaleX('+Math.max(0,Math.min(1,max>0?scrollY/max:0))+')'}}
 function queue(){if(!raf)raf=requestAnimationFrame(progress)}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});progress();
 if(typeof IntersectionObserver!=='function'||typeof Element.prototype.animate!=='function')return;
 let observer;const running=new Set();const seen=new WeakSet();
 function reveal(el,delay=0,kind='text'){
  if(seen.has(el)||reduce.matches||el.closest('[hidden]'))return;seen.add(el);
  const image=kind==='image',distance=mobile.matches?(image?5:6):(image?8:11);
  const anim=el.animate([{opacity:image ? .62 : .42,transform:'translate3d(0,'+distance+'px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:image?(mobile.matches?1050:1350):(mobile.matches?850:1050),delay,easing:ease,fill:'both'});
  running.add(anim);anim.finished.then(()=>{running.delete(anim);anim.cancel()},()=>running.delete(anim));
 }
 const targets=new Map();
 function add(el,delay=0,kind='text'){if(el&&!el.matches('details,script,style,nav,button,form')&&!targets.has(el))targets.set(el,{delay,kind})}
 for(const section of document.querySelectorAll('main>.section:not(#an-journal-tags),main>#brand-closing,.an-ritual-coda #intro-ritual')){
  for(const child of section.children){
   if(child.matches('.copy,.anp-copy'))Array.from(child.children).forEach((el,i)=>add(el,Math.min(i*80,240)));
   else if(child.matches('.launch-grid,.an-process-grid,.grid,.ritual-grid,.lifestyle-strip'))Array.from(child.children).forEach((el,i)=>add(el,Math.min(i*85,255),'image'));
   else if(child.matches('.inquiry'))continue;
   else add(child,child.matches('figure')?110:0,child.matches('figure')?'image':'text');
  }
 }
 function start(){if(observer)observer.disconnect();if(reduce.matches){for(const animation of running)animation.cancel();running.clear();return}
 observer=new IntersectionObserver(entries=>{
  for(const e of entries){if(!e.isIntersecting)continue;const config=targets.get(e.target);observer.unobserve(e.target);if(config)reveal(e.target,config.delay,config.kind)}
 },{threshold:.09,rootMargin:'0px 0px -12px 0px'});for(const el of targets.keys())if(!seen.has(el))observer.observe(el)
 }
 const hero=document.querySelector('.anp-hero-copy');
 if(hero&&!reduce.matches&&scrollY<120&&!location.hash)Array.from(hero.children).forEach((el,i)=>reveal(el,140+i*145));
 reduce.addEventListener?.('change', start);start();
 // Focus never waits for an ornamental transition.
 document.addEventListener('focusin',e=>{for(const a of running){const el=a.effect?.target;if(el?.contains(e.target))a.cancel()}});
})();
