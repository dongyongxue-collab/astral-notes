(()=>{const g=document.querySelector('.anp-grain'),r=matchMedia('(prefers-reduced-motion: reduce)');if(!g)return;let frame=0,on=false;
function show(){frame=0;if(r.matches||!on){g.classList.remove('anp-depth-on');g.removeAttribute('style');return}const p=Math.max(0,Math.min(1,(innerHeight*.88-g.getBoundingClientRect().top)/(innerHeight*.8)));g.classList.add('anp-depth-on');g.style.setProperty('--zoom',(1.03+p*.22).toFixed(3));g.style.setProperty('--move',(-p*6).toFixed(2)+'px')}
function queue(){if(!frame)frame=requestAnimationFrame(show)}if('IntersectionObserver'in window){new IntersectionObserver(e=>{on=e[0].isIntersecting;queue()}).observe(g);addEventListener('scroll',()=>{if(on)queue()},{passive:true});addEventListener('resize',queue,{passive:true});r.addEventListener?.('change',queue)}
})();
(()=>{const v=document.querySelector('.anp-smoke-loop');if(!v)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visible=true;
v.muted=true;v.defaultMuted=true;
function update(){
 if(reduced.matches||document.hidden||!visible||navigator.connection?.saveData){v.pause();v.classList.remove('anp-is-playing');return}
 if(!v.getAttribute('src'))v.src=v.dataset.src;
 v.play().catch(()=>v.classList.remove('anp-is-playing'))
}
v.addEventListener('playing',()=>{if(!reduced.matches&&visible&&!document.hidden)v.classList.add('anp-is-playing')});
v.addEventListener('error',()=>v.classList.remove('anp-is-playing'));
if('IntersectionObserver'in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update()}).observe(v)}
reduced.addEventListener?.('change',update);document.addEventListener('visibilitychange',update);update()})();
(()=>{const rail=document.querySelector('.anp-hero-run'),hero=rail?.querySelector('.anp-hero'),head=document.querySelector('header');if(!hero||!head)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-width:720px)');let f=0;
const cap=x=>Math.max(0,Math.min(1,x));
function draw(){f=0;
 if(reduced.matches){rail.classList.remove('anp-scroll-film');hero.removeAttribute('style');return}
 rail.classList.add('anp-scroll-film');
 const b=rail.getBoundingClientRect(),p=cap((head.offsetHeight-b.top)/Math.max(1,b.height-hero.offsetHeight)),s=small.matches;
 const zoom=p*(2-p), copy=cap(p*1.09);
 const vars={'--film-x':(p*(s?17:39)).toFixed(2)+'px','--film-y':(-p*(s?20:32)).toFixed(2)+'px','--film-scale':(1+zoom*(s?.17:.145)).toFixed(4),'--film-copy':(-copy*(s?76:96)).toFixed(2)+'px','--film-ink':(1-cap((p-.19)/.7)*.86).toFixed(3),'--film-cue':(1-cap(p/.32)).toFixed(3)};
 for(const k in vars)hero.style.setProperty(k,vars[k]);
}
function q(){if(!f)f=requestAnimationFrame(draw)}
for(const event of ['scroll','resize','pageshow'])addEventListener(event,q,{passive:true});
reduced.addEventListener?.('change',q);q()})();
document.querySelectorAll('.an-opening [data-open]').forEach(b=>b.addEventListener('click',()=>{const box=document.querySelector('#an-sound');if(!box)return;if(box.dataset.collapsed==='true')box.querySelector('.an-toggle')?.click();box.querySelector('.an-track')?.focus()}));
