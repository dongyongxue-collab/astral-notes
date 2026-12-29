(()=>{const box=document.querySelector('#an-sound'),a=box.querySelector('audio'),tracks=[...box.querySelectorAll('.an-track')],toggle=box.querySelector('.an-toggle'),pause=box.querySelector('.an-pause'),status=box.querySelector('.an-status');let current=null,serial=0,ctx=null,gain=null,source=null;const english=()=>document.documentElement.lang==='ru';const txt=(zh,en)=>english()?en:zh;const title=()=>current?(english()?current.title:current.dataset.zh):txt('一香一生 · 古琴六曲','Один аромат на всю жизнь');function ui(){const playing=!a.paused&&!a.ended;tracks.forEach(b=>{b.setAttribute('aria-pressed',String(b===current&&playing));b.title=english()?({hou:'Ожидание · Детство',yin:'Искра · Юность',chen:'Глубина · Зрелость',ying:'Отзвук · Расцвет',zhi:'Понимание · Раздумье',an:'Покой · Поздние годы'})[b.dataset.track]:b.dataset.zh;b.setAttribute('aria-label',b.title)});pause.querySelector('path').setAttribute('d',playing?'M9 5v14M15 5v14':'M9 5l11 7-11 7z');pause.title=txt(playing?'暂停音乐':'播放音乐',playing?'Пауза':'Воспроизвести');pause.setAttribute('aria-label',pause.title);const collapsed=box.dataset.collapsed==='true';status.hidden=collapsed;toggle.setAttribute('aria-expanded',String(!collapsed));toggle.title=txt(collapsed?'展开音乐栏':'收起音乐栏',collapsed?'Открыть список пьес':'Закрыть список пьес');toggle.setAttribute('aria-label',toggle.title);box.setAttribute('aria-label',txt('古琴六曲','Музыка гуциня'));if(box.dataset.error!=='true')status.textContent=title()+(current&&!playing?txt(' · 已暂停',' · Пауза'):'')}
function initSound(){try{if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();gain=ctx.createGain();gain.gain.value=.72;source=ctx.createMediaElementSource(a);a.volume=1;source.connect(gain);gain.connect(ctx.destination)}if(ctx.state!=='running')ctx.resume().catch(()=>{})}catch(e){ctx=null;gain=null}}function ramp(v,seconds){if(gain&&ctx){const p=gain.gain,t=ctx.currentTime;p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(v,t+seconds)}else{try{a.volume=v}catch(e){}}}function fail(){box.dataset.error='true';status.textContent=txt('暂无法播放，请重试','Не удалось воспроизвести. Попробуйте ещё раз.');ui()}async function choose(b){clearAuto();remember(current===b&&!a.paused);initSound();const n=++serial;box.dataset.error='false';if(current===b&&a.getAttribute('src')){if(!a.paused){ramp(0,.22);setTimeout(()=>{if(n===serial){a.pause();ui()}},240);return}ramp(.72,.35);try{await a.play()}catch(e){if(n===serial)fail()}return}const swap=async()=>{if(n!==serial)return;current=b;a.src='assets/music/'+b.dataset.track+'.mp3';ramp(0,0);try{await a.play();if(n!==serial)return;ramp(.72,.6)}catch(e){if(n===serial)fail()}ui()};if(!a.paused&&gain){ramp(0,.25);setTimeout(swap,270)}else swap()}

const preference = 'astral-sound-autoplay-v1';
function prefersSilence(){try{return localStorage.getItem(preference)==='off'}catch(e){return false}}
function remember(pauseMusic){try{localStorage.setItem(preference,pauseMusic?'off':'on')}catch(e){}}
let autoDone=prefersSilence();
function clearAuto(){autoDone=true;document.removeEventListener('click',afterGesture,true)}
function afterGesture(e){
  if(!e.isTrusted||e.defaultPrevented||e.target?.closest?.('.an-track,.an-pause,a[href],input,textarea,select'))return;
  startBackground(true);
}
function startBackground(fromGesture=false){
  if(autoDone||prefersSilence()||!tracks.length||document.visibilityState==='hidden')return;
  const n=++serial;
  const first=tracks[0];
  current=first;
  box.dataset.error='false';
  if(!a.getAttribute('src'))a.src='assets/music/'+first.dataset.track+'.mp3';
  try{a.volume=.45}catch(e){}
  a.play().then(()=>{if(n===serial){clearAuto();ui()}}).catch(err=>{
    if(n!==serial)return;
    if(err?.name!=='NotAllowedError'&&err?.name!=='AbortError'){clearAuto();fail();return}
    if(!fromGesture){current=null;ui()}
  });
}
tracks.forEach(b=>b.addEventListener('click',()=>choose(b)));toggle.addEventListener('click',()=>{box.dataset.collapsed=String(box.dataset.collapsed!=='true');ui()});pause.addEventListener('click',()=>choose(current||tracks[0]));a.addEventListener('play',ui);a.addEventListener('pause',ui);a.addEventListener('ended',ui);a.addEventListener('error',fail);new MutationObserver(ui).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});box.hidden=false;ui();
if(!autoDone){document.addEventListener('click',afterGesture,true);startBackground()}
})();