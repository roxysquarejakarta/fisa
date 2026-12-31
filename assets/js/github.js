/* Penyimpanan GitHub, login, peran, dan audit log. Akun tersimpan per komputer; token terenkripsi dengan password. */
(()=>{
const AK='fisa_auth',SK='fisa_sha',DK='fisa_dirty',enc=new TextEncoder(),dec=new TextDecoder();
let me=null,sha=null,snap='',queue=Promise.resolve(),idle;
const cfg=()=>JSON.parse(localStorage.getItem(AK)||'null');
const b64=u=>{let s='';new Uint8Array(u).forEach(c=>s+=String.fromCharCode(c));return btoa(s)};
const ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function key(pw,salt){const k=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function seal(pw,o){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 return{salt:b64(salt),iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(pw,salt),enc.encode(JSON.stringify(o))))}}
async function unseal(pw,b){return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub(b.iv)},await key(pw,ub(b.salt)),ub(b.ct))))}
const gh=(c,token,path,o={},accept='application/vnd.github+json')=>fetch(`https://api.github.com/repos/${c.owner}/${c.repo}${path}`,{cache:'no-store',...o,headers:{Authorization:'Bearer '+token,Accept:accept}});
async function pull(){const c=cfg(),m=await gh(c,me.token,'/contents/data/db.json',{},'application/vnd.github.object+json');
 if(m.status===404)return null;if(!m.ok)throw Error('GitHub '+m.status);const s=(await m.json()).sha;
 const r=await gh(c,me.token,'/git/blobs/'+s,{},'application/vnd.github.raw+json');if(!r.ok)throw Error('GitHub '+r.status);return{sha:s,data:await r.json()}}
function status(t){$('gs').textContent=t}
function push(msg){localStorage.setItem(DK,'1');status('Menyimpan…');const u=me;
 queue=queue.then(async()=>{const body={message:`${msg} oleh ${u.nama}`,content:b64(enc.encode(JSON.stringify(db))),author:{name:u.nama,email:u.username+'@fisa.local'}};if(sha)body.sha=sha;
  const r=await gh(cfg(),u.token,'/contents/data/db.json',{method:'PUT',body:JSON.stringify(body)});
  if(r.status===409||r.status===422){status('BENTROK');alert('Data di GitHub sudah diubah dari komputer lain. Logout lalu login lagi. Perubahan di komputer ini dicadangkan.');return}
  if(!r.ok)throw Error('GitHub '+r.status);sha=(await r.json()).content.sha;localStorage.setItem(SK,sha);localStorage.removeItem(DK);status('Tersimpan')})
 .catch(e=>{status('BELUM tersimpan ke GitHub');alert('Gagal menyimpan ke GitHub ('+e.message+'). Data masih ada di komputer ini.')});return queue}
/* Ringkasan perubahan dibanding keadaan terakhir */
function diff(){const a=JSON.parse(snap),out=[];let removed=0;
 for(const k in db.t){if(TABS[k]&&TABS[k].d)continue;const x=new Map((a.t[k]||[]).map(r=>[r.id,JSON.stringify(r)])),ids=new Set(db.t[k].map(r=>r.id));
  const add=db.t[k].filter(r=>!x.has(r.id)).length,upd=db.t[k].filter(r=>x.has(r.id)&&x.get(r.id)!==JSON.stringify(r)).length,del=[...x.keys()].filter(i=>!ids.has(i)).length;
  removed+=del;if(add+upd+del)out.push(`${k}: +${add} ubah ${upd} hapus ${del}`)}
 for(const k of ['r','lb','sa','handover','backups'])if(JSON.stringify(a[k])!==JSON.stringify(db[k]))out.push({r:'denah kamar',lb:'logbook',sa:'stok awal',handover:'serah terima',backups:'riwayat backup'}[k]);
 return{text:out.join('; '),removed}}
const log=(aksi,ringkasan)=>(db.audit=db.audit||[]).push({waktu:new Date().toISOString(),user:me.username,nama:me.nama,role:me.role,aksi,ringkasan});
const local=window.save;
window.save=()=>{if(!me)return local();const d=diff();if(!d.text)return local();
 if(d.removed&&me.role!=='admin'){db=JSON.parse(snap);setTimeout(()=>{view();alert('Hanya Administrator yang boleh menghapus data.')});return false}
 log('ubah',d.text);if(local()===false)return false;snap=JSON.stringify(db);push(d.text);return true};
