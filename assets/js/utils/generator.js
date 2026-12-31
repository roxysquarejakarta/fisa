/* ---------- Generator data dummy (fiktif, tetap sama setiap dibuka) ---------- */
let seed=2026;const rnd=()=>(seed=(seed*1664525+1013904223)%4294967296)/4294967296;
const pick=a=>a[Math.floor(rnd()*a.length)],int=(a,b)=>a+Math.floor(rnd()*(b-a+1)),p2=n=>String(n).padStart(2,'0');
const dt=o=>{const d=new Date(2026,11,18-o);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const hm=(h,m)=>p2(h)+':'+p2(m||int(0,59));
const FN=['Dimas','Nadia','Fajar','Kartika','Rizky','Anton','Maya','Hendra','Siti','Agus','Putri','Bayu','Lestari','Yoga','Intan','Rendra','Wulan','Galih','Sekar','Tegar','Dewi','Hasan','Rani','Imam','Vina','Aldi','Citra','Joko','Mega','Surya'];
const LN=['Pratama','Wijaya','Santoso','Lestari','Nugroho','Hidayat','Saputra','Rahayu','Kusuma','Permana','Siregar','Nasution','Situmorang','Wibowo','Susanto','Maharani','Harahap','Utomo'];
const nama=()=>pick(FN)+' '+pick(LN);
const CAB=['Jakarta Pusat','Bandung','Surabaya','Medan','Makassar','Palembang','Semarang','Yogyakarta','Denpasar','Pontianak','Balikpapan','Padang'];
const PET=['Syarif','Jessica','Agus S.','Rizky M.','Eza','Fathur'];
const RM7=['701','702','703','703A','705','706','707','708','709','710','711','712','712A','716','717','718','719','720','721'];
const RM8='801 802 802A 803 805 806 807 808 809 810 811 811A 812 812A 815 816 817 818 819 820 820A 821 823 824 825 826 827 828 829 830 831 832 833 834 835 836 837 838 839 840 841 842 842A 843 845 846 847 848 849 850 851 852 853 854 855 856 857 858 859 860 861 862 863 864 865 866 867 868 869 870 871 872 873 874 875 876 877 878 879 880 881 882 883 884 885 886 887 888 889 890 891 892 893 894 895 896 897 898'.split(' ');
const ALL=[...RM7,...RM8],kamar=()=>pick(ALL);
const RUANG=['R. Jawa','R. Borneo','R. Sumatera','R. Bangka','R. Riau','R. Flores','R. Sumbawa','R. Ternate','R. Tidore','R. Bunaken','R. Bengkulu','R. Selayar','R. Irian','R. Maluku','R. Madura','R. Bali','R. Lombok'];
const PT=['PT Sinar Mas Multifinance','BSIM','Arthamas','Sinarmas Land','SMART Tbk','APP','Bank Sinarmas'];
const TRN=['Branch Workshop','Future Bankers Program','Leadership Batch','Customer Service Excellence','Sales Acceleration','Digital Banking Basic','Credit Analyst Training'];
const lantai=k=>k[0];

