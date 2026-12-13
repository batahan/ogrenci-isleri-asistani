"use strict";
const {topics}=require("./core");
const {buildIndex}=require("./assistant");
const rank=buildIndex(topics,require("./examples"));
// Synthetic scenarios. Not an estimate of accuracy in production.
const cases=[
 ["staj başvurularını duyur",17],["notum yanlış hesaplanmış itiraz edeceğim",28],
 ["kaydı bir dönem dondurmak istiyorum",21],["eski tabloyu kullandılar yeni format iste",32],
 ["diplomamı nereden teslim alacağım",24],["çap başvurusu",25],
 ["hazırlık sınıfından muafiyet",15],["komisyon üyelerine gündem eklerini yolla",35],
 ["tecil için ne yapmalıyım",16],["dersler aynı saate denk geliyor",29],
 ["yöksis mezuniyet program adı hatalı",18],["güz dönemi takvim duyurusu",31],
 ["belge doğrulama isteği",30],["başvurumun alındığını bildir",36],
 ["özel öğrenci olmak istiyorum",13],["kayıtlar farklı teyit iste",37],
 ["imtihana giremedim mazeret bildireceğim",27],["yeni yetki talebi",19],
 ["CİMER başvurusuna cevap",1],["ders saydırma",22],
 ["EBYS imzalı yazıyı gönder",33],["eksik evrak isteyen e-posta",34],
 ["merkezi yerleştirme puanım ile geçiş",11],["kurum içi bölüm değiştirmek istiyorum",9]
];
let first=0,three=0;
for(const [q,expected] of cases){
 const hits=rank(q).map(r=>r.i);
 if(hits[0]===expected)first++;
 else console.log(q,"→",topics[hits[0]]||"—","/ beklenen",topics[expected]);
 if(hits.includes(expected))three++;
}
console.log({scenarios:cases.length,first,three});
