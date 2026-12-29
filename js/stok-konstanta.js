const APR=['Tabung di Tempat','Tuas','Pin & Segel','Indikator Tekanan','Selang'],BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],STS=['Open','Progress','Selesai'];
const stOf=i=>i<8?'Open':i<14?'Progress':'Selesai';
const SK=[['STCK01','Papercup','Pack','Papercup'],['STCK02','TISSU CABUT/KOTAK','Pack','Tissu Kotak/Cabut'],['STCK03','TISSU ROLL','Roll','Tissu Roll'],['STCK04','Kopi','Pack','Kopi'],['STCK05','Teh','Pack',"Te'h"],['STCK06','Gula','Pack','Gula'],['STCK07','Creamer','Pack','Creamer'],['STCK08','Sendok','Pack','Sendok'],['STCK09','Gelas Plastik (Aqua)','Dus','Gelas Plastik (Aqua)'],['STCK10','Plastik Laundry','Pack','Plastik Laundry'],['STCK11','Pristine 400 ml','Dus','Pristine 400 ml'],['STCK12','Pristine 600 ml','Dus','Pristine 600 ml'],['STCK13','Pristine Galon Mess','Galon','Pristine Galon Mess'],['STCK14','Pristine Galon Bu Sarina','Galon','Pristine Galon Bu Sarina']];
const ymOf=s=>s.slice(0,7),lblYM=s=>BLN[+s.slice(5,7)-1]+' '+s.slice(0,4),skOf=n=>SK.find(x=>x[3]===n)||['','','',n];
/* Urutan dalam satu hari: penambahan dulu, lalu pengambilan. */
const ordR=(a,b)=>a.tanggal.localeCompare(b.tanggal)||((b.tambah>0)-(a.tambah>0))||cmpId(a.id,b.id);
const nextYM=m=>{let y=+m.slice(0,4),mo=+m.slice(5,7)+1;if(mo>12){mo=1;y++}return y+'-'+p2(mo)};
const JNS=['Pembelian','Penambahan','Pengambilan / Order','Peminjaman'];
