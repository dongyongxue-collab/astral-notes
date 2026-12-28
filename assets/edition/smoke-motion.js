/* Keep the two original five-second smoke loops alive on mobile, without requiring autoplay. */
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const handheld=matchMedia('(max-width:760px), (pointer:coarse) and (hover:none)');
 for(const video of document.querySelectorAll('.anp-smoke-loop,.anp-ritual-motion')){
  const figure=video.parentElement,still=figure.querySelector('img');
  if(!still||!video.dataset.src)continue;
  const poster=still.getAttribute('src'),animated=video.dataset.src.replace('-loop.mp4','-motion.webp');
  let visible=false,failed=false,watch=0,attempt=0;
  video.muted=true;video.defaultMuted=true;video.playsInline=true;video.setAttribute('muted','');video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','');
  const active=()=>visible&&!document.hidden&&!reduce.matches&&!navigator.connection?.saveData;
  const useImage=()=>handheld.matches||failed;
  function staticImage(){if(still.getAttribute('src')!==poster)still.src=poster}
  function stopVideo(){clearTimeout(watch);attempt++;video.pause();video.classList.remove('anp-is-playing')}
  function animateImage(){stopVideo();if(still.getAttribute('src')!==animated)still.src=animated;figure.dataset.smokeMode='animated-image'}
  function fallback(){if(!active())return;failed=true;animateImage()}
  function sync(){
   if(!active()){stopVideo();staticImage();figure.dataset.smokeMode='still';return}
   if(useImage()){animateImage();return}
   staticImage();figure.dataset.smokeMode='video';
   if(!video.getAttribute('src'))video.src=video.dataset.src;
   if(!video.paused&&video.readyState>=2)return;
   const token=++attempt;
   video.play().catch(()=>{if(token===attempt)fallback()});
   clearTimeout(watch);watch=setTimeout(()=>{if(token===attempt&&(video.paused||video.readyState<2))fallback()},2200);
  }
  video.addEventListener('playing',()=>{if(active()&&!useImage()){clearTimeout(watch);video.classList.add('anp-is-playing')}});
  video.addEventListener('error',fallback);
  video.addEventListener('pause',()=>{if(active()&&!useImage()){clearTimeout(watch);watch=setTimeout(()=>{if(active()&&video.paused&&!useImage())fallback()},900)}});
  still.addEventListener('error',()=>{if(still.getAttribute('src')===animated){staticImage();figure.dataset.smokeMode='still'}});
  if('IntersectionObserver'in window){new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{threshold:.05}).observe(figure)}
  else{visible=true;sync()}
  document.addEventListener('visibilitychange',sync);
  addEventListener('pageshow',sync);
  reduce.addEventListener?.('change',sync);handheld.addEventListener?.('change',sync);
 }
})();
