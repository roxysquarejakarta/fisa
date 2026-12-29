/* ---------- Logbook RCPT-8: Timeline Logbook ---------- */
let LBD='2026-12-18',MODE=null,LBC='';
const KAT=['Serah Terima','Paket','Maintenance','Training','Security','CSO','Lainnya'],TAGS=['','#OK','#Bubar','#FollowUp'];
const fmtD=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
const jm=s=>(s||'').slice(0,5).replace(':','.');
const addD=(s,n)=>{const[a,b,c]=s.split('-').map(Number),d=new Date(a,b-1,c+n);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const todayISO=()=>{const d=new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
LBD=todayISO();
function mkReport(o){
 seed=700+o;const it=[];let id=1;
 const add=(j,t,k,pt,tag)=>it.push({id:id++,jam:j,teks:t,kat:k,pet:pt||'Syarif',tag:tag||''});
 add('07:00','Masuk (Jeje)','Serah Terima','Jessica');
 add('07:00','Serah terima tugas dari Security Pagi (Agus Santosa)','Serah Terima','Jessica');
 add('07:00','Terpantau crew CSO Pagi Clearup area Lt. 7 8 9 (Wahyudi & Fathir)','CSO','Jessica');
 add('07:00','Buat JO (Makeup: 801 || Clearup: R. Jawa, R. Borneo), lalu diserahkan ke Wahyudi','CSO','Jessica');
 add('07:30','Pengambilan kunci Laundry o/ Bude Sulasmi','Lainnya','Jessica');
 const P=[
  ()=>['Mengganti Baterai #VingCard (A2 - 3 pcs) u/ Kamar '+kamar(),'Maintenance','#OK'],
  ()=>['Running AC u/ kamar-kamar '+kamar()+' '+kamar()+' '+kamar(),'Maintenance','#OK'],
  ()=>['Datang paket / snackbox untuk '+pick(RUANG),'Paket',''],
  ()=>['Check-in peserta training '+pick(TRN)+' ('+int(8,30)+' orang)','Training',''],
  ()=>['Rapatan Pak Agus (Office) ke Lt. 8 & 9','Lainnya','#Bubar'],
  ()=>['Patroli security Lt. 8 & 9 ('+pick(['Eza','Agus','Fathur'])+')','Security',''],
  ()=>['Kamar '+kamar()+' lapor AC bocor, diteruskan ke ME','Maintenance','#FollowUp'],
  ()=>['Pergantian shift, serah terima catatan','Serah Terima',''],
  ()=>['Paket '+pick(['dokumen','modul training'])+' untuk '+pick(RUANG)+' diserahkan ke penerima','Paket','#OK']
 ];
 for(let h=8;h<=22;h++){
  if(rnd()<.22)continue;
  const minutes=pick(['00','00','30']),n=int(2,4);
  for(let k=0;k<n;k++){const x=pick(P)();add(p2(h)+':'+minutes,x[0],x[1],pick(['Syarif','Jessica','Agus S.','Fathur']),x[2])}
 }
 add('23:00','Pemeriksaan akhir area lobby dan serah terima catatan untuk shift berikutnya','Serah Terima','Syarif');
 return{pet:[{n:'Jessica',off:0},{n:'Syarif',off:1}],shift:'1-2',status:o>0?'Archived':'Draft',items:it};
}
function mkLb(){
 const r={};for(let o=0;o<7;o++)r[dt(o)]=mkReport(o);
 const N=[
 ['7','Kran wastafel koridor Lt. 7 masih menetes meskipun sudah tutup kran.',9,'Masih Ada'],
 ['7','Kunci #VingCard Kamar 716 #Error, sudah diganti baterai & di-program tetap tidak dapat aktif saat di TAP-CARD. Progress unit handle dilepas & sudah dibuat BAP-nya.',14,'Progress'],
 ['7','Lampu koridor depan Kamar 708 berkedip.',3,'Masih Ada'],
 ['7','AC kamar 703A bocor, sudah lapor ME.',20,'Sudah Beres'],
 ['8','Kran wastafel depan pintu kaca Lobi 8 masih terus menetes meskipun sudah tutup kran.',11,'Masih Ada'],
 ['8','Speaker portable milik Lt. 8 di R. Fitness dibawa turun ke Basement u/ acara gym o/ ME (Pak Suhud).',16,'Progress'],
 ['8','Kunci #VingCard Kamar 848 #Error, sudah diganti baterai & di-program tetap tidak aktif. Handle dilepas, BAP dibuat.',25,'Progress'],
 ['8','Remote TV kamar 825 hilang.',5,'Masih Ada'],
 ['8','Karpet R. Sumatera bernoda, minta Washing.',2,'Masih Ada'],
 ['9','Proyektor R. Madura lampu redup.',7,'Masih Ada'],
 ['9','Mic wireless R. Bali sering putus.',4,'Progress'],
 ['T','Handuk kamar 821 kurang 2 pcs, minta tambahan ke CSO.',0,'Masih Ada'],
 ['T','Tamu kamar 840 minta check-out lebih awal pukul 05.00.',0,'Masih Ada']
 ];
 return{r,n:N.map((x,i)=>({id:i+1,box:x[0],teks:x[1],tgl:dt(x[2]),st:x[3],done:x[3]==='Sudah Beres'?dt(1):''}))};
}
function getR(){
 if(!db.lb)db.lb=mkLb();
 if(!db.lb.r)db.lb.r={};
 if(!db.lb.n)db.lb.n=[];
 if(!db.lb.r[LBD])db.lb.r[LBD]={pet:[],shift:'1-2',status:'Draft',items:[]};
 const R=db.lb.r[LBD];if(!Array.isArray(R.items))R.items=[];if(!Array.isArray(R.pet))R.pet=[];
 return R;
}
const NB={'7':'NOTES KOMPLAINAN LT. 7','8':'NOTES KOMPLAINAN LT. 8','9':'NOTES KOMPLAINAN LT. 9','T':'TERBARU'};
function logbook(){
 const R=getR(),lock=R.status==='Archived',dis=lock?' disabled':'',ql=q.toLowerCase();
 const its=R.items.filter(x=>(!LBC||x.kat===LBC)&&(!ql||String(x.teks).toLowerCase().includes(ql))).sort((a,b)=>a.jam.localeCompare(b.jam)||cmpId(a.id,b.id));
 const duty=R.pet.filter(p=>!p.off).map(p=>p.n);
 const tl=its.length?its.map(x=>`<div class="lbr"><div class="lbj">${jm(x.jam)}</div><div class="lbt">${esc(x.teks)} ${x.tag?`<b class="tg ${x.tag==='#OK'?'g':x.tag==='#Bubar'?'w':'r'}">${esc(x.tag)}</b>`:''}<span class="kt">${esc(x.kat||'Lainnya')}</span>${!duty.includes(x.pet)?` <span class="kt">o/ ${esc(x.pet||'-')}</span>`:''}${lock?'':`<span class="lba"><button class="del" data-lb="ei" data-id="${x.id}">Edit</button><button class="del${armed==='i'+x.id?' arm':''}" data-lb="di" data-id="${x.id}">${armed==='i'+x.id?'Yakin hapus?':'Hapus'}</button></span>`}</div></div>`).join(''):'<div class="empty">Belum ada kegiatan. Klik “+ Tambah Kegiatan”.</div>';
 const pk=db.t.paket.filter(p=>p.tanggal===LBD).sort((a,b)=>(a.jam||'').localeCompare(b.jam||''));
 const pkh=pk.length?pk.map(p=>`<div class="lbr"><div class="lbj">${jm(p.jam||'')}</div><div class="lbt"><b>${esc(p.pengirim)}</b> · ${esc(p.isi)} · untuk ${esc(p.tujuan)}${p.penerima?' · penerima: '+esc(p.penerima):''}<br><span class="kt">${esc(p.status)}</span>${p.resi?'':' <span class="kt">tanpa resi</span>'}</div></div>`).join(''):'<div class="empty">Tidak ada paket pada tanggal ini.</div>';
 const nb=b=>{
  /* Notes bersifat lintas-hari: seluruh komplain yang belum beres selalu terbawa ke laporan tanggal berikutnya. */
  const L=db.lb.n.filter(x=>x.box===b&&x.tgl<=LBD&&(x.st!=='Sudah Beres'||x.done===LBD));
  return`<section class="sec"><h3>${NB[b]}</h3>${L.length?L.map(x=>`<div class="nt${x.st==='Sudah Beres'?' dn':''}"><div class="tx">${esc(x.teks)}</div><small>Tanggal awal komplain: ${fmtD(x.tgl)}</small><br><span class="badge ${x.st==='Sudah Beres'?'g':x.st==='Masih Ada'?'r':'w'}">${esc(x.st)}</span>${lock?'':` <button class="del" data-lb="nb" data-id="${x.id}">${x.st==='Sudah Beres'?'Batal beres':'Tandai beres'}</button> <button class="del" data-lb="ne" data-id="${x.id}">Edit</button> <button class="del${armed==='n'+x.id?' arm':''}" data-lb="dn" data-id="${x.id}">${armed==='n'+x.id?'Yakin hapus?':'Hapus'}</button>`}</div>`).join(''):'<div class="empty">Tidak ada komplain aktif.</div>'}${lock?'':`<div style="padding:8px 12px"><button class="btn" data-lb="an" data-b="${b}">+ Tambah notes</button></div>`}</section>`;
 };
 return`<div class="lbh">
  <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><h2>LOGBOOK RECEPTIONIST · RCPT-8</h2><span class="badge ${lock?'g':'w'}" style="cursor:default">${R.status}</span></div>
  <div><label for="lbd">Tanggal:</label> <input type="date" id="lbd" value="${LBD}"> <b class="rcpt-print-date">${fmtD(LBD)}</b></div>
  <div><b>Petugas:</b> ${R.pet.map(p=>'#'+esc(p.n)+(p.off?' (OFF)':'')).join(' ')||'-'}</div>
  <div><b>Shift:</b> ${R.shift.replace('-',' - ')}</div>
  <div class="lbbtn rcpt-tools"><button class="btn p" data-lb="ak"${dis}>+ Tambah Kegiatan</button><button class="btn" data-lb="hd"${dis}>Edit Petugas / Shift</button><button class="btn" data-lb="pr">Print / Export PDF</button><button class="btn" data-lb="ar">${lock?'Unarchive':'Arsipkan'}</button></div>
 </div>
 <div class="bar"><input type="search" id="q" placeholder="Cari kata kunci uraian…" value="${esc(q)}"><select id="lbc"><option value="">Semua kategori</option>${KAT.map(k=>`<option${k===LBC?' selected':''}>${k}</option>`).join('')}</select></div>
 <section class="sec rcpt-timeline"><h3>TIMELINE KEGIATAN · 07.00–23.00</h3>${tl}</section>
 <section class="sec"><h3>DAFTAR PAKET:</h3>${pkh}</section>
 <div class="nts rcpt-notes">${['7','8','9','T'].map(nb).join('')}</div>`;
}
function itemForm(x){
 const R=getR(),nm=[...new Set([...R.pet.map(p=>p.n),'Syarif','Jessica','Agus S.','Wahyudi','Fathur'])];
 const o=(a,v,t)=>`<option value="${esc(a)}"${a===v?' selected':''}>${esc(t||a)}</option>`;
 $('mt').textContent=x?'Edit Kegiatan':'Tambah Kegiatan';
 $('mf').innerHTML=`<label for="i_j">Jam</label><input id="i_j" type="time" min="07:00" max="23:00" value="${x?x.jam:'07:00'}"><label for="i_t">Uraian</label><textarea id="i_t" rows="4">${x?esc(x.teks):''}</textarea><label for="i_k">Kategori</label><select id="i_k">${KAT.map(k=>o(k,x&&x.kat)).join('')}</select><label for="i_g">Tag</label><select id="i_g">${TAGS.map(k=>o(k,x?x.tag:'',k||'(tanpa tag)')).join('')}</select><label for="i_p">Petugas kegiatan</label><input id="i_p" list="petugas-list" value="${esc(x?x.pet:(nm[0]||''))}"><datalist id="petugas-list">${nm.map(n=>`<option value="${esc(n)}">`).join('')}</datalist>`;
 MODE=()=>{const t=$('i_t').value.trim(),jam=$('i_j').value;if(!t){toast('Uraian wajib diisi');return}if(!jam||jam<'07:00'||jam>'23:00'){toast('Jam kegiatan harus antara 07.00–23.00');return}
  const v={jam,teks:t,kat:$('i_k').value,tag:$('i_g').value,pet:$('i_p').value.trim()||'Belum ditentukan'};
  if(x)Object.assign(x,v);else R.items.push(Object.assign({id:newId()},v));
  save();closeM();view();toast('Kegiatan tersimpan');
 };
 $('modal').classList.add('open');
}
function hdrForm(){
 const R=getR();$('mt').textContent='Petugas & Shift';
 $('mf').innerHTML=`<label for="h_p">Daftar petugas (pisahkan koma; tambahkan (OFF) untuk petugas libur)</label><textarea id="h_p" rows="3">${esc(R.pet.map(p=>p.n+(p.off?' (OFF)':'')).join(', '))}</textarea><label for="h_s">Shift</label><select id="h_s">${['1','2','1-2'].map(s=>`<option value="${s}"${s===R.shift?' selected':''}>${s.replace('-',' - ')}</option>`).join('')}</select>`;
 MODE=()=>{R.pet=$('h_p').value.split(/[,\n]/).map(s=>s.trim().replace(/^#/,'')).filter(Boolean).map(s=>({n:s.replace(/\(\s*off\s*\)/i,'').trim(),off:/\(\s*off\s*\)/i.test(s)?1:0})).filter(p=>p.n);R.shift=$('h_s').value;save();closeM();view()};
 $('modal').classList.add('open');
}
function noteForm(x,b){
 $('mt').textContent=(x?'Edit':'Tambah')+' Notes – '+NB[x?x.box:b];
 $('mf').innerHTML=`<label for="n_t">Teks komplain</label><textarea id="n_t" rows="4">${x?esc(x.teks):''}</textarea><label for="n_d">Tanggal awal komplain</label><input id="n_d" type="date" value="${x?x.tgl:LBD}"><label for="n_s">Status</label><select id="n_s">${['Masih Ada','Progress','Sudah Beres'].map(s=>`<option${x&&x.st===s?' selected':''}>${s}</option>`).join('')}</select>`;
 MODE=()=>{const t=$('n_t').value.trim();if(!t){toast('Teks wajib diisi');return}const v={teks:t,tgl:$('n_d').value||LBD,st:$('n_s').value};v.done=v.st==='Sudah Beres'?(x&&x.done)||LBD:'';
  if(x)Object.assign(x,v);else db.lb.n.push(Object.assign({id:newId(),box:b},v));
  save();closeM();view();toast('Notes tersimpan');
 };
 $('modal').classList.add('open');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-lb]');if(!b)return;
 const a=b.dataset.lb,R=getR(),id=b.dataset.id,N=db.lb.n.find(x=>String(x.id)===id);
 if(a==='ak')return itemForm();
 if(a==='ei')return itemForm(R.items.find(x=>String(x.id)===id));
 if(a==='hd')return hdrForm();
 if(a==='an')return noteForm(null,b.dataset.b);
 if(a==='ne')return noteForm(N);
 if(a==='pr'){document.body.classList.add('print-rcpt');window.addEventListener('afterprint',()=>document.body.classList.remove('print-rcpt'),{once:true});window.print();return}
 if(a==='di'||a==='dn'){const k=(a==='di'?'i':'n')+id;if(armed===k){if(a==='di')R.items=R.items.filter(x=>String(x.id)!==id);else db.lb.n=db.lb.n.filter(x=>String(x.id)!==id);armed=null;save();toast('Data dihapus')}else armed=k}
 else if(a==='nb'){N.st=N.st==='Sudah Beres'?'Masih Ada':'Sudah Beres';N.done=N.st==='Sudah Beres'?LBD:'';save()}
 else if(a==='ar'){R.status=R.status==='Archived'?'Draft':'Archived';save();toast(R.status==='Archived'?'Laporan diarsipkan':'Laporan dibuka kembali')}
 view();
});
document.addEventListener('change',e=>{
 if(e.target.id==='lbd'&&e.target.value){LBD=e.target.value;armed=null;view()}
 else if(e.target.id==='lbc'){LBC=e.target.value;view()}
});
document.addEventListener('click',e=>{const a=document.querySelector('aside'),g=document.getElementById('bg');if(!a||!g)return;
 const set=o=>{a.classList.toggle('open',o);g.setAttribute('aria-expanded',o);g.setAttribute('aria-label',o?'Tutup menu':'Buka menu');g.textContent=o?'✕':'☰'};
 if(e.target.closest('#bg'))set(!a.classList.contains('open'));else if(e.target.closest('.mod'))set(false)});
