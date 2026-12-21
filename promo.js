/* promo.js - kode promo ready stock HAQA Books
   Harga di katalog TIDAK berubah. Diskon hanya berlaku saat kode dimasukkan di checkout.
   Ubah tanggal (from/to), persen (pct), atau daftar buku (ids) di bagian PROMO di bawah ini.
   Tanggal memakai waktu WIB (UTC+7), format TAHUN-BULAN-TANGGAL. "to" = hari terakhir (inklusif).
   mb (opsional) = diskon tambahan MEMBER: [[min buku, %],...]. Dihitung dari jumlah semua buku promo di 1 invoice
   (boleh campur judul), dipotong dari harga kode. Tanpa mb, member tidak dapat diskon tambahan. */
(function(){
var STEP=100; /* pembulatan harga kode promo (Rp) */
var PROMO=[
{code:"JAGOAN10",name:"Jagoan Cilik 7+",tag:"Bacaan untuk anak yang sudah lancar membaca",pct:10,from:"2026-12-21",to:"2026-12-27",
 ids:[29, 39, 48, 49, 78, 79, 80, 81, 82, 87, 149, 150, 363, 433]},
{code:"ADAB10",name:"Resolusi Keluarga: Adab Mulia",tag:"Adab sehari-hari, pertemanan, dan akhlak untuk anak",pct:10,from:"2026-12-28",to:"2027-01-03",
 ids:[2, 14, 16, 19, 24, 90, 123]},
{code:"TENANG12",name:"Dari Tantrum ke Tenang",tag:"Cerita untuk mengenal dan mengelola emosi anak",pct:12,from:"2027-01-04",to:"2027-01-10",
 ids:[27, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 15, 2]},
{code:"AKTIF12",name:"Belajar Sambil Main: Buku Aktivitas",tag:"Wipe & clean, stiker, hijaiyah, dan latihan berhitung",pct:12,from:"2027-01-11",to:"2027-01-17",
 ids:[84, 85, 94, 95, 96, 121, 168, 101, 105, 164, 83, 118]},
{code:"TELADAN12",name:"Kisah Teladan: Nabi, Sahabat & Al-Qur’an",tag:"Kisah nabi, sahabat, dan hewan dalam Al-Qur’an",pct:12,from:"2027-01-18",to:"2027-01-24",
 ids:[433, 432, 149, 150, 170, 103, 90, 92, 189, 190, 39]},
{code:"GAJIAN10",name:"Spesial Gajian: Bacaan Ayah Bunda",tag:"Parenting dan bacaan penyemangat untuk orang tua",pct:10,from:"2027-01-25",to:"2027-01-31",
 ids:[112, 113, 114, 122]},
{code:"RAMADHAN8",name:"Menuju Ramadhan: Ibadah & Doa Harian",tag:"Shalat, doa harian, dan sunnah sehari-hari untuk keluarga",pct:8,from:"2027-02-01",to:"2027-02-07",
 ids:[23, 99, 24, 83, 90, 109, 49]},
{code:"QURAN12",name:"Cinta Al-Qur’an Sejak Kecil",tag:"Hijaiyah, hafalan surat, dan kisah Al-Qur’an untuk si kecil",pct:12,from:"2027-02-08",to:"2027-02-14",
 ids:[110, 118, 168, 109, 88, 173, 174, 175, 39, 170, 49, 48]},
{code:"BOARDBOOK8",name:"Boardbook Fest",tag:"Boardbook ready stock, dari buku bayi sampai usia prasekolah",pct:8,from:"2027-02-15",to:"2027-02-21",
 ids:[0, 1, 7, 16, 23, 24, 83, 88, 173, 174, 175, 90, 91, 92, 189, 190, 99, 102, 103, 104, 109, 110, 111, 118, 124, 159, 191, 192, 254]},
{code:"KOMIK10",name:"Baca Santai: Komik & Cerita Bergambar",tag:"Komik hadis, komik 25 nabi, dan cerita bergambar",pct:10,from:"2027-02-22",to:"2027-02-28",
 ids:[86, 87, 433, 123, 27]},
{code:"TAUHID10",name:"Kenalkan Rabb-nya: Tauhid Sejak Dini",tag:"Mengenal Allah, nikmat-Nya, dan rukun iman sejak dini",pct:10,from:"2027-03-01",to:"2027-03-07",
 ids:[0, 1, 7, 16, 29, 124, 159, 191, 192, 117, 96, 77]},
{code:"SAINS10",name:"Kenapa? Kenapa? Jawab Lewat Sains",tag:"Ensiklopedia, pengetahuan umum, dan sains untuk anak yang penasaran",pct:10,from:"2027-03-22",to:"2027-03-28",
 ids:[75, 76, 106, 107, 108, 77, 97, 98, 91, 94, 95, 96, 78, 79, 80, 81, 82, 89, 155, 156, 157, 158]},
{code:"KOLEKSI10",name:"Satu Seri Lengkap, Satu Rak Penuh",tag:"Set dan paket lengkap untuk koleksi bacaan anak",pct:10,from:"2027-03-29",to:"2027-04-04",
 ids:[19, 27, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 39, 7, 89, 155, 156, 157, 158, 101, 2, 88, 173, 174, 175, 92, 189, 190, 159, 191, 192]}
];
var BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
function today(){return new Date(Date.now()+7*36e5).toISOString().slice(0,10)}
var H={list:PROMO,
 find:function(c){c=String(c==null?'':c).trim().toUpperCase();for(var i=0;i<PROMO.length;i++)if(PROMO[i].code===c)return PROMO[i];return null},
 state:function(p,t){t=t||today();return t<p.from?'soon':t>p.to?'ended':'live'},
 date:function(s){var a=String(s).split('-');return(+a[2])+' '+BLN[+a[1]-1]+' '+a[0]},
 has:function(p,b){return!!(p&&b&&p.ids.indexOf(b.i)>-1)},
 mb:function(p,n){var r=0;((p&&p.mb)||[]).forEach(function(x){if(n>=x[0])r=x[1]});return r/100},
 price:function(p,b){if(!p||!b||!b.pr)return 0;return Math.min(b.pr,Math.round(b.pr*(1-p.pct/100)/STEP)*STEP)}};
window.HQP=H})();
