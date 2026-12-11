(function(){
'use strict';
const allowed=new Set(['sample','purchase','custom','distribution','space']);
function findIntake(widget){
 const lang=widget.getAttribute('lang');
 const section=widget.closest('#dialogue');
 if(!section) return null;
 const form=Array.from(section.querySelectorAll('form[data-inquiry]')).find(f=>{
   const wrapper=f.closest('details');
   const send=f.querySelector('button[type="submit"]');
   return wrapper?.getAttribute('lang')===lang && send && !send.disabled &&
      wrapper.getClientRects().length>0 &&
      getComputedStyle(wrapper).visibility!=='hidden';
 });
 if(!form) return null;
 const category=form.querySelector('select[name="category"]');
 return category && !category.disabled ? {form,wrapper:form.closest('details'),category} : null;
}
function bind(widget){
 const actions=widget.querySelectorAll('a[data-faq-category]');
 const label=()=>{const on=!!findIntake(widget);
   for(const a of actions) a.textContent=on ? a.dataset.faqFormLabel : a.dataset.faqEmailLabel;
 };
 label();
 widget.addEventListener('toggle',label);
 for(const a of actions){
   a.addEventListener('focus',label);
   a.addEventListener('click',e=>{
     if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
     const intake=findIntake(widget);
     const value=a.dataset.faqCategory;
     if(!intake||!allowed.has(value)||!Array.from(intake.category.options).some(x=>x.value===value&&!x.disabled)) return;
     e.preventDefault();
     intake.wrapper.open=true;
     intake.category.value=value;
     intake.category.dispatchEvent(new Event('change',{bubbles:true}));
     intake.category.focus();
   });
 }
}
if(typeof module!=='undefined') module.exports={bind,findIntake};
if(typeof document!=='undefined')for(const widget of document.querySelectorAll('[data-astral-help]'))bind(widget);
})();
