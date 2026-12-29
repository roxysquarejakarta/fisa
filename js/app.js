/* ---------- Event ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.m){mod=+b.dataset.m;tab=({1:'tamu',2:'denah',3:'ptrain',4:'jcat',5:'kopi',6:'komplain',7:'arsiplap'})[mod];q='';pg=1;view()}
 else if(b.dataset.t){tab=b.dataset.t;q='';pg=1;armed=null;view()}
 else if(b.dataset.n){const r=db.r.find(x=>x.n===b.dataset.n);r.s=MS[(MS.indexOf(r.s)+1)%4];save();view()}
 else if(b.dataset.cy){const r=Data.find(tab,b.dataset.cy);
  if(tab==='kopi'&&b.dataset.k==='spinjam'){const o={s:r.spinjam,t:r.tglkembali};r.spinjam=r.spinjam==='Belum Dikembalikan'?'Sudah Dikembalikan':'Belum Dikembalikan';r.tglkembali=r.spinjam==='Sudah Dikembalikan'?(todayISO()>r.tanggal?todayISO():r.tanggal):'';recalc();
   if(r.spinjam==='Belum Dikembalikan'){const ng=negOf(r.barang);if(ng){r.spinjam=o.s;r.tglkembali=o.t;recalc();toast('Stock tidak cukup pada '+ng.tanggal+', pembatalan pengembalian ditolak');view();return}}}
  else{const c=TABS[tab].c.find(x=>x[0]===b.dataset.k)[2];Data.update(tab,r.id,{[b.dataset.k]:c[(c.indexOf(r[b.dataset.k])+1)%c.length]})}
  save();view()}
 else if(b.dataset.d){const id=b.dataset.d;if(armed===id){Data.remove(tab,id);armed=null;if(tab==='kopi')recalc();save();toast('Data dihapus')}else armed=id;view()}
 else if(b.id==='add')openAdd();else if(b.id==='sab')saForm();else if(b.id==='mc')closeM();else if(b.id==='ms')submit();
 else if(b.id==='pv'){pg--;view()}else if(b.id==='nx'){pg++;view()}});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;pg=1;view();const i=$('q');i.focus();i.setSelectionRange(q.length,q.length)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeM()});
$('exp').onclick=ekspor;$('kosong').onclick=e=>mulaiKosong(e.currentTarget);
load();recalc();view();clock();setInterval(clock,30000);
