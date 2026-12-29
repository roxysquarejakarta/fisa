let SUM=[],SAD=null;
/* Saldo berjalan: Saldo hari ini = saldo sebelumnya + Masuk - Keluar.
   Stok Awal hanya ada 1x per item per bulan (db.sa[bulan][item]) dan terkunci. */
let seqId=0;
const newId=()=>'n'+Date.now()+'-'+String(++seqId).padStart(6,'0')+'-'+Math.random().toString(36).slice(2,8);
const cmpId=(a,b)=>String(a).localeCompare(String(b),undefined,{numeric:true});
/* Lapisan akses data tabel. Nanti diganti panggilan ke Apps Script. */
const Data={find:(t,id)=>db.t[t].find(x=>String(x.id)===String(id)),
 add(t,row){const now=new Date().toISOString(),o=Object.assign({},row,{id:newId(),created_at:now,updated_at:now,version:1});db.t[t].unshift(o);return o},
 update(t,id,v){const o=this.find(t,id);if(o)Object.assign(o,v,{updated_at:new Date().toISOString(),version:(o.version||1)+1});return o},
 remove(t,id){db.t[t]=db.t[t].filter(x=>String(x.id)!==String(id))}};
function recalc(){if(!db||!db.t||!db.t.kopi)return;
 if(!db.sa){db.sa={};const s0=db.t.kopi.sa0||{},m0=ymOf(dt(20));for(const b in s0){(db.sa[m0]=db.sa[m0]||{})[b]={v:s0[b],lock:true,ed:false}}}
 const base=db.t.kopi.filter(r=>!r.der);const K=base.slice();
 base.forEach(p=>{if(p.jenis==='Peminjaman'&&p.spinjam==='Sudah Dikembalikan'&&p.tglkembali)K.push({id:'r-'+p.id,tanggal:p.tglkembali,barang:p.barang,jenis:'Pengembalian',tambah:Number(p.ambil)||0,ambil:0,sisa:0,kt:'Pengembalian pinjaman: '+p.peminjam,ka:'',petugas:p.petugas,peminjam:p.peminjam,spinjam:'',ketpinjam:'',tglkembali:'',status:'Aman',kode:'',der:1,ln:p.id,v:5})});
 db.t.kopi=K;const by={};K.forEach(r=>{(by[r.barang]=by[r.barang]||[]).push(r)});
 const gLast=K.reduce((a,r)=>ymOf(r.tanggal)>a?ymOf(r.tanggal):a,'0000-00');SUM=[];
 for(const b in by){const L=by[b].sort(ordR),s=skOf(b);let m0=ymOf(L[0].tanggal);for(const mm in db.sa)if(db.sa[mm][b]&&mm<m0)m0=mm;let bal=null;
  for(let m=m0;m<=gLast;m=nextYM(m)){const rows=L.filter(r=>ymOf(r.tanggal)===m),e=db.sa[m]&&db.sa[m][b];let aw;
   if(e)aw=Number(e.v)||0;else if(rows.length){(db.sa[m]=db.sa[m]||{})[b]={v:bal===null?0:bal,lock:true,ed:false};aw=db.sa[m][b].v}else aw=bal===null?0:bal;
   let run=aw,mi=0,ko=0;
   rows.forEach(r=>{r.tambah=Number(r.tambah)||0;r.ambil=Number(r.ambil)||0;run=run+r.tambah-r.ambil;r.sisa=run;r.status=run<0?'Minus':run<=2?'Menipis':'Aman';r.kode=s[0];mi+=r.tambah;ko+=r.ambil});
   SUM.push({pk:m,ord:SK.indexOf(s),barang:b,awal:aw,masuk:mi,keluar:ko,akhir:run});bal=run}}
 db.t.kopi.sort((a,b)=>b.tanggal.localeCompare(a.tanggal)||ordR(a,b))}
const negOf=n=>db.t.kopi.filter(r=>r.barang===n&&r.sisa<0).sort(ordR)[0];
function lastBal(){const m={};db.t.kopi.forEach(r=>{const c=m[r.barang];if(!c||ordR(r,c)>0)m[r.barang]=r});return Object.values(m)}
const snapStock=()=>({k:JSON.stringify(db.t.kopi),s:JSON.stringify(db.sa)}),restoreStock=sn=>{db.t.kopi=JSON.parse(sn.k);db.sa=JSON.parse(sn.s)};
/* Tolak peminjaman yang membuat saldo minus (tanpa meninggalkan jejak di data). */
function loanCheck(row){const sn=snapStock();Data.add('kopi',row);recalc();const ng=negOf(row.barang);restoreStock(sn);recalc();
 return ng?'Stock tidak cukup pada '+ng.tanggal+' (saldo menjadi '+ng.sisa+'). Peminjaman tidak disimpan.':''}
