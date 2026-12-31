/* ---------- State & penyimpanan ---------- */
const KEY='lcfd_v6';let db=null;
function build(){const d={t:{},r:[]};for(const k in TABS){seed=2026+k.length*7;d.t[k]=mkRows(k)}
 seed=99;d.r=ALL.map(n=>{const s=rnd();const st=s<.5?'Terisi':s<.8?'Kosong':s<.93?'Kotor':'Rusak';return{n,s:st,g:st==='Terisi'?nama():''}});d.lb=mkLb();return d}
let LOCK=false;
/* Cadangkan data asli sekali sebelum migrasi; bila gagal atau data rusak, penyimpanan dikunci. */
function lockData(m){LOCK=true;alert(m+' Penyimpanan dikunci agar data lama tidak tertimpa. Hubungi Administrator.')}
function load(){let x=null;try{x=localStorage.getItem(KEY);if(x)db=JSON.parse(x)}catch(e){db=null}
if(x&&(!db||!db.t||!db.r||!db.lb)){lockData('Data tersimpan rusak atau tidak lengkap.');db=build();return}
if(x&&!localStorage.getItem(KEY+'_backup')){try{localStorage.setItem(KEY+'_backup',x)}catch(e){lockData('Cadangan data gagal dibuat.');}}
if(!db)db=build();else{migrateStock();['tstok','tmasuk','tkeluar'].forEach(k=>{db.t[k]=[]});if(db.t.ck9&&db.t.ck9[0]&&!('l_lantai' in db.t.ck9[0]))delete db.t.ck9;['cekmess','cfit','ckar','cr9','ck9'].forEach(k=>(db.t[k]||[]).forEach(r=>{for(const f in r)if(r[f]==='P')r[f]='√'}));for(const k in TABS)if(!db.t[k]){seed=2026+k.length*7;db.t[k]=mkRows(k)}}}
function save(){if(LOCK){alert('Perubahan TIDAK disimpan: penyimpanan dikunci.');return false}try{localStorage.setItem(KEY,JSON.stringify(db));return true}catch(e){alert('Perubahan TIDAK disimpan: penyimpanan browser penuh atau diblokir.');return false}}
