(()=>{
const KUNCI='fisa_sesi';
let token='',user=null,izin={};
try{token=sessionStorage.getItem(KUNCI)||''}catch(e){}
if(!FISA_API_URL){warn('Mode lokal: URL backend belum diisi di js/config.js, login belum aktif.');return}

async function api(action,data){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),30000);
 try{const r=await fetch(FISA_API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,data,token}),signal:c.signal});
  return await r.json()}
 catch(e){return{ok:false,code:'NETWORK',message:'Server tidak bisa dihubungi. Periksa koneksi, lalu coba lagi.'}}
 finally{clearTimeout(t)}}

window.fisaApi=api;
const kabar=r=>document.dispatchEvent(new CustomEvent('fisa-sesi',{detail:r}));
const layar=document.createElement('div');layar.id='login';
layar.style.cssText='position:fixed;inset:0;z-index:100;background:Canvas;color:CanvasText;display:flex;align-items:center;justify-content:center;padding:20px';
layar.innerHTML='<form style="display:grid;gap:10px;width:100%;max-width:320px"><h2 style="margin:0">Masuk FISA</h2><label>Username<input name="u" autocomplete="username" required style="width:100%"></label><label>Password<input name="p" type="password" autocomplete="current-password" required style="width:100%"></label><p role="alert" style="margin:0;color:var(--bad)"></p><button class="btn">Masuk</button></form>';
document.body.appendChild(layar);
const form=layar.querySelector('form'),pesan=layar.querySelector('p'),tombol=form.querySelector('button');
const app=[...document.body.children].filter(x=>x!==layar&&x.tagName!=='SCRIPT');
function kunci(y){layar.style.display=y?'flex':'none';app.forEach(x=>x.inert=y)}

const admin=()=>user&&user.role==='admin';
const boleh=(m,a)=>admin()||!!(izin['m'+m]&&izin['m'+m][a]);
function aksi(b){const l=b.dataset.lb;
 if(b.id==='add'||l==='ak'||l==='an')return'create';
 if(b.dataset.d!==undefined||l==='di'||l==='dn')return'delete';
 if(b.dataset.cy!==undefined||b.dataset.n!==undefined||(l&&l!=='pr'))return'edit';
 return null}
/* Hanya kenyamanan tampilan. Penegakan izin ada di backend (Tahap 3). */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||layar.contains(b)||b.id==='keluar')return;
 const a=aksi(b);if(a&&!boleh(mod,a)){e.stopImmediatePropagation();e.preventDefault();toast('Anda tidak punya izin untuk tindakan ini')}},true);
function terapkan(){
 document.querySelectorAll('[data-m]').forEach(b=>{const h=+b.dataset.m<=7&&!boleh(+b.dataset.m,'view');if(b.hidden!==h)b.hidden=h});
 document.querySelectorAll('button').forEach(b=>{const a=aksi(b);if(a){const h=!boleh(mod,a);if(h&&b.style.visibility!=='hidden')b.style.visibility='hidden';else if(!h&&b.style.visibility)b.style.visibility=''}});
 ['exp','kosong'].forEach(i=>{const b=document.getElementById(i);if(b)b.hidden=!admin()})}
new MutationObserver(()=>{if(user)terapkan()}).observe(document.querySelector('main').parentNode,{childList:true,subtree:true});

const out=document.createElement('button');out.className='btn';out.id='keluar';out.type='button';
document.querySelector('header.top').appendChild(out);
function selesai(msg){token='';user=null;izin={};try{sessionStorage.removeItem(KUNCI)}catch(e){}kabar('');form.reset();pesan.textContent=msg||'';kunci(true)}
out.onclick=async()=>{out.disabled=true;const r=await api('logout');out.disabled=false;
 if(!r.ok&&r.code==='NETWORK'){toast('Logout gagal: server tidak bisa dihubungi');return}selesai()};

function masuk(r){user=r.user;izin=r.permissions||{};out.textContent='Keluar ('+user.username+', '+(admin()?'Administrator':'Operator')+')';
 const m=[1,2,3,4,5,6,7].find(n=>boleh(n,'view'));
 if(!m){selesai('Akun ini belum diberi izin modul. Hubungi Administrator.');return}
 const nav=document.querySelector(`[data-m="${boleh(mod,'view')?mod:m}"]`);kunci(false);terapkan();kabar(user.role);if(nav)nav.click()}
form.onsubmit=async e=>{e.preventDefault();tombol.disabled=true;pesan.textContent='Memeriksa…';
 const r=await api('login',{username:form.elements.u.value,password:form.elements.p.value});tombol.disabled=false;form.elements.p.value='';
 if(!r.ok){pesan.textContent=r.message;return}
 token=r.token;try{sessionStorage.setItem(KUNCI,token)}catch(e){}pesan.textContent='';masuk(r)};

kunci(true);
if(token)setTimeout(()=>{pesan.textContent='Memeriksa sesi…';api('me').then(r=>{if(r.ok){pesan.textContent='';masuk(r)}else selesai(r.message)})},0);
})();