function dStok(){const out=SUM.map(x=>{const s=skOf(x.barang),E=x.pk===ymOf(todayISO())?todayISO():x.pk+'-31';
  const dp=db.t.kopi.filter(r=>r.jenis==='Peminjaman'&&r.barang===x.barang&&r.tanggal<=E&&(r.spinjam==='Belum Dikembalikan'||(r.tglkembali&&r.tglkembali>E))).reduce((a,r)=>a+r.ambil,0);
  return{pk:x.pk,ord:x.ord,periode:lblYM(x.pk+'-01'),kode:s[0],nama:s[1],awal:x.awal,masuk:x.masuk,keluar:x.keluar,akhir:x.akhir,dipinjam:dp,satuan:s[2],status:x.akhir<0?'Minus':x.akhir<=2?'Menipis':'Aman'}});
 out.sort((a,b)=>b.pk.localeCompare(a.pk)||a.ord-b.ord);out.forEach((r,i)=>r.id=i+1);return out}
const dMov=(f,kk,def)=>()=>db.t.kopi.filter(r=>r[f]>0).sort((a,b)=>b.tanggal.localeCompare(a.tanggal)||ordR(a,b)).map(r=>({id:r.id,tanggal:r.tanggal,kode:skOf(r.barang)[0],nama:skOf(r.barang)[1],jenis:r.jenis,jumlah:r[f],ket:r[kk]||def,petugas:r.petugas}));
function kopiForm(){$('mt').textContent='Tambah: Stock Coffeebreak';const o=a=>a.map(x=>`<option>${esc(x)}</option>`).join('');
 $('mf').innerHTML=`<label for="k_d">Tanggal</label><input id="k_d" type="date" value="${todayISO()}"><label for="k_b">Nama Barang</label><select id="k_b">${o(SK.map(x=>x[3]))}</select><label for="k_j">Jenis Transaksi</label><select id="k_j">${o(JNS)}</select><div id="k_wl" style="display:none"><label for="k_n">Nama Peminjam</label><input id="k_n"></div><label for="k_q" id="k_ql">Jumlah</label><input id="k_q" type="number" min="0" value="0"><div id="k_wm" style="display:none"><label for="k_m">Keterangan Peminjaman</label><input id="k_m"></div><div id="k_wk"><label for="k_k">Keterangan</label><input id="k_k" placeholder="Pembelian / Order Coffeebreak / ..."></div><label for="k_p">Petugas</label><select id="k_p">${o(PET)}</select><p class="sub">Stok Awal tidak diisi di sini: terkunci 1x per item per bulan. Saldo dihitung berjalan dari transaksi.</p>`;
 MODE=()=>{const j=$('k_j').value,q=Math.max(0,+$('k_q').value||0),loan=j==='Peminjaman';if(!q){toast('Isi jumlah');return}if(loan&&!$('k_n').value.trim()){toast('Isi nama peminjam');return}
  const row={tanggal:$('k_d').value||todayISO(),barang:$('k_b').value,jenis:j,tambah:(j==='Pembelian'||j==='Penambahan')?q:0,ambil:(j==='Pengambilan / Order'||loan)?q:0,sisa:0,kt:'',ka:'',petugas:$('k_p').value,peminjam:'',spinjam:'',ketpinjam:'',tglkembali:'',status:'Aman',kode:'',v:5},kk=$('k_k').value.trim();
  if(row.tambah)row.kt=kk||j;else if(loan){row.peminjam=$('k_n').value.trim();row.ka='Dipinjam: '+row.peminjam;row.ketpinjam=$('k_m').value.trim();row.spinjam='Belum Dikembalikan'}else row.ka=kk||'Order Coffeebreak';
  if(loan){const m=loanCheck(row);if(m){toast(m);return}}
  Data.add('kopi',row);recalc();save();closeM();view();toast('Transaksi tersimpan, Stocklist ikut diperbarui')};
 $('modal').classList.add('open')}
