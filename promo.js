/* promo.js - kode promo ready stock HAQA Books
   Harga katalog = harga reguler. Harga promo hanya berlaku saat kode dimasukkan di checkout.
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
 ids:[2, 14, 16, 19, 24, 90, 123, 4, 5, 6, 18, 20, 25, 26, 27, 35, 52, 86, 87, 89, 101, 119, 122, 125, 133, 134, 136, 137, 140, 142, 143, 151, 152, 153, 154, 155, 156, 157, 158, 163, 165, 167, 198, 201, 202, 206, 207, 208, 218, 236, 238, 242, 243, 244, 245, 256, 257, 259, 260, 261, 262, 264, 286, 297, 300, 301, 302, 362, 365, 366, 367, 388, 389, 421, 422, 423, 432, 440, 500, 504, 534, 535, 537, 541, 543, 544, 545, 573, 600, 606]},
{code:"TENANG12",name:"Dari Tantrum ke Tenang",tag:"Cerita untuk mengenal dan mengelola emosi anak",pct:12,from:"2027-01-04",to:"2027-01-10",
 ids:[27, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 15, 2, 3, 6, 11, 20, 28, 44, 86, 101, 102, 121, 122, 129, 140, 149, 165, 208, 235, 236, 237, 239, 246, 256, 258, 259, 261, 262, 388, 389, 390, 391, 392, 393, 394, 395, 396, 397, 398, 399, 400, 401, 402, 403, 404, 405, 423, 434, 436, 440, 533, 539, 543, 544, 569, 573, 599]},
{code:"AKTIF12",name:"Belajar Sambil Main: Buku Aktivitas",tag:"Wipe & clean, stiker, hijaiyah, dan latihan berhitung",pct:12,from:"2027-01-11",to:"2027-01-17",
 ids:[84, 85, 94, 95, 96, 121, 168, 101, 105, 164, 83, 118, 24, 30, 31, 32, 35, 37, 38, 46, 50, 51, 78, 79, 80, 88, 100, 102, 103, 104, 114, 117, 132, 137, 138, 169, 172, 173, 174, 175, 177, 178, 179, 180, 181, 182, 183, 184, 185, 196, 207, 217, 223, 228, 229, 230, 231, 235, 240, 245, 246, 271, 288, 289, 292, 293, 294, 295, 296, 299, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 356, 357, 358, 393, 394, 403, 418, 424, 425, 435, 436, 438, 505, 543, 544, 547, 570, 571, 606]},
{code:"TELADAN12",name:"Kisah Teladan: Nabi, Sahabat & Al-Qur’an",tag:"Kisah nabi, sahabat, dan hewan dalam Al-Qur’an",pct:12,from:"2027-01-18",to:"2027-01-24",
 ids:[433, 432, 149, 150, 170, 103, 90, 92, 189, 190, 39, 8, 40, 45, 48, 110, 131, 152, 154, 171, 176, 196, 197, 201, 202, 206, 255, 290, 291, 439, 534, 542]},
{code:"GAJIAN10",name:"Spesial Gajian: Bacaan Ayah Bunda",tag:"Parenting dan bacaan penyemangat untuk orang tua",pct:10,from:"2027-01-25",to:"2027-01-31",
 ids:[112, 113, 114, 122, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 115, 116, 126, 130, 133, 151, 187, 218, 272, 387, 388, 389, 390, 391, 392, 393, 394, 395, 396, 397, 398, 399, 400, 401, 402, 403, 404, 405, 419, 420, 421, 422, 439, 533, 539, 543, 544, 569]},
{code:"RAMADHAN8",name:"Menuju Ramadhan: Ibadah & Doa Harian",tag:"Shalat, doa harian, dan sunnah sehari-hari untuk keluarga",pct:8,from:"2027-02-01",to:"2027-02-07",
 ids:[23, 99, 24, 83, 90, 109, 49, 4, 6, 7, 9, 11, 25, 27, 32, 47, 57, 66, 86, 92, 119, 120, 124, 126, 133, 140, 141, 144, 145, 146, 147, 148, 151, 163, 165, 171, 186, 187, 199, 202, 203, 222, 223, 255, 264, 296, 297, 298, 365, 368, 418, 421, 426, 427, 428, 429, 430, 431, 434, 438, 504, 536, 547, 573, 574, 605]},
{code:"QURAN12",name:"Cinta Al-Qur’an Sejak Kecil",tag:"Hijaiyah, hafalan surat, dan kisah Al-Qur’an untuk si kecil",pct:12,from:"2027-02-08",to:"2027-02-14",
 ids:[110, 118, 168, 109, 88, 173, 174, 175, 39, 170, 49, 48, 23, 32, 35, 40, 42, 43, 45, 47, 57, 91, 94, 95, 96, 103, 112, 113, 119, 124, 125, 126, 139, 140, 141, 144, 145, 146, 147, 148, 152, 163, 172, 177, 178, 183, 184, 185, 187, 193, 201, 203, 204, 205, 223, 228, 229, 230, 231, 241, 243, 254, 286, 288, 292, 364, 419, 429, 430, 431, 504, 540, 547, 572, 605, 606]},
{code:"BOARDBOOK8",name:"Boardbook Fest",tag:"Boardbook ready stock, dari buku bayi sampai usia prasekolah",pct:8,from:"2027-02-15",to:"2027-02-21",
 ids:[0, 1, 7, 16, 23, 24, 83, 88, 173, 174, 175, 90, 91, 92, 189, 190, 99, 102, 103, 104, 109, 110, 111, 118, 124, 159, 191, 192, 254, 3, 4, 5, 6, 9, 10, 15, 18, 21, 25, 26, 43, 127, 128, 137, 140, 141, 142, 143, 144, 145, 146, 147, 148, 188, 196, 197, 207, 208, 222, 240, 255, 262, 263, 264, 364, 368, 423, 546, 569, 572, 605, 606]},
{code:"KOMIK10",name:"Baca Santai: Komik & Cerita Bergambar",tag:"Komik hadis, komik 25 nabi, dan cerita bergambar",pct:10,from:"2027-02-22",to:"2027-02-28",
 ids:[86, 87, 433, 123, 27, 12, 17, 32, 130, 153, 167, 200, 208, 245, 297, 301, 302, 388, 389, 500, 538, 541]},
{code:"TAUHID10",name:"Kenalkan Rabb-nya: Tauhid Sejak Dini",tag:"Mengenal Allah, nikmat-Nya, dan rukun iman sejak dini",pct:10,from:"2027-03-01",to:"2027-03-07",
 ids:[0, 1, 7, 16, 29, 124, 159, 191, 192, 117, 96, 77, 9, 10, 13, 14, 21, 22, 33, 34, 36, 49, 55, 72, 95, 119, 120, 122, 127, 128, 137, 152, 166, 170, 190, 199, 201, 203, 222, 232, 233, 234, 244, 263, 368, 535, 536, 546, 596, 598, 599, 600, 607]},
{code:"SAINS10",name:"Kenapa? Kenapa? Jawab Lewat Sains",tag:"Ensiklopedia, pengetahuan umum, dan sains untuk anak yang penasaran",pct:10,from:"2027-03-22",to:"2027-03-28",
 ids:[75, 76, 106, 107, 108, 77, 97, 98, 91, 94, 95, 96, 78, 79, 80, 81, 82, 89, 155, 156, 157, 158, 27, 35, 40, 48, 49, 83, 84, 85, 92, 99, 100, 101, 110, 111, 132, 160, 161, 162, 164, 166, 169, 170, 186, 188, 189, 190, 193, 236, 243, 255, 287, 289, 290, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 356, 357, 358, 359, 360, 363, 424, 429, 434, 435, 437, 439, 505, 539, 547, 570, 571]},
{code:"KOLEKSI10",name:"Satu Seri Lengkap, Satu Rak Penuh",tag:"Set dan paket lengkap untuk koleksi bacaan anak",pct:10,from:"2027-03-29",to:"2027-04-04",
 ids:[19, 27, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 39, 7, 89, 155, 156, 157, 158, 101, 2, 88, 173, 174, 175, 92, 189, 190, 159, 191, 192, 20, 36, 84, 100, 147, 148, 183, 185, 217, 243, 256, 257, 258, 259, 260, 261, 288, 300, 366, 367, 424, 425, 434, 440, 533, 539, 571]}
];
var BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
function today(){return new Date(Date.now()+7*36e5).toISOString().slice(0,10)}
var H={list:PROMO,
 find:function(c){c=String(c==null?'':c).trim().toUpperCase();for(var i=0;i<PROMO.length;i++)if(PROMO[i].code===c)return PROMO[i];return null},
 state:function(p,t){t=t||today();return t<p.from?'soon':t>p.to?'ended':'live'},
 date:function(s){var a=String(s).split('-');return(+a[2])+' '+BLN[+a[1]-1]+' '+a[0]},
 has:function(p,b){return!!(p&&b&&p.ids.indexOf(b.i)>-1)},
 mb:function(p,n){var r=0;((p&&p.mb)||[]).forEach(function(x){if(n>=x[0])r=x[1]});return r/100},
 price:function(p,b){if(!p||!b||!b.pr)return 0;if(b.hp)return Math.min(b.pr,b.hp);return Math.min(b.pr,Math.round(b.pr*(1-p.pct/100)/STEP)*STEP)}};
/* Harga ready stock: di luar promo = harga reguler (tanpa coret), harga lama = harga pekan promo (b.hp),
   harga member tetap (b.hqT). pct di atas hanya dipakai untuk buku yang tidak punya harga reguler. */
H.apply=function(B,tiers,today){
 var all=Object.keys(B).map(function(k){return B[k]});
 function ok(b){var P=b.pid&&B[b.pid];return b.st==='ready'&&b.pr>0&&b.sp>b.pr&&!b.mg&&!b.b2g&&!b.bm&&!b.bb&&!b.np&&!(P&&P.np&&!(P.pu&&today>P.pu))}
 var S=all.filter(ok).map(function(b){return{b:b,pr:b.pr,t:tiers(b).map(function(x){return[x[0],Math.round(b.pr*(1-x[1]/100))]})}});
 S.forEach(function(s){var b=s.b;b.hqT=s.t;b.hp=s.pr;b.pr=b.sp;b.sp=0;if(b.promo){b.uq=1;b.ul=b.st==='ready'?1:b.ul;b.promo=0}});
 all.forEach(function(b){if(!b.vr||!b.vr.length||b.bb||b.np)return;var m=null;b.vr.forEach(function(i){var v=B[i];if(v&&v.st==='ready'&&v.hp&&(!m||v.pr<m.pr))m=v});
  if(m){b.pr=m.pr;b.hp=m.hp;b.hqT=m.hqT;b.sp=0}})};
window.HQP=H})();
