/* Penyesuaian tab dan kolom agar sama dengan File Kerja (Excel). */
(()=>{
const set=(k,l,groups,exc,n)=>{
 const items=groups.flatMap(([,p,names])=>names.split('|').map(x=>[p+x.toLowerCase().replace(/[^a-z0-9]/g,''),x]));
 const T=ckTab(2,l,n+' √ = bersih, X = perlu ulang.',items,null,exc);
 T.grp=[['',2+exc.length],...groups.map(([g,,names])=>[g,names.split('|').length]),['',4]];
 TABS[k]=T;return T};
set('cekmess','Checklist Kamar Mess 8',[['KAMAR','k_','Lantai|Pintu|Lemari/Rak|Laci|Bed|Jendela'],['TOILET','t_','Lantai|Pintu|Wastafel|Closet|Shower|Jet-Shower']],[['kamar','No. Kamar']],'Kebersihan kamar dan toilet Mess Lt. 8.').mk=()=>[];
set('ck7','Checklist Mess 7',[['LOBY & KORIDOR','l_','Lantai|Dinding/Wallpaper|Jendela|Sofa|Meja|TV|AC|APAR|HYDRANT'],['KAMAR','k_','Lantai|Bed|Lemari/Rak|Meja|Kursi|Kulkas|TV|Dinding/Wallpaper|AC|Jendela'],['KAMAR MANDI','m_','Hexaus Fan|Wastafel|Closet|Lantai']],[['kamar','No. Kamar/Ruangan']],'Checklist lobby, koridor, dan kamar Mess Lt. 7.').mk=()=>[];
set('k8','Checklist Koridor Mess 8',[['OFFICE','o_','Office Mess 8'],['LOBY & KORIDOR','l_','Lantai|Dinding|Pintu|Sofa|Meja|TV/Monitor|AC|APAR|HYDRANT|Kor A|Kor B|Kor C|Kor D|Lounge|Perpustakaan|Taman|Parabola|Entrance & Ramp|Samping Loby 8/BTS|RF|Pantry|Area CT|Ruang Linen|Panel 8|Area Luar Mess 8|EXIT 8']],[],'Checklist office, lobby, dan koridor Mess Lt. 8.').mk=()=>[];
const add=(k,...f)=>TABS[k].c.splice(-1,0,...f);
add('tamu',['alamat','Alamat'],['catatan','Catatan']);
add('paket',['pengambil','Nama Pengambil'],['tglambil','Tgl Pengambilan','date'],['jamambil','Jam Pengambilan','time'],['penyerah','Petugas Penyerah'],['ket','Keterangan']);
add('komplain',['tglterima','Tgl Diterima ME','date']);
TABS.catatan.c.find(c=>c[0]==='catatan')[1]='Catatan CSO';
add('catatan',['me','Catatan ME']);
})();
/* Bug file asli: kolom No. Identitas memakai key "id" sehingga menimpa ID baris. */
TABS.tamu.c.find(c=>c[0]==='id')[0]='noid';
window.fixTamu=()=>db.t.tamu.forEach((r,i,a)=>{if(r.noid===undefined){r.noid=String(r.id??'');r.id=a.length-i}});
