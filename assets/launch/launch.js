(()=> {
 const params=new URLSearchParams(location.search),lang=['zh','en','ru'].includes(params.get('lang'))?params.get('lang'):'zh';
 document.documentElement.lang=lang==='zh'?'zh-CN':lang;
 document.querySelectorAll('[data-l]').forEach(el=>el.hidden=el.dataset.l!==lang);
 document.querySelectorAll('.an-p-languages a').forEach(a=>a.setAttribute('aria-current',String(a.dataset.lang===lang)));
 document.querySelectorAll('[data-translate-link]').forEach(a=>{a.href=a.dataset['link'+lang.toUpperCase()]});
 const title=document.querySelector('h1 [data-l="'+lang+'"]');if(title)document.title=title.textContent+' | ASTRAL NOTES';
 const thumb=[...document.querySelectorAll('.an-p-thumb')],main=document.querySelector('.an-p-main img'),caption=document.querySelector('.an-p-caption'),dialog=document.querySelector('.an-p-zoom'),zoom=dialog.querySelector('img');let index=0,startX=null,swiped=false;
 const labels={zh:['商品主图','包装与线香','香材档案','三段香韵','手工工艺','规格与配方'],en:['Product image','Packaging and incense','Material profile','Three fragrance notes','Craft','Specifications'],ru:['Изображение продукта','Упаковка и палочки','Материалы','Три ноты аромата','Изготовление','Характеристики']};
 function show(i){index=(i+thumb.length)%thumb.length;const b=thumb[index];main.src=b.dataset.src;main.alt=labels[lang][index];caption.textContent=(index+1)+' / '+thumb.length+' · '+labels[lang][index];thumb.forEach((n,j)=>{n.setAttribute('aria-selected',String(j===index));n.setAttribute('aria-label',labels[lang][j]);n.querySelector('img').alt=labels[lang][j]});if(dialog.open){zoom.src=main.src;zoom.alt=main.alt}}
 thumb.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
 document.querySelector('.an-p-arrow.prev').addEventListener('click',()=>show(index-1));document.querySelector('.an-p-arrow.next').addEventListener('click',()=>show(index+1));
 document.querySelector('.an-p-main').addEventListener('click',()=>{if(swiped){swiped=false;return}zoom.src=main.src;zoom.alt=main.alt;dialog.showModal()});
 const view=document.querySelector('.an-p-view');view.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;swiped=false},{passive:true});view.addEventListener('touchend',e=>{if(startX===null)return;const dx=e.changedTouches[0].clientX-startX;startX=null;if(Math.abs(dx)>45){swiped=true;show(index+(dx<0?1:-1));setTimeout(()=>swiped=false,350)}},{passive:true});
 dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 document.querySelector('.an-p-gallery').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}});show(0);
})();
