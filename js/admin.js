(()=>{
if(!window.fisaApi)return;
const MODUL=[['m1','Front Desk'],['m2','Mess & Housekeeping'],['m3','Training & Fasilitas'],['m4','Catering'],['m5','Stok & Logistik'],['m6','Maintenance'],['m7','Arsip']],AKSI=['view','create','edit','delete'];
const el=(tag,props,...anak)=>{const e=Object.assign(document.createElement(tag),props||{});e.append(...anak.filter(x=>x!=null));return e};
const tombol=(teks,fn)=>el('button',{type:'button',className:'btn',textContent:teks,onclick:async e=>{const b=e.currentTarget;b.disabled=true;try{await fn()}finally{b.disabled=false}}});
const panel=el('div',{id:'admin',hidden:true});
panel.style.cssText='position:fixed;inset:0;z-index:90;overflow:auto;background:Canvas;color:CanvasText;padding:16px';
document.body.append(panel);
let users=[],cari='';
const pesan=el('p',{role:'status'}),isi=el('div');
panel.append(el('div',null,el('h2',{textContent:'Kelola Pengguna'}),tombol('Tutup',()=>{panel.hidden=true}),' ',tombol('Daftar akun',daftar),' ',tombol('Tambah akun',()=>formAkun()),' ',tombol('Riwayat',riwayat)),pesan,isi);

async function minta(aksi,data){pesan.textContent='Memproses…';const r=await fisaApi(aksi,data);
 if(r.code==='SESSION'){location.reload();return null}
 pesan.textContent=r.ok?'':r.message;return r.ok?r.result:null}
async function daftar(){const r=await minta('users.list');if(!r)return;users=r;tabel()}
function tabel(){const kotak=el('input',{placeholder:'Cari username, role, status',value:cari}),badan=el('div');
 const gambar=()=>{badan.replaceChildren(...users.filter(u=>(u.username+' '+u.role+' '+u.account_status).includes(cari)).map(u=>el('div',{style:'border-bottom:1px solid GrayText;padding:8px 0'},
  el('b',{textContent:u.username}),` · ${u.role} · ${u.account_status==='active'?'aktif':'nonaktif'} · login terakhir: ${u.last_login?new Date(u.last_login).toLocaleString('id-ID'):'belum pernah'} `,
  tombol('Ubah',()=>formAkun(u)),' ',u.role==='operator'?tombol('Izin',()=>formIzin(u)):null)))};
 kotak.oninput=()=>{cari=kotak.value.toLowerCase();gambar()};gambar();isi.replaceChildren(kotak,badan)}

function formAkun(u){const nama=el('input',{value:u?u.username:'',autocomplete:'off'}),sandi=el('input',{type:'password',autocomplete:'new-password'}),
 role=el('select',null,new Option('Operator','operator'),new Option('Administrator','admin')),status=el('select',null,new Option('Aktif','active'),new Option('Nonaktif','inactive'));
 if(u){role.value=u.role;status.value=u.account_status}
 pesan.textContent='';
 isi.replaceChildren(el('div',{style:'display:grid;gap:8px;max-width:340px'},el('label',null,'Username ',nama),el('label',null,u?'Password baru (kosongkan jika tetap) ':'Password (minimal 10 karakter) ',sandi),el('label',null,'Role ',role),u?el('label',null,'Status ',status):null,
  tombol('Simpan',async()=>{const d={username:nama.value,role:role.value};if(sandi.value)d.password=sandi.value;
   if(u){d.user_id=u.user_id;d.account_status=status.value}
   if(await minta(u?'users.update':'users.create',d)){await daftar();pesan.textContent='Akun disimpan.'}})))}

async function formIzin(u){const awal=await minta('permissions.get',{user_id:u.user_id});if(!awal)return;
 const cek={},baris=MODUL.map(([id,nama])=>{cek[id]={};return el('tr',null,el('th',{textContent:nama,style:'text-align:left'}),...AKSI.map(a=>{const c=el('input',{type:'checkbox',checked:!!awal[id][a],ariaLabel:nama+' '+a});c.dataset.k=id+'-'+a;cek[id][a]=c;return el('td',{style:'text-align:center;padding:6px'},c)}))});
 const pasang=p=>MODUL.forEach(([id])=>AKSI.forEach(a=>cek[id][a].checked=!!(p&&p[id][a])));
 const salin=el('select',null,new Option('Salin izin dari…',''),...users.filter(x=>x.role==='operator'&&x.user_id!==u.user_id).map(x=>new Option(x.username,x.user_id)));
 salin.onchange=async()=>{if(!salin.value)return;const p=await minta('permissions.get',{user_id:salin.value});if(p){pasang(p);pesan.textContent='Izin disalin. Klik Simpan untuk menerapkan.'}};
 isi.replaceChildren(el('h3',{textContent:'Izin: '+u.username}),el('div',{style:'overflow-x:auto'},el('table',null,el('tr',null,el('th'),...['View','Create','Edit','Delete'].map(t=>el('th',{textContent:t}))),...baris)),salin,' ',
  tombol('Reset',()=>{pasang(null);pesan.textContent='Semua dikosongkan. Klik Simpan untuk menerapkan.'}),' ',tombol('Batal',()=>{pasang(awal);pesan.textContent='Perubahan dibatalkan.'}),' ',
  tombol('Simpan',async()=>{let n=0;for(const[id]of MODUL){const p=Object.fromEntries(AKSI.map(a=>[a,cek[id][a].checked]));
    if(AKSI.every(a=>p[a]===!!awal[id][a]))continue;
    if(!await minta('permissions.set',{user_id:u.user_id,module:id,permissions:p})){pesan.textContent+=' Sebagian mungkin sudah tersimpan.';return}
    awal[id]=p;n++}
   pesan.textContent=n?n+' modul diperbarui.':'Tidak ada perubahan.'}))}

async function riwayat(){const r=await minta('audit.list');if(!r)return;
 isi.replaceChildren(...r.map(x=>{const t=users.find(u=>u.user_id===x.record_id);return el('div',{textContent:`${new Date(x.timestamp).toLocaleString('id-ID')} · ${x.username||'-'} · ${x.action}${t?' → '+t.username:''} · ${x.status}${x.description?' · '+x.description:''}`,style:'padding:4px 0;border-bottom:1px solid GrayText'})}))}

const buka=el('button',{type:'button',className:'btn',id:'kelola',textContent:'Kelola Pengguna',hidden:true,onclick:()=>{panel.hidden=false;daftar()}});
document.querySelector('header.top').append(buka);
document.addEventListener('fisa-sesi',e=>{buka.hidden=e.detail!=='admin';if(e.detail!=='admin'){panel.hidden=true;isi.replaceChildren();users=[]}});
})();
