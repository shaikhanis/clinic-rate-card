'use strict';
const constants = {
 categories: {
  consultation:['Consultation','परामर्श','सल्लामसलत'],
  diagnostics:['Diagnostic tests','जांच','निदान चाचण्या'],
  procedures:['Basic procedures','सामान्य प्रक्रियाएँ','सामान्य प्रक्रिया'],
 },
 clinic:{name:'Lotus Community Clinic (fictional)',address:'Pune, Maharashtra · Sample location',hours:'Mon–Sat · 9 AM–6 PM (demo)',doctor:'Dr. Demo Name',qualification:'Demo qualification only',registration:'DEMO-000 · Not verified',email:'anisshaikh19059@gmail.com',phone:'0000000000'},
 rows:[
  {id:'CONSULT',cat:'consultation',en:'General consultation',hi:'सामान्य परामर्श',mr:'सामान्य सल्लामसलत',price:500},
  {id:'FOLLOWUP',cat:'consultation',en:'Follow-up visit',hi:'अनुवर्ती परामर्श',mr:'पुनर्तपासणी सल्ला',price:300},
  {id:'CBC',cat:'diagnostics',en:'Complete blood count (CBC)',hi:'पूर्ण रक्त गणना (CBC)',mr:'संपूर्ण रक्त गणना (CBC)',price:350},
  {id:'GLUCOSE',cat:'diagnostics',en:'Blood glucose test',hi:'रक्त शर्करा जांच',mr:'रक्तातील साखरेची चाचणी',price:150},
  {id:'ECG',cat:'diagnostics',en:'ECG',hi:'ईसीजी',mr:'ईसीजी',price:500},
  {id:'DRESSING',cat:'procedures',en:'Basic wound dressing',hi:'घाव की सामान्य ड्रेसिंग',mr:'जखमेची सामान्य पट्टी',price:200},
  {id:'BP',cat:'procedures',en:'Blood pressure check',hi:'रक्तचाप जांच',mr:'रक्तदाब तपासणी',price:100},
 ]
};
const clone = x=>JSON.parse(JSON.stringify(x));
const initial=()=>({clinic:clone(constants.clinic),rows:clone(constants.rows),updated:null,history:[]});
const key='rateclinic-demo-v1';
const $=id=>document.getElementById(id);
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const isPrice=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=1000000&&Math.abs(n*100-Math.round(n*100))<0.00001;
const validText=(s,max=80)=>typeof s==='string'&&s.trim().length>0&&s.length<=max;
const validId=s=>typeof s==='string'&&/^[A-Z0-9_]{2,16}$/.test(s);
const cleanRow=r=>{if(!r||!validId(r.id)||!Object.hasOwn(constants.categories,r.cat)||!isPrice(r.price)||!['en','hi','mr'].every(k=>validText(r[k])))throw Error('Invalid service data.');return {id:r.id,cat:r.cat,en:r.en.trim(),hi:r.hi.trim(),mr:r.mr.trim(),price:r.price}};
const cleanClinic=c=>{const o={...constants.clinic};for(const [k,v] of Object.entries(c||{})){if(!Object.hasOwn(o,k)||typeof v!=='string'||v.length>100)throw Error('Invalid clinic details.');o[k]=v.trim()}if(!validText(o.name)||!/^[-.+\w]+@[-\w]+(?:\.[-\w]+)+$/i.test(o.email))throw Error('Invalid clinic name or email.');return o};
const cleanState=s=>{if(!s||!Array.isArray(s.rows)||s.rows.length>100)throw Error('Invalid rate list.');const rows=s.rows.map(cleanRow);if(new Set(rows.map(r=>r.id)).size!==rows.length)throw Error('Duplicate service code.');return {clinic:cleanClinic(s.clinic),rows,updated:typeof s.updated==='string'&&Number.isFinite(Date.parse(s.updated))?s.updated:null,history:Array.isArray(s.history)?s.history.filter(h=>h&&typeof h.text==='string'&&typeof h.at==='string').slice(0,100):[]}};
const normalisePhone=p=>{const d=p.replace(/[+\s()-]/g,'');if(/^[6-9]\d{9}$/.test(d))return '91'+d;if(/^91[6-9]\d{9}$/.test(d))return d;return ''};
const formatPrice=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2,minimumFractionDigits:0}).format(n);
const formatDate=t=>t?new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(new Date(t))+' IST':'Sample catalogue';
const browser=typeof window!=='undefined';
const params=new URLSearchParams(browser?location.search:'');
const isPublic=params.get('public')==='1';
const enc=v=>{const b=new TextEncoder().encode(JSON.stringify(v));return btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const dec=s=>{if(s.length>20000)throw Error('Snapshot is too large.');const b=Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));return JSON.parse(new TextDecoder().decode(b))};
function snapshot(s){
 const c={};for(const k of Object.keys(constants.clinic))if(s.clinic[k]!==constants.clinic[k])c[k]=s.clinic[k];
 const base=constants.rows;const changes=[];
 for(const r of s.rows){const o=base.find(x=>x.id===r.id);if(!o||['cat','en','hi','mr'].some(k=>r[k]!==o[k]))changes.push([r.id,r.price,r.cat,r.en,r.hi,r.mr]);else if(r.price!==o.price)changes.push([r.id,r.price]);}
 return {v:1,c,r:changes,d:base.filter(r=>!s.rows.some(x=>x.id===r.id)).map(r=>r.id),t:s.updated};
}
function restoreSnapshot(data){
 if(!data||data.v!==1||!Array.isArray(data.r)||!Array.isArray(data.d)||data.r.length>100||data.d.length>100)throw Error('Unsupported snapshot.');
 const s=initial();s.clinic=cleanClinic(data.c);
 s.rows=s.rows.filter(r=>!data.d.includes(r.id));
 for(const change of data.r){if(!Array.isArray(change)||!validId(change[0])||!isPrice(change[1]))throw Error('Invalid price change.');const i=s.rows.findIndex(x=>x.id===change[0]);if(change.length===2&&i>=0)s.rows[i].price=change[1];else if(change.length===6){const r=cleanRow({id:change[0],price:change[1],cat:change[2],en:change[3],hi:change[4],mr:change[5]});if(i>=0)s.rows[i]=r;else s.rows.push(r);}else throw Error('Invalid snapshot row.');}
 s.updated=data.t;return cleanState(s);
}
function parseMessage(msg,rows){
 const lines=msg.trim().split(/\r?\n/).filter(x=>x.trim());
 if(!lines.length||lines.length>50)throw Error('Enter 1–50 rate updates.');
 const seen=new Set();return lines.map(line=>{
  const hit=line.trim().match(/^([A-Z0-9_]{2,16})\s+(?:₹\s*)?(\d{1,7}(?:\.\d{1,2})?)$/i);
  if(!hit)throw Error('Invalid line: '+line.trim().slice(0,80)+'. Use CODE amount.');
  const code=hit[1].toUpperCase(),price=Number(hit[2]),r=rows.find(x=>x.id===code);
  if(!r)throw Error('Unknown code: '+code);
  if(seen.has(code))throw Error('Duplicate update for '+code);
  if(!isPrice(price))throw Error('Invalid amount for '+code);
  seen.add(code);return {id:code,name:r.en,old:r.price,price};
 });
}
let data=initial(), view='patient',lang='en',draft=null,toastTimer,storageOK=true;
if(browser&&isPublic){try{if(location.hash.startsWith('#r='))data=restoreSnapshot(dec(location.hash.slice(3)))}catch{document.addEventListener('DOMContentLoaded',()=>notify('Invalid snapshot; showing sample rates.'))}}
else if(browser) {try{const raw=localStorage.getItem(key);if(raw)data=cleanState(JSON.parse(raw))}catch{storageOK=false;data=initial()}}
function persist(action){
 data.updated=new Date().toISOString();data.history.unshift({text:action,at:data.updated});data.history=data.history.slice(0,100);
 try{localStorage.setItem(key,JSON.stringify(data));storageOK=true}catch{storageOK=false}
 draft=null;$('chat-preview').replaceChildren();$('apply-chat').hidden=true;
 renderAll();notify(storageOK?'Saved locally. Generate a new share link for other devices.':'Updated this session; browser storage is unavailable.');
}
function notify(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,5500)}
function setView(next){if(isPublic&&next!=='patient')return;view=next;for(const id of ['patient','admin','plan']){const section=$(id);if(section)section.hidden=id!==next;}document.querySelectorAll('.navbtn').forEach(b=>{const a=b.dataset.view===view;b.classList.toggle('active',a);if(a)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});if(next==='patient')renderPatient();if(next==='admin'){renderAdmin();renderSettings()}window.scrollTo({top:0,behavior:'smooth'})}
function langIndex(){return {en:0,hi:1,mr:2,all:0}[lang]}
function catName(cat){let a=constants.categories[cat];return lang==='all'?a.join(' / '):a[langIndex()]}
function fillCategories(){const sel=$('category-filter'),old=sel.value;sel.replaceChildren(new Option(lang==='hi'?'सभी श्रेणियाँ':lang==='mr'?'सर्व श्रेणी':'All categories','all'));for(const cat of Object.keys(constants.categories))sel.add(new Option(catName(cat),cat));sel.value=Object.hasOwn(constants.categories,old)?old:'all'}
function renderRates(){
 const q=$('search').value.trim().toLowerCase(),category=$('category-filter').value,d=$('rates-list');d.replaceChildren();
 const rows=data.rows.filter(r=>(category==='all'||r.cat===category)&&[r.id,r.en,r.hi,r.mr].some(s=>s.toLowerCase().includes(q)));
 for(const cat of Object.keys(constants.categories)){
  const group=rows.filter(r=>r.cat===cat);if(!group.length)continue;
  const box=el('section',undefined,'rate-group');box.append(el('h3',catName(cat)));
  for(const r of group){const row=el('div',undefined,'rate-row'),name=el('div',lang==='all'?r.en:r[lang],'rate-name');if(lang==='all')name.append(el('small',r.hi+' / '+r.mr));row.append(name,el('span',formatPrice(r.price),'rate-price'));box.append(row)}d.append(box)
 }
 if(!rows.length)d.append(el('p','No matching services. Clear the search or change category.','tiny'));
}
function shareUrl(){const u=new URL(location.href);u.search='?public=1';u.hash='';const s=snapshot(data);if(Object.keys(s.c).length||s.r.length||s.d.length||s.t)u.hash='r='+enc(s);return u.href;}
function renderQR(){
 const url=shareUrl();$('qr').replaceChildren();
 try{if(url.length>1800)throw Error('Long snapshot');const qr=qrcode(0,'M');qr.addData(url);qr.make();const size=qr.getModuleCount(),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',`0 0 ${size+8} ${size+8}`);svg.setAttribute('aria-hidden','true');svg.setAttribute('shape-rendering','crispEdges');const bg=document.createElementNS(ns,'rect');bg.setAttribute('width',size+8);bg.setAttribute('height',size+8);bg.setAttribute('fill','#fff');svg.append(bg);let p='';for(let r=0;r<size;r++)for(let c=0;c<size;c++)if(qr.isDark(r,c))p+=`M${c+4} ${r+4}h1v1h-1z`;const path=document.createElementNS(ns,'path');path.setAttribute('d',p);path.setAttribute('fill','#162e36');svg.append(path);$('qr').append(svg);$('qr-note').textContent='Scan this QR to open the demo price list on another device.'}catch{$('qr').append(el('p','Snapshot too large for this QR. Copy the public link instead.','tiny'));$('qr-note').textContent='Shareable link is still available.'}
}
function renderPatient(){
 const c=data.clinic;$('patient-clinic').textContent=c.name;$('patient-address').textContent=c.address;$('patient-hours').textContent=c.hours;$('patient-doctor').textContent=c.doctor;$('patient-qualification').textContent=c.qualification;$('patient-reg').textContent=c.registration;$('last-updated').textContent='Last updated: '+formatDate(data.updated);
 $('rates-title').textContent={en:'Services & charges',hi:'सेवाएँ और शुल्क',mr:'सेवा व शुल्क',all:'Services & charges / शुल्क'}[lang];$('email-link').href='mailto:'+c.email;$('email-link').textContent='✉ '+c.email;
 const phone=normalisePhone(c.phone);$('phone-label').textContent='☎ '+(c.phone||'0000000000')+(phone?'':' · demo only');$('contact-wa').disabled=!phone;$('contact-wa').setAttribute('title',phone?'Open WhatsApp contact':'Set a real phone number in the dashboard');
 fillCategories();renderRates();renderQR()
}
function renderAdmin(){
 $('stat-count').textContent=data.rows.length;$('stat-categories').textContent=new Set(data.rows.map(r=>r.cat)).size;$('stat-revisions').textContent=data.history.length;
 const body=$('admin-table');body.replaceChildren();
 for(const r of data.rows){const tr=el('tr'),n=el('td',r.en);n.append(el('small',r.id));const actions=el('td'),edit=el('button','Edit','secondary'),remove=el('button','Remove','danger');edit.type=remove.type='button';edit.addEventListener('click',()=>openService(r));remove.addEventListener('click',()=>{if(confirm('Remove '+r.en+' from the demo rate card?')){data.rows=data.rows.filter(x=>x.id!==r.id);persist('Removed '+r.id)}});actions.append(edit,remove);tr.append(n,el('td',constants.categories[r.cat][0]),el('td',formatPrice(r.price)),actions);body.append(tr)}
 if(!data.rows.length){const tr=el('tr'),td=el('td','No services. Add one to get started.');td.colSpan=4;tr.append(td);body.append(tr)}
 const h=$('history');h.replaceChildren();for(const rec of data.history){const row=el('div',rec.text,'history-row');row.append(el('small',formatDate(Number.isFinite(Date.parse(rec.at))?rec.at:null)));h.append(row)}if(!data.history.length)h.append(el('p','No revisions yet. Try editing a price or sending a simulated update.','tiny'));
}
function renderSettings(){for(const [k,v] of Object.entries(data.clinic))$('cfg-'+k).value=v}
function renderAll(){renderPatient();renderAdmin();renderSettings()}
function openService(r){$('dialog-title').textContent=r?'Edit service':'Add service';$('service-id').value=r?.id||'';$('service-code').value=r?.id||'';$('service-code').readOnly=!!r;for(const k of ['en','hi','mr'])$('service-'+k).value=r?.[k]||'';$('service-cat').value=r?.cat||'consultation';$('service-price').value=r?.price??'';$('service-error').textContent='';$('service-dialog').showModal()}
async function copyUrl(){const url=shareUrl();try{await navigator.clipboard.writeText(url);notify('Rate-card link copied.')}catch{window.prompt('Copy public link:',url)}}
function safeOpen(url){window.open(url,'_blank','noopener,noreferrer')}
function downloadJson(){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),u=URL.createObjectURL(blob),a=el('a');a.href=u;a.download='rateclinic-demo-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function setup(){
 for(const [k,v] of Object.entries(constants.categories))$('service-cat').add(new Option(v[0],k));
 if(isPublic){document.querySelectorAll('.navbtn').forEach(b=>b.hidden=b.dataset.view!=='patient');$('admin').remove();$('plan').remove();$('service-dialog').remove();document.querySelector('.brand').href=location.href;document.querySelector('.demo-pill').textContent='● DEMO SNAPSHOT';}
 document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;document.querySelectorAll('[data-lang]').forEach(x=>{let a=x===b;x.classList.toggle('selected',a);x.setAttribute('aria-pressed',String(a))});fillCategories();renderRates();$('rates-title').textContent={en:'Services & charges',hi:'सेवाएँ और शुल्क',mr:'सेवा व शुल्क',all:'Services & charges / शुल्क'}[lang]}));
 $('search').addEventListener('input',renderRates);$('category-filter').addEventListener('change',renderRates);
 $('print-rates').addEventListener('click',()=>{const old=lang,query=$('search').value,cat=$('category-filter').value;lang='all';$('search').value='';fillCategories();$('category-filter').value='all';renderRates();window.print();lang=old;$('search').value=query;fillCategories();$('category-filter').value=cat;renderRates()});
 $('copy-link').addEventListener('click',copyUrl);$('share-rates').addEventListener('click',async()=>{const url=shareUrl();if(navigator.share){try{await navigator.share({title:'RateClinic – demo rates',url});return}catch(e){if(e.name==='AbortError')return}}await copyUrl()});
 $('whatsapp-share').addEventListener('click',()=>safeOpen('https://wa.me/?text='+encodeURIComponent('Illustrative clinic rate card (demo): '+shareUrl())));
 $('contact-wa').addEventListener('click',()=>{const n=normalisePhone(data.clinic.phone);if(n)safeOpen('https://wa.me/'+n+'?text='+encodeURIComponent('Hello, I have a question about the RateClinic demo.'))});
 if(!isPublic){
  $('new-service').addEventListener('click',()=>openService());$('cancel-service').addEventListener('click',()=> $('service-dialog').close());
  $('service-form').addEventListener('submit',e=>{e.preventDefault();try{const id=$('service-id').value,r=cleanRow({id:$('service-code').value.trim().toUpperCase(),en:$('service-en').value,hi:$('service-hi').value,mr:$('service-mr').value,cat:$('service-cat').value,price:$('service-price').valueAsNumber});if(data.rows.some(x=>x.id===r.id&&x.id!==id))throw Error('Service code already exists.');if(id)data.rows=data.rows.map(x=>x.id===id?r:x);else data.rows.push(r);$('service-dialog').close();persist((id?'Edited ':'Added ')+r.id)}catch(err){$('service-error').textContent=err.message}});
  $('clinic-form').addEventListener('submit',e=>{e.preventDefault();try{const c={};for(const k of Object.keys(constants.clinic))c[k]=$('cfg-'+k).value;const p=c.phone.trim();if(p&&p!=='0000000000'&&!normalisePhone(p))throw Error('Enter a valid Indian mobile number or use 0000000000 for demo.');data.clinic=cleanClinic(c);persist('Updated clinic and contact settings')}catch(err){notify(err.message)}});
  $('sample-message').addEventListener('click',()=>{$('chat-input').value='CONSULT 650\nCBC 400';$('chat-input').focus()});
  $('chat-input').addEventListener('input',()=>{draft=null;$('apply-chat').hidden=true;$('chat-preview').replaceChildren()});
  $('chat-form').addEventListener('submit',e=>{e.preventDefault();const box=$('chat-preview');box.replaceChildren();draft=null;$('apply-chat').hidden=true;try{draft=parseMessage($('chat-input').value,data.rows);box.append(el('strong','Review these changes:'));for(const u of draft)box.append(el('p',u.name+': '+formatPrice(u.old)+' → '+formatPrice(u.price)));$('apply-chat').hidden=false}catch(err){box.append(el('p',err.message,'error'))}});
  $('apply-chat').addEventListener('click',()=>{if(!draft)return;const updates=draft;for(const u of updates){const r=data.rows.find(x=>x.id===u.id);if(!r||r.price!==u.old){notify('Rates changed since the preview. Please preview again.');draft=null;$('apply-chat').hidden=true;return}}for(const u of updates)data.rows.find(x=>x.id===u.id).price=u.price;persist('Simulated WhatsApp update: '+updates.map(u=>u.id+' '+u.old+'→'+u.price).join(', '));$('chat-input').value=''});
  $('export-data').addEventListener('click',downloadJson);$('reset-data').addEventListener('click',()=>{if(confirm('Reset all local demo data to the original samples?')){data=initial();try{localStorage.removeItem(key)}catch{};draft=null;$('chat-preview').replaceChildren();$('apply-chat').hidden=true;renderAll();notify('Demo reset. Existing shared snapshots are unchanged.')}});
  renderAll();
 }else renderPatient();
}
if(typeof module==='object'&&module.exports){module.exports={constants,initial,cleanRow,cleanState,snapshot,restoreSnapshot,parseMessage,normalisePhone,isPrice,formatPrice}}
if(typeof document!=='undefined')setup();
