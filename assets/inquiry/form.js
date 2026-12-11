(function(){
'use strict';
const paths={
 'sample':['product','region'],
 'purchase':['product','qty','schedule','region'],
 'custom':['customType','qty','schedule','region'],
 'distribution':['partnerType','region'],
 'space':['useCase','schedule','region'],
 'media':['schedule'],
 'other':[]
};
const method={email:['email','email','email'],phone:['tel','tel','tel'],wechat:['text','text','off'],other:['text','text','off']};
function update(root){
 const type=root.querySelector('[name="category"]').value;
 const path=paths[type]||[];
 const panel=root.querySelector('[data-panel]');
 panel.hidden=!path.length;
 for(const lab of panel.querySelectorAll('[data-branch]')){
   const active=path.includes(lab.dataset.branch);
   lab.hidden=!active;
   lab.querySelector('select').disabled=!active;
 }
 const way=root.querySelector('[name="contact_method"]').value;
 const contact=root.querySelector('[name="contact"]');
 const hint=root.querySelector('[data-contact-control]');
 hint.hidden=!way;
 contact.disabled=!way;
 const values=method[way]||method.other;
 [contact.type,contact.inputMode,contact.autocomplete]=values;
 contact.placeholder=contact.getAttribute('data-hint-'+(way||'other'))||'';
 const msg=root.querySelector('[name="message"]');
 msg.required=(type==='other');
 root.querySelector('[data-description-label]').innerText=msg.required?root.dataset.messageRequired:root.dataset.messageOptional;
}
async function transmit(url, payload, request=fetch) {
 if(!/^https:\/\/[a-z0-9.-]+\/inquiry$/.test(url||''))return false;
 try{
   const r=await request(url,{method:'POST',mode:'cors',credentials:'omit',keepalive:false,headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(14000)});
   return r.ok===true&&(await r.json()).ok===true;
 }catch{return false;}
}
function connect(root){
 const button=root.querySelector('button[type="submit"]');
 if(!button||!/^https:\/\/[a-z0-9.-]+\/inquiry$/.test(root.dataset.endpoint||'')) {
   root.addEventListener('submit',e=>e.preventDefault());
   return;
 }
 const status=root.querySelector('[role="status"]');
 button.disabled=false;
 let busy=false;
 root.addEventListener('submit',async e=>{
   e.preventDefault();
   if(busy)return;
   const inputs=Object.fromEntries(new FormData(root));
   if(!inputs.name?.trim()||!inputs.contact?.trim()){
      status.textContent=root.dataset.invalid;return;
   }
   busy=true;button.disabled=true;
   status.textContent=root.dataset.sending;
   try{
     const confirmed=await transmit(root.dataset.endpoint,inputs);
     if(confirmed){root.reset(); update(root);}
     status.textContent=confirmed?root.dataset.confirmed:root.dataset.unconfirmed;
   }finally{busy=false;button.disabled=false;}
 });
}
if(typeof module!=='undefined')module.exports={paths,method,update,transmit,connect};
if(typeof document!=='undefined')for(const root of document.querySelectorAll('[data-inquiry]')){update(root);connect(root);root.addEventListener('change',e=>{if(e.target.name==='category'||e.target.name==='contact_method')update(root);});}
})();
