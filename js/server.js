(()=>{
if(!window.fisaApi)return;
const TABEL=Object.keys(TABS).filter(k=>!['rcpt','kopi','tstok','tmasuk','tkeluar','denah'].includes(k)),lokal={add:Data.add,update:Data.update,remove:Data.remove};
let antre=[],jalan=false,aktif=false,dimuat=0,modul=0;const versi={};
const info=document.createElement('div');info.setAttribute('role','status');info.style.cssText='padding:6px 0';
const teks=document.createElement('span'),ulang=document.createElement('button');ulang.type='button';ulang.className='btn';ulang.textContent='Coba kirim ulang';ulang.hidden=true;
info.append(teks,' ',ulang);document.querySelector('main').prepend(info);
const status=m=>{teks.textContent=m};

async function muat(){if(!aktif||antre.length)return;const m=mod;modul=m;dimuat=Date.now();status('Memuat data server…');
 const umum=TABEL.filter(t=>TABS[t].m===m),khusus=KHUSUS[m]||[];memuat=true;
 const r=await fisaApi('data.listMany',{tables:umum.concat(khusus)});memuat=false;
 if(r.code==='SESSION'){location.reload();return}
 if(!aktif||antre.length)return;
 if(!r.ok){status('Gagal memuat: '+r.message);dimuat=0;return}
 if(m===1)db.lb={r:{},n:[]};
 if(m===5){db.sa={};db.t.kopi=[]}
 khusus.forEach(t=>terima(t,r.result[t]||[]));
 umum.forEach(t=>{const angka=TABS[t].c.filter(c=>c[2]==='number').map(c=>c[0]);
  db.t[t]=(r.result[t]||[]).map(x=>{versi[x.id]=x.version;angka.forEach(k=>{if(x[k]!=='')x[k]=Number(x[k])});return x})});
 if(m===5)recalc();
 khusus.forEach(t=>dasar[t]=new Map(ratakan[t]().map(([id,row])=>[id,JSON.stringify(row)])));
 asli();view();status('Data server diperbarui '+new Date().toLocaleTimeString('id-ID'))}

async function kirim(){if(jalan)return;jalan=true;ulang.hidden=true;let gagal='';
 while(antre.length&&aktif){const j=antre[0];status('Menyimpan ke server… ('+antre.length+' antrean)');
  const d=Object.assign({},j.data);if(j.op!=='create')d.version=versi[d.id];
  const r=await fisaApi('data.'+j.op,d);
  if(r.code==='NETWORK'||r.code==='SERVER'){jalan=false;ulang.hidden=false;status('BELUM tersimpan di server ('+antre.length+'). '+r.message);return}
  if(r.code==='SESSION'){location.reload();return}
  antre.shift();if(r.ok)versi[r.result.id]=r.result.version;else gagal=r.message}
 jalan=false;
 if(gagal){await muat();toast('Ditolak server: '+gagal);status('Perubahan ditolak server: '+gagal)}else status('Tersimpan di server.')}
const tambah=(op,data)=>{antre.push({op,data});kirim()};
ulang.onclick=kirim;

Data.add=(t,row)=>{const o=lokal.add.call(Data,t,row);if(aktif&&TABEL.includes(t))tambah('create',{table:t,row:o});return o};
Data.update=(t,id,v)=>{const o=lokal.update.call(Data,t,id,v);if(o&&aktif&&TABEL.includes(t))tambah('update',{table:t,id:o.id,row:v});return o};
Data.remove=(t,id)=>{lokal.remove.call(Data,t,id);if(aktif&&TABEL.includes(t))tambah('delete',{table:t,id:String(id)})};

/* Denah dan Logbook: bandingkan isi sebelum dan sesudah save(), lalu kirim selisihnya. */
const KHUSUS={1:['lbhead','lbitem','lbnote'],2:['denah'],5:['kopi','stokawal']},asli=save;let dasar={},ada=new Set(),memuat=false;
const teksPet=p=>p.map(x=>x.n+(x.off?' (OFF)':'')).join(', ');
const pilih=(o,k)=>Object.fromEntries(k.map(f=>[f,String(o[f]??'')]));
const ratakan={denah:()=>db.r.map(x=>['R'+x.n,pilih(x,['n','s','g'])]),
 lbhead:()=>Object.entries(db.lb.r).map(([t,R])=>['H'+t,{tanggal:t,pet:teksPet(R.pet),shift:R.shift,status:R.status}]),
 lbitem:()=>Object.entries(db.lb.r).flatMap(([t,R])=>R.items.map(x=>[String(x.id),Object.assign({tanggal:t},pilih(x,['jam','teks','kat','pet','tag']))])),
 lbnote:()=>db.lb.n.map(x=>[String(x.id),pilih(x,['box','teks','tgl','st','done'])])};
const KOPI=['tanggal','barang','jenis','tambah','ambil','kt','ka','petugas','peminjam','spinjam','ketpinjam','tglkembali'];
ratakan.kopi=()=>db.t.kopi.filter(x=>!x.der).map(x=>[String(x.id),pilih(x,KOPI)]);
ratakan.stokawal=()=>Object.entries(db.sa||{}).flatMap(([m,o])=>Object.entries(o).filter(([,e])=>e.ed).map(([b,e])=>['S'+m+'-'+skOf(b)[0],{bulan:m,barang:b,v:String(e.v),ed:'1'}]));
const kosong=h=>!h.pet&&h.shift==='1-2'&&h.status==='Draft';
function banding(){const ops=[];
 for(const t in dasar){const kini=new Map(ratakan[t]());
  kini.forEach((row,id)=>{const lama=dasar[t].get(id),j=JSON.stringify(row);if(lama===j)return;
   if(ada.has(id))ops.push(['update',{table:t,id,row}]);
   else if(!(t==='lbhead'&&kosong(row))){ada.add(id);ops.push(['create',{table:t,row:Object.assign({id},row)}])}
   dasar[t].set(id,j)});
  dasar[t].forEach((j,id)=>{if(!kini.has(id)){dasar[t].delete(id);ops.push(['delete',{table:t,id}])}})}
 /* kepala laporan lebih dulu, agar buka arsip diproses sebelum isinya */
 ops.sort((a,b)=>(b[1].table==='lbhead')-(a[1].table==='lbhead')).forEach(o=>tambah(o[0],o[1]))}
save=function(){asli();if(aktif)banding()};
const kamarKosong=()=>db.r.forEach(x=>{x.s='Kosong';x.g=''});
function terima(t,rows){rows.forEach(x=>{versi[x.id]=x.version;ada.add(x.id)});
 if(t==='denah'){kamarKosong();rows.forEach(x=>{const k=db.r.find(y=>y.n===x.n);if(k){k.s=x.s;k.g=x.g}})}
 if(t==='lbhead')rows.forEach(x=>{db.lb.r[x.tanggal]={pet:x.pet.split(', ').filter(Boolean).map(s=>({n:s.replace(' (OFF)',''),off:s.endsWith(' (OFF)')?1:0})),shift:x.shift,status:x.status,items:[]}});
 if(t==='lbitem')rows.forEach(x=>{(db.lb.r[x.tanggal]||(db.lb.r[x.tanggal]={pet:[],shift:'1-2',status:'Draft',items:[]})).items.push(x)});
 if(t==='lbnote')db.lb.n=rows;
 if(t==='kopi')db.t.kopi=rows.map(x=>Object.assign(x,{tambah:Number(x.tambah)||0,ambil:Number(x.ambil)||0,v:5}));
 if(t==='stokawal')rows.forEach(x=>{(db.sa[x.bulan]||(db.sa[x.bulan]={}))[x.barang]={v:Number(x.v),lock:true,ed:x.ed==='1'}})}
addEventListener('beforeunload',e=>{if(antre.length){e.preventDefault();e.returnValue=''}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(aktif&&(b.id==='kosong'||(memuat&&(b.id==='add'||Object.keys(b.dataset).some(k=>['d','cy','n','lb'].includes(k)))))){e.stopImmediatePropagation();e.preventDefault();toast(b.id==='kosong'?'Mulai kosong hanya untuk mode lokal':'Tunggu, data sedang dimuat');return}
 if(b.id==='keluar'&&antre.length){e.stopImmediatePropagation();toast('Masih ada perubahan yang belum tersimpan di server');return}
 if(b.dataset.m||b.dataset.t)setTimeout(()=>{if(mod!==modul||Date.now()-dimuat>15000)muat()})},true);
document.addEventListener('fisa-sesi',e=>{aktif=!!e.detail;antre=[];dasar={};ada=new Set();memuat=false;ulang.hidden=true;status('');TABEL.forEach(t=>db.t[t]=[]);db.lb={r:{},n:[]};db.t.kopi=[];db.sa={};recalc();kamarKosong();asli();view();if(aktif)muat()});
})();
