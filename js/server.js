(()=>{
if(!window.fisaApi)return;
const TABEL=Object.keys(TABS).filter(k=>!['rcpt','kopi','tstok','tmasuk','tkeluar','denah'].includes(k)),lokal={add:Data.add,update:Data.update,remove:Data.remove};
let antre=[],jalan=false,aktif=false,dimuat=0,modul=0;const versi={};
const info=document.createElement('div');info.setAttribute('role','status');info.style.cssText='padding:6px 0';
const teks=document.createElement('span'),ulang=document.createElement('button');ulang.type='button';ulang.className='btn';ulang.textContent='Coba kirim ulang';ulang.hidden=true;
info.append(teks,' ',ulang);document.querySelector('main').prepend(info);
const status=m=>{teks.textContent=m};

async function muat(){if(!aktif||antre.length)return;const m=mod;modul=m;dimuat=Date.now();status('Memuat data server…');
 const tables=TABEL.filter(t=>TABS[t].m===m),r=await fisaApi('data.listMany',{tables});
 if(r.code==='SESSION'){location.reload();return}
 if(!aktif||antre.length)return;
 if(!r.ok){status('Gagal memuat: '+r.message);dimuat=0;return}
 tables.forEach(t=>{const angka=TABS[t].c.filter(c=>c[2]==='number').map(c=>c[0]);
  db.t[t]=(r.result[t]||[]).map(x=>{versi[x.id]=x.version;angka.forEach(k=>{if(x[k]!=='')x[k]=Number(x[k])});return x})});
 save();view();status('Data server diperbarui '+new Date().toLocaleTimeString('id-ID'))}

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

addEventListener('beforeunload',e=>{if(antre.length){e.preventDefault();e.returnValue=''}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='keluar'&&antre.length){e.stopImmediatePropagation();toast('Masih ada perubahan yang belum tersimpan di server');return}
 if(b.dataset.m||b.dataset.t)setTimeout(()=>{if(mod!==modul||Date.now()-dimuat>15000)muat()})},true);
document.addEventListener('fisa-sesi',e=>{aktif=!!e.detail;antre=[];ulang.hidden=true;status('');TABEL.forEach(t=>db.t[t]=[]);save();view();if(aktif)muat()});
})();
