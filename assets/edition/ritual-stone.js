(()=>{const v=document.querySelector('#intro-ritual .anp-ritual-motion');if(!v)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false;
 function canPlay(){return visible&&!document.hidden&&!reduce.matches&&!navigator.connection?.saveData}
 function sync(){if(!canPlay()){v.pause();v.classList.remove('anp-is-playing');return}
 if(!v.getAttribute('src'))v.src=v.dataset.src;v.play().catch(()=>v.classList.remove('anp-is-playing'))}
 v.defaultMuted=v.muted=true;
 v.addEventListener('playing',()=>{if(canPlay())v.classList.add('anp-is-playing')});
 v.addEventListener('error',()=>v.classList.remove('anp-is-playing'));
 if('IntersectionObserver' in window){new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{threshold:.15}).observe(v)}else{visible=true;sync()}
 document.addEventListener('visibilitychange',sync);reduce.addEventListener?.('change',sync)
})();