/* Layar */
const box=document.createElement('div');box.className='modal';
const bar=document.createElement('div');bar.className='userbox';bar.hidden=true;
document.querySelector('aside').append(bar);document.body.append(box);
/* Modal memakai gaya FISA; layar login/pengaturan berlatar penuh agar data tidak terlihat. */
function ask(title,fields,ok,o={}){box.classList.add('open');box.style.background=me?'':'var(--bg)';box.style.zIndex=999;
 box.innerHTML=`<form class="box" novalidate><h2>${title}</h2>${fields.map(([id,l,t])=>`<label for="g_${id}">${l}</label><input id="g_${id}" type="${t||'text'}" autocomplete="off">`).join('')}<p id="g_err" role="alert" style="margin:10px 0 0;color:var(--red);font-size:13px"></p>${o.extra?`<div class="acts" style="justify-content:flex-start;flex-wrap:wrap">${o.extra}</div>`:''}<div class="acts">${me?'<button type="button" class="btn" id="g_x">Tutup</button>':''}<button class="btn p" id="g_ok">${o.ok||'Simpan'}</button></div></form>`;
 if(me)$('g_x').onclick=()=>box.classList.remove('open');
 box.querySelector('form').onsubmit=async e=>{e.preventDefault();const b=$('g_ok');if(b.disabled)return;const v={};fields.forEach(([id,,t])=>v[id]=t==='password'?$('g_'+id).value:$('g_'+id).value.trim());b.disabled=true;$('g_err').textContent='';
  try{await ok(v)}catch(x){$('g_err').textContent=x.message;b.disabled=false}};
 $('g_'+fields[0][0]).focus()}
const need=p=>{if(p.length<10)throw Error('Password minimal 10 karakter.')};
function setup(){ask('Pengaturan komputer ini (Administrator)',[['owner','Nama akun GitHub'],['repo','Repository data'],['token','Token fine-grained','password'],['user','Username Administrator'],['nama','Nama lengkap'],['pw','Password (min. 10 karakter)','password']],async v=>{
 need(v.pw);const c={owner:v.owner,repo:v.repo,users:{}},r=await gh(c,v.token,'');if(!r.ok)throw Error('Repository atau token ditolak ('+r.status+').');
 if(!(await r.json()).private&&!confirm('Repository data PUBLIK: semua orang bisa membacanya. Lanjut HANYA bila isinya data contoh. Lanjutkan?'))throw Error('Dibatalkan.');
 c.users[v.user]=await seal(v.pw,{token:v.token,role:'admin',nama:v.nama,username:v.user});localStorage.setItem(AK,JSON.stringify(c));login()},{ok:'Simpan & Lanjut'})}
function login(){ask('Login FISA',[['user','Username'],['pw','Password','password']],async v=>{
 const u=cfg().users[v.user];try{me=await unseal(v.pw,u)}catch(e){throw Error('Username atau password salah.')}
 try{await start()}catch(e){me=null;throw e}},{ok:'Login'})}
async function start(){const r=await pull();
 if(r){if(localStorage.getItem(DK)){if(r.sha===localStorage.getItem(SK)){sha=r.sha;snap=JSON.stringify(db)}else{localStorage.setItem('fisa_belum_terkirim',JSON.stringify(db));localStorage.removeItem(DK);alert('Ada perubahan lokal yang belum terkirim dan data GitHub lebih baru. Perubahan lokal dicadangkan; hubungi Administrator.')}}
  if(!localStorage.getItem(DK)){db=r.data;fixTamu();sha=r.sha;local();snap=JSON.stringify(db)}}
 else{if(me.role!=='admin'||!confirm('Data di GitHub masih kosong. Unggah data dari browser ini?'))throw Error('Data belum disiapkan Administrator.');snap=JSON.stringify(db)}
 box.classList.remove('open');bar.hidden=false;
 bar.innerHTML=`<b></b><small><i></i> · <span id="gs">Tersambung</span></small>${me.role==='admin'?'<button class="mod" id="g_adm">Akun & Audit</button>':''}<button class="mod" id="g_out">Logout</button>`;
 bar.querySelector('i').textContent=me.role==='admin'?'Administrator':'Receptionist';
 bar.querySelector('b').textContent=me.nama;$('g_out').onclick=logout;if(me.role==='admin')$('g_adm').onclick=admin;if(window.FISAmenu)FISAmenu(bar);
 log('login','');recalc();view();localStorage.setItem(SK,sha||'');push('Login');touch()}
async function logout(){await queue;location.reload()}
function touch(){clearTimeout(idle);if(me)idle=setTimeout(logout,15*60000)}
['click','keydown'].forEach(e=>document.addEventListener(e,touch,true));
function admin(){ask('Tambah / reset akun petugas',[['user','Username'],['nama','Nama lengkap'],['pw','Password baru','password']],async v=>{
 need(v.pw);if(!v.user||!v.nama)throw Error('Isi username dan nama.');if(v.user===me.username)throw Error('Gunakan username petugas, bukan akun Anda.');
 const c=cfg();c.users[v.user]=await seal(v.pw,{token:me.token,role:'receptionist',nama:v.nama,username:v.user});localStorage.setItem(AK,JSON.stringify(c));box.classList.remove('open');alert('Akun petugas tersimpan di komputer ini.')},
 {ok:'Simpan Akun',extra:'<button type="button" class="btn" id="g_del">Hapus akun ini</button><button type="button" class="btn" id="g_log">Unduh audit log</button>'});
 $('g_del').onclick=()=>{const c=cfg(),n=$('g_user').value.trim();if(n===me.username||!c.users[n])return $('g_err').textContent='Akun petugas tidak ditemukan.';delete c.users[n];localStorage.setItem(AK,JSON.stringify(c));$('g_err').textContent='Akun dihapus.'};
 $('g_log').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db.audit||[],null,1)],{type:'application/json'}));a.download='audit-log.json';a.click()}}
window.FISA={me:()=>me,users:()=>Object.keys(cfg().users),log};
cfg()?login():setup();
})();
