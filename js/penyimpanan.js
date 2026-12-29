/* ---------- State & penyimpanan ---------- */
const KEY='lcfd_v6';let db=null;
function build(){const d={t:{},r:[]};for(const k in TABS){seed=2026+k.length*7;d.t[k]=mkRows(k)}
 seed=99;d.r=ALL.map(n=>{const s=rnd();const st=s<.5?'Terisi':s<.8?'Kosong':s<.93?'Kotor':'Rusak';return{n,s:st,g:st==='Terisi'?nama():''}});d.lb=mkLb();return d}
let KUNCI_SIMPAN=false;
function warn(m){let w=$('warn');if(!w){w=document.createElement('div');w.id='warn';w.setAttribute('role','alert');w.style.cssText='border:2px solid var(--bad);background:var(--bad-t);padding:10px 12px;margin-bottom:12px;border-radius:8px';document.querySelector('main').prepend(w)}w.textContent=m}
const valid=d=>d&&d.t&&typeof d.t==='object'&&Array.isArray(d.r);
function load(){let x=null;
 try{x=localStorage.getItem(KEY)}catch(e){KUNCI_SIMPAN=true;warn('Penyimpanan browser tidak bisa dibaca. Perubahan tidak akan disimpan.')}
 if(x){try{db=JSON.parse(x)}catch(e){db=null}
  if(!valid(db)){db=build();KUNCI_SIMPAN=true;warn('Data tersimpan rusak atau tidak dikenali. Data asli tidak ditimpa, dan perubahan tidak akan disimpan. Klik Ekspor data untuk mengambil salinannya.');return}
  const K=db.t.kopi;if(!K||(K.length&&K[0].v!==5)){try{localStorage.setItem(KEY+'_cadangan',x)}catch(e){KUNCI_SIMPAN=true;warn('Data berformat lama tidak bisa dicadangkan, jadi perubahan tidak akan disimpan.')}}
  if(!db.lb)db.lb={r:{},n:[]};(db.t.tamu||[]).forEach(o=>{if('identitas' in o)return;const x=String(o.id),asli=typeof o.id==='number'||/^n\d{13}-/.test(x);o.identitas=asli?'':x;if(!asli)o.id=newId()});if(!(K&&!K.length))migrateStock();['tstok','tmasuk','tkeluar'].forEach(k=>{db.t[k]=[]});if(db.t.ck9&&db.t.ck9[0]&&!('l_lantai' in db.t.ck9[0]))delete db.t.ck9;['cekmess','cfit','ckar','cr9','ck9'].forEach(k=>(db.t[k]||[]).forEach(r=>{for(const f in r)if(r[f]==='P')r[f]='√'}));for(const k in TABS)if(!db.t[k]){seed=2026+k.length*7;db.t[k]=mkRows(k)}}
 else db=build()}
function save(){if(KUNCI_SIMPAN)return;try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){warn('Gagal menyimpan: penyimpanan browser penuh atau diblokir. Perubahan terakhir belum tersimpan. Klik Ekspor data sekarang.')}}
function ekspor(){let x;if(KUNCI_SIMPAN){try{x=localStorage.getItem(KEY)}catch(e){}}x=x||JSON.stringify(db);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([x],{type:'application/json'}));a.download='fisa-data-'+todayISO()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
let siapKosong=0;
function mulaiKosong(b){if(KUNCI_SIMPAN){toast('Tidak bisa: penyimpanan sedang dikunci');return}
 if(Date.now()-siapKosong>5000){siapKosong=Date.now();b.textContent='Klik lagi untuk mengosongkan';setTimeout(()=>b.textContent='Mulai kosong',5000);return}
 try{localStorage.setItem(KEY+'_cadangan',JSON.stringify(db))}catch(e){toast('Cadangan gagal, data tidak dikosongkan');return}
 const t={};for(const k in TABS)t[k]=[];db={t,r:ALL.map(n=>({n,s:'Kosong',g:''})),lb:{r:{},n:[]},sa:{}};siapKosong=0;b.textContent='Mulai kosong';recalc();save();pg=1;q='';view();toast('Data dikosongkan')}
let mod=1,tab='tamu',q='',pg=1,armed=null;const PER=10;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)}
const cls=v=>/^(OK|Bersih|Selesai|Done|Completed|Sudah Diambil|Aktif|Check-out|Denda Lunas|Ditemukan|Kunci Baru Dibuat|Diganti|Archived|√|Baik|Diterima|Ya|Aman|Sudah Dikembalikan|Diarsipkan|Tersimpan)$/.test(v)?'g':/^(Belum Diganti|Perlu Ulang|Perlu Cek|Kosong|X|Pending|Ada Gangguan|Terlambat|Belum Diambil|Rusak|Perlu Servis|Nonaktif|Tidak|Mati|Perlu Tindakan|Open|Perlu Dilengkapi|Minus)$/.test(v)?'r':'w';

