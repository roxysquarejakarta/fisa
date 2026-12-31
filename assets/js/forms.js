/* ---------- Form tambah data ---------- */
function openAdd(){if(tab==='kopi')return kopiForm();const T=TABS[tab];$('mt').textContent='Tambah: '+T.l;
 $('mf').innerHTML=T.c.filter(c=>!['hide','calc'].includes(c[3])).map(c=>{const t=c[2];const v=t==='date'?(c[0]==='tglkembali'?'':todayISO()):'';return`<label for="f_${c[0]}">${c[1]}</label>`+(Array.isArray(t)?`<select id="f_${c[0]}">${t.map(o=>`<option>${esc(o)}</option>`).join('')}</select>`:`<input id="f_${c[0]}" type="${t||'text'}" value="${v}">`)}).join('');
 $('modal').classList.add('open');const f=$('mf').querySelector('input,select');f&&f.focus()}
const closeM=()=>{MODE=null;$('modal').classList.remove('open')};
function submit(){if(MODE)return MODE();const T=TABS[tab],row={id:Math.max(0,...db.t[tab].map(x=>x.id))+1};T.c.forEach(c=>{const e=$('f_'+c[0]);if(e)row[c[0]]=e.value.trim()});if(T.fix)T.fix(row);if(T.val){const m=T.val(row);if(m){toast(m);return}}
 if(!row[T.c[1][0]]&&!row[T.c[0][0]]){toast('Isi minimal satu kolom dulu');return}
 db.t[tab].unshift(row);if(tab==='pstock')recalc();save();closeM();pg=1;view();toast('Data ditambahkan')}

