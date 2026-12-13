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
 return [["center","TASLAK"],["center",d.institution],["right",label("Tarih: ",d.date?.split("-").reverse().join("."))],
 ["",label("Sayı: ",d.number)],["",label("Konu: ",d.subject)],["center",d.to],["",label("İlgi: ",d.reference)],
 ["justify",d.body],["closing",d.ending==="—"?"":d.ending],["right",d.signature],["",label("Ekler:\n",d.attachments)],["",label("Dağıtım:\n",d.distribution)]]
 .filter(([,s])=>s?.trim()).map(([style,text])=>[style,text.trim()]);
}
function missing(d){
 return [...new Set([...["to","subject","body"].filter(k=>!d[k]?.trim()),...parts(d).flatMap(([,s])=>s.match(/\[[^\]\n]*\]/g)||[])])];
}
function formatDraft(d){
 if(missing(d).length||!closing.includes(d.ending)) throw new TypeError("Eksik alan");
 return parts(d).map(([style,s])=>style==="closing"?"    "+s:s).join("\n\n");
}
function parseFile(raw){
 const d=JSON.parse(raw);
 if(d?.schema!==1||!topics.includes(d.kind)||!closing.includes(d.ending)||fields.some(k=>typeof d[k]!=="string"||d[k].length>({institution:200,number:80,to:200,subject:180,reference:300,body:8000}[k]||50000))||
 (d.date&&!/^\d{4}-\d\d-\d\d$/.test(d.date))) throw new TypeError("Geçersiz dosya");
 if(d.authority!==undefined&&(typeof d.authority!=="string"||d.authority.length>200))throw new TypeError("Geçersiz makam");
 if(d.scope!==undefined&&!["auto","up","equal","down","external","mixed","person"].includes(d.scope))throw new TypeError("Geçersiz ilişki");
 if(d.date){
  const value=new Date(d.date);
  if(d.date.startsWith("0000")||!Number.isFinite(value.getTime())||value.toISOString().slice(0,10)!==d.date) throw new TypeError("Geçersiz tarih");
 }
 return d;
}
if(typeof module!=="undefined") module.exports={topics,closing,defaultEnding,calculateQuota,formatDraft,fields,parseFile,missing,parts};
// Examples for the type-ahead lists. These are not a directory of official addresses.
const officeNames=[
 "Rektörlük","Genel Sekreterlik","Öğrenci İşleri Daire Başkanlığı","Personel Daire Başkanlığı",
 "Kayıt Kabul Şube Müdürlüğü","Dekanlık","Bölüm Başkanlığı","Enstitü Müdürlüğü","Yüksekokul Müdürlüğü",
 "Yükseköğretim Kurulu Başkanlığı","ÖSYM Başkanlığı","Cumhurbaşkanlığı","TBMM Başkanlığı",
 ...["Adalet","Aile ve Sosyal Hizmetler","Çalışma ve Sosyal Güvenlik","Çevre, Şehircilik ve İklim Değişikliği",
 "Dışişleri","Enerji ve Tabii Kaynaklar","Gençlik ve Spor","Hazine ve Maliye","İçişleri","Kültür ve Turizm",
 "Millî Eğitim","Millî Savunma","Sağlık","Sanayi ve Teknoloji","Tarım ve Orman","Ticaret","Ulaştırma ve Altyapı"].map(n=>n+" Bakanlığı"),
 "Dışişleri Bakanlığı Konsolosluk İşleri Genel Müdürlüğü","Büyükelçilik","Başkonsolosluk","Konsolosluk","Daimî Temsilcilik",
 "Adliye","Cumhuriyet Başsavcılığı","Adli Yargı İlk Derece Mahkemesi Adalet Komisyonu Başkanlığı",
 "İdare Mahkemesi","Bölge Adliye Mahkemesi","Bölge İdare Mahkemesi","Asliye Hukuk Mahkemesi","Asliye Ceza Mahkemesi",
 "Ağır Ceza Mahkemesi","Sulh Hukuk Mahkemesi","Sulh Ceza Hâkimliği","İcra Müdürlüğü","Yargıtay Başkanlığı",
 "Danıştay Başkanlığı","Anayasa Mahkemesi Başkanlığı","Valilik","Kaymakamlık","Belediye Başkanlığı",
 "İl Millî Eğitim Müdürlüğü","İl Göç İdaresi Müdürlüğü","Sosyal Güvenlik Kurumu Başkanlığı","İl Emniyet Müdürlüğü"
];
const types={
 rector:"Rektörlük",general:"Genel sekreterlik",office:"Daire başkanlığı",branch:"Şube müdürlüğü",
 dean:"Dekanlık",department:"Bölüm başkanlığı",school:"Enstitü veya yüksekokul",university:"Üniversite",
 ministry:"Bakanlık",foreign:"Dışişleri",mission:"Dış temsilcilik",justice:"Adli veya idari yargı",
 council:"YÖK veya ÖSYM",public:"Kamu kurumu",person:"Gerçek kişi",unknown:"Belirlenemedi"
};
function foldOffice(s){
 return s.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"").replaceAll("ı","i")
  .replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
}
function officeType(raw){
 const s=foldOffice(raw);
 const rules=[
  ["mission",/\b(?:buyukelci|baskonsolos|konsoloslug|konsolosluk(?! isleri)|daimi temsilcil)/],
  ["justice",/\b(?:adliye|adliyesi|mahkem|savcil|savci|bassavci|hakimlig|hakimlik|yargitay|danistay|icra mudur|adalet komisyon|hsk\b)/],
  ["foreign",/\bdisisleri\b/],["ministry",/\b(?:bakanli|bakanlig|meb\b|msb\b|bakan$|bakan a$)/],
  ["council",/\b(?:yok\b|osym\b|yuksekogretim kurulu|olcme secme ve yerlestirme)/],
  ["public",/\b(?:valilig|valilik|kaymakam|belediye|sgk\b|sosyal guvenlik kurumu|emniyet mudur|goc idaresi|cumhurbaskan|tbmm\b|il milli egitim|nufus mudur|vergi dairesi|il saglik|genel mudur|tubitak|kamu denetciligi)/],
  ["branch",/\bsube mudur/],["office",/\bdaire bask/],["general",/\bgenel sekreter/],
  ["department",/\bbolum(?:u)? bask/],["dean",/\bdekan|\bfakulte/],
  ["school",/\b(?:enstitu|yuksekokul)/],["rector",/\brektor(?! yardimci)/],
  ["university",/\buniversite/],["person",/^(?:ogrenciye|ogrenci|gercek kisi)$/]
 ];
 return rules.find(([,re])=>re.test(s))?.[0]||"unknown";
}
const scopeNames={auto:"Otomatik",up:"Üst makam",equal:"Aynı düzey",down:"Alt makam",external:"Doğrudan hiyerarşi saptanmadı",
 mixed:"Karma dağıtım",person:"Gerçek kişi",unknown:"İlişkiyi doğrulayın"};