function saForm(){const cm=ymOf(todayISO());let fm=cm;const fut=[];for(let i=0;i<12;i++){fut.push(fm);fm=nextYM(fm)}const ms=[...new Set([...db.t.kopi.map(r=>ymOf(r.tanggal)),...fut])].sort().reverse();$('mt').textContent='Stok Awal per Item per Bulan';
 SAD=m=>SK.map(s=>{const e=db.sa[m]&&db.sa[m][s[3]],sm=SUM.find(x=>x.pk===m&&x.barang===s[3]),sug=e?e.v:(sm?sm.awal:'');
  return`<label for="sa_${s[0]}">${esc(s[3])} (${s[2]})${e?(e.ed?' · sudah diedit, terkunci':' · terkunci (dari Stok Akhir bulan lalu)'):' · belum ada transaksi'}</label><input id="sa_${s[0]}" type="number" min="0" value="${sug}" placeholder="${sug}"${e&&e.ed?' disabled':''}>`}).join('');
 $('mf').innerHTML=`<label for="sa_m">Bulan</label><select id="sa_m">${ms.map(m=>`<option value="${m}"${m===cm?' selected':''}>${lblYM(m+'-01')}</option>`).join('')}</select><div id="sa_l">${SAD(cm)}</div><p class="sub">Tiap item hanya bisa diedit 1x per bulan. Setelah itu Stok Awal terkunci dan tidak berubah oleh transaksi baru.</p>`;
 MODE=()=>{const m=$('sa_m').value;let n=0;SK.forEach(s=>{const el=$('sa_'+s[0]);if(!el||el.disabled||el.value===''||el.value===el.defaultValue)return;(db.sa[m]=db.sa[m]||{})[s[3]]={v:Math.max(0,+el.value||0),lock:true,ed:true};n++});recalc();save();closeM();view();toast(n?n+' Stok Awal disimpan dan dikunci':'Tidak ada perubahan')};
 $('modal').classList.add('open')}
document.addEventListener('change',e=>{if(e.target.id==='k_j'){const l=e.target.value==='Peminjaman';$('k_wl').style.display=l?'':'none';$('k_wm').style.display=l?'':'none';$('k_wk').style.display=l?'none':'';$('k_ql').textContent=l?'Jumlah Pinjam':'Jumlah'}else if(e.target.id==='sa_m'&&SAD)$('sa_l').innerHTML=SAD(e.target.value)});
/* Migrasi data lama: pinjaman digabung ke Stock Coffeebreak; Stok Awal dipindah ke tabel per bulan. */
function migrateStock(){const K=db.t.kopi,P=db.t.pstock||db.t.pinjam||[];delete db.t.pstock;delete db.t.pinjam;
 if(K&&K[0]&&K[0].v===5)return;
 if(!K||!K.some(r=>r.v===4)){delete db.t.kopi;delete db.sa;delete db.op;return}
 const op={};K.slice().sort((a,b)=>a.tanggal.localeCompare(b.tanggal)||cmpId(a.id,b.id)).forEach(r=>{if(op[r.barang]===undefined)op[r.barang]=(db.op&&db.op[r.barang]!==undefined)?db.op[r.barang]:(Number(r.awal)||0)});
 let id=1;const rows=[],mk=(r,x)=>Object.assign({id:id++,tanggal:r.tanggal,barang:r.barang,sisa:0,peminjam:'',spinjam:'',ketpinjam:'',tglkembali:'',status:'Aman',kode:'',petugas:r.petugas||'-',v:5},x);
 K.filter(r=>!r.ln).forEach(r=>{if(r.tambah>0)rows.push(mk(r,{jenis:/^Pembelian/.test(r.kt||'')?'Pembelian':'Penambahan',tambah:r.tambah,ambil:0,kt:r.kt||'',ka:''}));if(r.ambil>0)rows.push(mk(r,{jenis:'Pengambilan / Order',tambah:0,ambil:r.ambil,kt:'',ka:r.ka||'Order Coffeebreak'}))});
 P.forEach(p=>rows.push({id:id++,tanggal:p.tanggal,barang:p.stock||p.barang,jenis:'Peminjaman',tambah:0,ambil:Number(p.jumlah)||0,sisa:0,kt:'',ka:'Dipinjam: '+p.peminjam,petugas:p.petugas||'-',peminjam:p.peminjam,spinjam:p.status,ketpinjam:p.ket||'',tglkembali:p.tglkembali||'',status:'Aman',kode:'',v:5}));
 db.sa=db.sa||{};const first={};rows.forEach(r=>{if(!first[r.barang]||r.tanggal<first[r.barang])first[r.barang]=r.tanggal});
 for(const b in first){const m=ymOf(first[b]);(db.sa[m]=db.sa[m]||{})[b]={v:op[b]||0,lock:true,ed:false}}
 db.t.kopi=rows;delete db.op}
