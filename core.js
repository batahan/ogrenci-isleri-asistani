"use strict";
const topics = ["Dağıtımlı üst yazı","CİMER cevap taslağı","YÖK veya ÖSYM cevap yazısı","Öğrenci e-postası","Bilgi ve belge talebi","Görev ve çalışma belgesi","Komisyon toplantı daveti","Toplantı gündemi","Toplantı karar taslağı","Kurum içi yatay geçiş","Kurumlararası yatay geçiş","Ek Madde 1 incelemesi","Öğrenci affı","Özel öğrencilik","Uluslararası öğrenci işlemleri","Hazırlık ve muafiyet","Askerlik erteleme","Staj duyurusu","YÖKSİS veya OBİS düzeltme talebi","Kurum onay rolü talebi","Öğretim programı güncellemesi"];
const closing = ["Bilgilerinize arz ederim.","Gereğini rica ederim.","Bilgilerinizi ve gereğini arz ve rica ederim."];
function calculateQuota(base, rate, mode) {
  if (!Number.isInteger(base) || base < 0 || base > 1000000 || !Number.isFinite(rate) || rate < 0 || rate > 100 || !["ceil","round","floor"].includes(mode)) throw new RangeError("Geçersiz kontenjan girdisi.");
  const basisPoints = Math.round(rate * 100);
  if (Math.abs(rate * 100 - basisPoints) > 1e-7) throw new RangeError("Oran en fazla iki ondalık basamak içerebilir.");
  return Math[mode](base * basisPoints / 10000);
}
function formatDraft({to,subject,reference="",body,ending,institution="",number="",date="",attachments="",distribution="",signature=""}) {
  if (![to,subject,body].every(v=>typeof v==="string" && v.trim()) || !closing.includes(ending)) throw new TypeError("Zorunlu taslak alanlarını doldurun.");
  return ["TASLAK",institution.trim(),[number.trim() && "Sayı: "+number.trim(),date && "Tarih: "+date.split("-").reverse().join(".")].filter(Boolean).join("    "),to.trim(),"Konu: "+subject.trim(),reference.trim() && "İlgi: "+reference.trim(),body.trim(),ending,signature.trim(),attachments.trim() && "Ekler:\n"+attachments.trim(),distribution.trim() && "Dağıtım:\n"+distribution.trim()].filter(Boolean).join("\n\n");
}
if (typeof module !== "undefined") module.exports = {topics,calculateQuota,formatDraft};