const parents={general:"rector",office:"general",branch:"office",dean:"rector",department:"dean",school:"rector"};
function relation(from,to){
 const a=officeType(from),b=officeType(to);
 if(b==="person")return "person";
 if([a,b].includes("unknown")||a==="person")return "unknown";
 if(![a,b].every(x=>x==="rector"||x==="university"||Object.hasOwn(parents,x)))return "external";
 const campus=s=>foldOffice(s).match(/^(?:t c )?(.+?) universite/)?.[1];
 if(campus(from)&&campus(to)&&campus(from)!==campus(to))return "external";
 if(a===b)return "equal";
 if([a,b].includes("university"))return "external";
 const above=(p,c)=>{while(parents[c]){c=parents[c];if(p===c)return true;}return false;};
 return above(a,b)?"down":above(b,a)?"up":"external";
}
function advise(d){
 const alias=d.signature?.match(/(?:^|\n)\s*(Rektör|Dekan|Genel Sekreter|Daire Başkanı|Bakan)\s+(?:a\.|adına(?=\s|$))/iu)?.[1];
 const institution=d.institution?.trim()||"";
 const signature=d.signature?.trim()||"";
 const useTitle=["unknown","university"].includes(officeType(institution))&&officeType(signature)!=="unknown";
 const from=d.authority?.trim()||alias||(useTitle?signature:institution);
 const main=(d.to||"").split("(")[0].trim();
 const more=(d.distribution||"").split(/[\n;]+/).map(s=>s.trim().replace(/^(?:gereği|bilgi)\s*:\s*/iu,"").trim()).filter(Boolean);
 const targets=[...new Set([main,...more].filter(n=>n&&!/^dagitim/.test(foldOffice(n))))];
 const comparisons=targets.map(n=>({name:n,type:officeType(n),scope:relation(from,n)}));
 const levels=new Set(comparisons.map(c=>c.scope));
 let scope="unknown";
 if(d.scope&&d.scope!=="auto"&&Object.hasOwn(scopeNames,d.scope))scope=d.scope;
 else if(levels.size===1)scope=comparisons[0].scope;
 else if(levels.size&&!levels.has("unknown")&&!levels.has("person"))
  scope=levels.has("down")?"mixed":levels.has("up")?"up":"external";
 const suggestion={up:closing[8],equal:closing[8],down:closing[1],mixed:closing[2],external:closing[8],person:"Bilgilerinize sunulur."}[scope];
 const kind=s=>/arz ve rica ederim\.$/i.test(s)?"mixed":/rica ederim\.$/i.test(s)?"down":/arz ederim\.$/i.test(s)?"up":"other";
 const conflict=!!suggestion&&d.ending!=="—"&&(scope==="person"?kind(d.ending)!=="other":kind(d.ending)!==kind(suggestion));
 return {from,source:types[officeType(from)],scope,comparisons,suggestion,conflict,delegated:!!(alias||d.authority?.trim())};
}
closing.push("Bilgilerinize sunulur.");
if(typeof module!=="undefined")Object.assign(module.exports,{officeNames,officeType,advise,relation,scopeNames});

