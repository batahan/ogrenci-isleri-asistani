"use strict";
const topics = ["Dağıtımlı üst yazı","CİMER cevap taslağı","YÖK veya ÖSYM cevap yazısı","Öğrenci e-postası","Bilgi ve belge talebi","Görev ve çalışma belgesi","Komisyon toplantı daveti","Toplantı gündemi","Toplantı karar taslağı","Kurum içi yatay geçiş","Kurumlararası yatay geçiş","Ek Madde 1 incelemesi","Öğrenci affı","Özel öğrencilik","Uluslararası öğrenci işlemleri","Hazırlık ve muafiyet","Askerlik erteleme","Staj duyurusu","YÖKSİS veya OBİS düzeltme talebi","Kurum onay rolü talebi","Öğretim programı güncellemesi"];
const closing = ["Bilgilerinize arz ederim.","Gereğini rica ederim.","Bilgilerinizi ve gereğini arz ve rica ederim.","Saygılarımızla.","—"];
function calculateQuota(base, rate, mode) {
  if (!Number.isInteger(base) || base < 0 || base > 1000000 || !Number.isFinite(rate) || rate < 0 || rate > 100 || !["ceil","round","floor"].includes(mode)) throw new RangeError("Geçersiz kontenjan girdisi.");
  const basisPoints = Math.round(rate * 100);
  if (Math.abs(rate * 100 - basisPoints) > 1e-7) throw new RangeError("Oran en fazla iki ondalık basamak içerebilir.");
  return Math[mode](base * basisPoints / 10000);
}
topics.push("Kayıt dondurma","Ders intibakı","Mezuniyet incelemesi","Diploma teslimi","Çift ana dal","Yan dal","Mazeret sınavı","Not itirazı","Ders çakışması","Öğrenci belgesi doğrulama","Akademik takvim duyurusu");

topics.push("Kontenjan tablosunun yenilenmesi","İmzalı cevap yazısının iletimi","Eksik belge bildirimi","Komisyon gündemi ve eklerinin iletimi","Başvuru alındı bildirimi","Kayıt bilgilerinin teyidi");
closing.push("İyi çalışmalar dileriz.","Bilgilerinize sunar, iyi çalışmalar dileriz.","Gereğini arz ederim.","Gereğini bilgilerinize arz ederim.","Bilgilerinizi ve gereğini arz ederim.");
function defaultEnding(i){
 if(i===0)return 8;
 if([8,14,17,24,31].includes(i))return 4;
 if([3,33,36].includes(i))return 6;
 if([32,34,35].includes(i))return 5;
 return [4,6,9,10,13,15,18,19,20,21,22,23,25,26,27,28,29,37].includes(i)?9:0;
}
const fields=["institution","number","date","to","subject","reference","body","ending","signature","attachments","distribution"];
function parts(d){
 const label=(title,s)=>s?.trim()?title+s.trim():"";
 const join=/(?:hususunda|üzere|hakkında)$/u.test(d.body?.trim())&&/^(Bilgilerin|Gereğini)/u.test(d.ending);
 const body=join?d.body.trim()+" "+d.ending[0].toLocaleLowerCase("tr")+d.ending.slice(1):d.body;
 return [["center","TASLAK"],["center",d.institution],["right",label("Tarih: ",d.date?.split("-").reverse().join("."))],
 ["",label("Sayı: ",d.number)],["",label("Konu: ",d.subject)],["center",d.to],["",label("İlgi: ",d.reference)],
 ["justify",body],["justify",join||d.ending==="—"?"":d.ending],["right",d.signature],["",label("Ekler:\n",d.attachments)],["",label("Dağıtım:\n",d.distribution)]]
 .filter(([,s])=>s?.trim()).map(([style,text])=>[style,text.trim()]);
}
function missing(d){
 return [...new Set([...["to","subject","body"].filter(k=>!d[k]?.trim()),...parts(d).flatMap(([,s])=>s.match(/\[[^\]\n]*\]/g)||[])])];
}
function formatDraft(d){
 if(missing(d).length||!closing.includes(d.ending)) throw new TypeError("Eksik alan");
 return parts(d).map(([,s])=>s).join("\n\n");
}
function parseFile(raw){
 const d=JSON.parse(raw);
 if(d?.schema!==1||!topics.includes(d.kind)||!closing.includes(d.ending)||fields.some(k=>typeof d[k]!=="string"||d[k].length>({institution:200,number:80,to:200,subject:180,reference:300,body:8000}[k]||50000))||
 (d.date&&!/^\d{4}-\d\d-\d\d$/.test(d.date))) throw new TypeError("Geçersiz dosya");
 if(d.date){
  const value=new Date(d.date);
  if(d.date.startsWith("0000")||!Number.isFinite(value.getTime())||value.toISOString().slice(0,10)!==d.date) throw new TypeError("Geçersiz tarih");
 }
 return d;
}
if(typeof module!=="undefined") module.exports={topics,closing,defaultEnding,calculateQuota,formatDraft,fields,parseFile,missing,parts};
