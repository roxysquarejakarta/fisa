/* Serah terima shift, backup, dan restore. */
(()=>{
const box=document.createElement('div');box.className='modal';document.body.append(box);
const close=()=>box.classList.remove('open');
const show=(judul,isi)=>{box.innerHTML=`<div class="box" style="max-width:560px"><h2>${judul}</h2>${isi}<div class="acts"><button class="btn" id="sb_x">Tutup</button></div></div>`;box.classList.add('open');$('sb_x').onclick=close};
const now=()=>new Date().toLocaleString('sv-SE',{timeZone:'Asia/Jakarta'}).slice(0,16);
const hex=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');

/* ---------- Serah terima ---------- */
const ST=['Belum','Proses','Selesai'];
function handover(){const {me,users}=FISA,H=db.handover||[],[tgl,jam]=now().split(' ');
 const area=(id,l)=>`<label for="${id}">${l}</label><textarea id="${id}" rows="2"></textarea>`;
 show('Serah Terima Shift',`<label for="h_to">Diserahkan kepada</label><select id="h_to">${users().filter(u=>u!==me().username).map(u=>`<option>${esc(u)}</option>`).join('')}</select>
 <label for="h_tgl">Tanggal</label><input id="h_tgl" type="date" value="${tgl}"><label for="h_jam">Jam</label><input id="h_jam" type="time" value="${jam}">
 ${area('h_cat','Catatan operasional')}${area('h_sisa','Pekerjaan belum selesai')}${area('h_kendala','Kendala')}
 <div class="acts"><button class="btn p" id="h_ok">Serahkan</button></div><h2 style="margin-top:16px">Riwayat</h2>`+
 (H.length?H.slice(0,30).map(h=>`<div style="border-top:1px solid var(--bd);padding:8px 0;font-size:13px"><b>${esc(h.tanggal)} ${esc(h.jam)} · ${esc(h.penyerah)} → ${esc(h.penerima)}</b>
 ${[['Catatan',h.catatan],['Belum selesai',h.belumSelesai],['Kendala',h.kendala]].filter(x=>x[1]).map(x=>`<div>${x[0]}: ${esc(x[1])}</div>`).join('')}
 <div>${h.diterimaPada?'Diterima '+esc(h.diterimaPada):h.penerima===me().username?`<button class="btn" data-terima="${h.id}">Terima</button>`:'Belum diterima'}
 <select data-st="${h.id}" aria-label="Status tindak lanjut">${ST.map(s=>`<option${s===h.tindakLanjut?' selected':''}>${s}</option>`).join('')}</select></div></div>`).join(''):'<p>Belum ada riwayat.</p>'));
 $('h_ok').onclick=()=>{const v=i=>$(i).value.trim();if(!v('h_to'))return toast('Belum ada akun penerima di komputer ini');if(!v('h_cat'))return toast('Isi catatan operasional');
  (db.handover=db.handover||[]).unshift({id:Date.now(),penyerah:me().username,penerima:v('h_to'),tanggal:v('h_tgl'),jam:v('h_jam'),catatan:v('h_cat'),belumSelesai:v('h_sisa'),kendala:v('h_kendala'),tindakLanjut:'Belum',diterimaPada:null});save();handover();toast('Serah terima disimpan')};
 box.querySelectorAll('[data-terima]').forEach(b=>b.onclick=()=>{db.handover.find(h=>h.id==b.dataset.terima).diterimaPada=now();save();handover()});
 box.querySelectorAll('[data-st]').forEach(s=>s.onchange=()=>{db.handover.find(h=>h.id==s.dataset.st).tindakLanjut=s.value;save()})}

/* ---------- Backup & restore (Administrator) ---------- */
async function download(){const data=JSON.parse(JSON.stringify(db)),waktu=now();
 const f={format:'fisa-backup',schemaVersion:1,dibuatPada:waktu,dibuatOleh:FISA.me().username,checksum:await hex(JSON.stringify(data)),data};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(f)],{type:'application/json'}));a.download=`fisa-backup-${waktu.replace(/[ :]/g,'-')}.json`;a.click()}
async function validate(text){let f;try{f=JSON.parse(text)}catch(e){throw Error('File bukan JSON yang sah.')}
 const d=f&&f.data;if(!f||f.format!=='fisa-backup'||f.schemaVersion!==1||!d)throw Error('Bukan file backup FISA.');
 if(await hex(JSON.stringify(d))!==f.checksum)throw Error('Isi file berubah atau rusak (checksum tidak cocok).');
 if(!d.t||!Array.isArray(d.r)||!d.lb||Object.keys(TABS).some(k=>!TABS[k].d&&!Array.isArray(d.t[k])))throw Error('Struktur data tidak lengkap.');return f}
async function restore(text){const f=await validate(text);
 if(!confirm(`Pulihkan backup ${f.dibuatPada} oleh ${f.dibuatOleh}? Data sekarang akan diganti. Kondisi sekarang diunduh dulu.`))return false;
 await download();const keep={audit:db.audit,backups:db.backups};db=Object.assign(f.data,keep);
 FISA.log('restore','backup '+f.dibuatPada);recalc();save();view();return true}
function backup(){const B=db.backups||[];
 show('Backup & Restore',`<div class="acts" style="justify-content:flex-start"><button class="btn p" id="b_new">Unduh Backup JSON</button></div>
 <label for="b_file">Pulihkan dari file backup</label><input id="b_file" type="file" accept=".json"><p id="b_err" role="alert" style="color:var(--red);font-size:13px"></p>
 <h2>Riwayat backup</h2>${B.length?B.slice(0,20).map(b=>`<div style="font-size:13px;padding:4px 0">${esc(b.waktu)} · ${esc(b.oleh)}</div>`).join(''):'<p>Belum ada.</p>'}`);
 $('b_new').onclick=async()=>{await download();(db.backups=db.backups||[]).unshift({waktu:now(),oleh:FISA.me().username});save();backup()};
 $('b_file').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(await restore(await file.text())){close();toast('Data dipulihkan')}}catch(x){$('b_err').textContent=x.message}}}

window.FISAmenu=bar=>{const add=(id,l,fn)=>{const b=document.createElement('button');b.className='mod';b.id=id;b.textContent=l;b.onclick=fn;bar.insertBefore(b,bar.querySelector('#g_out'))};
 add('sb_h','Serah Terima Shift',handover);if(FISA.me().role==='admin')add('sb_b','Backup & Restore',backup)};
window.FISArestore=restore;
})();
