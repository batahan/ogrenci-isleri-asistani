"use strict";
// Only public, synthetic templates are indexed. User input is never added to the corpus.
const aliases={
  6:"davet katılım çağrı",9:"kurum içi bölüm değişikliği",10:"başka üniversiteden geçiş",
  11:"merkezi yerleştirme myp",16:"tecil",18:"yöksis obis program adı hatalı yanlış düzelt güncelle",
  21:"kaydımı dondur izin",22:"ders saydırma eşdeğerlik",25:"çap çift anadal",
  27:"mazeret sınavına giremedim",28:"notuma itiraz puan hatası",29:"dersler aynı saate denk geliyor saat çakışıyor",
  32:"eski şablon güncel format kontenjan tablosu yanlış yeniden gönder",
  33:"imzalı cevap yazısı ebys ilet",34:"eksik evrak tamamla öğrenci",
  35:"komisyon gündem ekleri üyelere gönder",36:"başvuru alındı takip",
  37:"veri uyuşmazlığı teyit kayıt farklı"
};
function words(text){
 return text.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"")
  .replaceAll("ı","i").match(/[a-z0-9]{3,}/g)||[];
}
function features(text){
 const tokens=new Set();
 for(const word of words(text)){
  tokens.add(word);
  if(word.length>=5)tokens.add("#"+word.slice(0,5));
 }
 return tokens;
}
function buildIndex(names,examples){
 const docs=names.map((name,i)=>features(name+" "+(aliases[i]||"")+" "+examples[i]));
 const df=new Map();
 for(const doc of docs)for(const term of doc)df.set(term,(df.get(term)||0)+1);
 const weight=term=>Math.log((docs.length+1)/(1+(df.get(term)||0)))*(term.startsWith("#")?.6:1);
 return query=>{
  const q=features(query);
  return docs.map((doc,i)=>{
   const hits=[...q].filter(x=>doc.has(x)&&weight(x)>.8);
   const title=features(names[i]);
   const score=hits.reduce((n,x)=>n+weight(x)**2*(title.has(x)?1.5:1),0)/Math.sqrt(doc.size);
   return {i,score,hits:[...new Set(hits.filter(x=>!x.startsWith("#")||!hits.some(y=>y.startsWith(x.slice(1)))).map(x=>x.replace("#","")+" "+(x.startsWith("#")?"…":"")).map(x=>x.trim()))]};
  }).filter(item=>item.score>.25).sort((a,b)=>b.score-a.score).slice(0,3);
 };
}

const spellings=[
 ["herkez","herkes"],["yanlız","yalnız"],["yalnış","yanlış"],["ünvan","unvan"],
 ["müraacat","müracaat"],["malesef","maalesef"],["klavuz","kılavuz"],
 ["döküman","doküman"],["süpriz","sürpriz"],
 ["bir çok","birçok"],["hiç bir","hiçbir"],["her hangi","herhangi"],
 ["bir kaç","birkaç"],["herşey","her şey"],["birşey","bir şey"],["hiçbirşey","hiçbir şey"],
 ["yada","ya da"],["arzederim","arz ederim"],["ricaederim","rica ederim"],
 ["arzederiz","arz ederiz"],["ricaederiz","rica ederiz"],["sözkonusu","söz konusu"],
 ["işbirliği","iş birliği"],["gereginin","gereğinin"],["bilgilerinizee","bilgilerinize"],
 ["e posta","e-posta"],["yöksis","YÖKSİS"],["ösym","ÖSYM"],["ebys","EBYS"],["cimer","CİMER"]
];
const dictionary=new Map(spellings);
const spellingPattern=new RegExp("(?<![\\p{L}\\p{N}])(?:"+spellings.map(x=>x[0]).join("|")+")(?![\\p{L}\\p{N}])","gu");
function review(d){
 const issues=[];
 function flag(key,at,found,reason,fix=null,category="Yazım"){
  if(issues.length<60)issues.push({key,at,found,reason,fix,category});
 }
 for(const key of ["subject","body","to","reference","attachments","distribution","signature","institution"]){
  const text=d[key]||"";
  const lower=text.replace(/[A-ZÇĞİÖŞÜ]/g,c=>c.toLocaleLowerCase("tr"));
  for(const m of lower.matchAll(spellingPattern)){
   const original=text.slice(m.index,m.index+m[0].length);
   const replacement=dictionary.get(m[0]);
   const upper=s=>s.toLocaleUpperCase("tr");
   const acronym=upper(replacement)===replacement;
   const fix=acronym||upper(original)===original?upper(replacement):
    original[0]===upper(original[0])?upper(replacement[0])+replacement.slice(1):replacement;
   if(original!==fix)flag(key,m.index,original,acronym?"Kurum ve sistem kısaltmasını büyük harfle yazın.":
     m[0].includes(" ")&&!fix.includes(" ")?"Bu ifade bitişik yazılır.":
     !m[0].includes(" ")&&fix.includes(" ")?"Bu ifade ayrı yazılır.":"Sözcüğün yazımını kontrol edin.",fix);
  }
  for(const m of text.matchAll(/(?<=\S)[ \t]+(?=[,.;!?])|(?<=\S)[ \t]{2,}(?=\S)/gu))
   flag(key,m.index,m[0],"Noktalama öncesindeki veya sözcükler arasındaki fazla boşluğu kaldırın.",/[,.;!?]/.test(text[m.index+m[0].length])?"":" ","Noktalama");
  for(const m of text.matchAll(/(?<=\p{L})[,;](?=\p{L})/gu))
   flag(key,m.index,m[0],"İşaretten sonra bir boşluk bırakın.",m[0]+" ","Noktalama");
  for(const m of lower.matchAll(/(?<!\p{L})(ve|ile|için|olarak|üzere|veya|bir) +\1(?!\p{L})/gu))
   flag(key,m.index,text.slice(m.index,m.index+m[0].length),"Aynı sözcük art arda kullanılmış.",text.slice(m.index,m.index+m[1].length),"Tekrar");
  for(const m of text.matchAll(/(?<!\d)(\d{1,2})[./](\d{1,2})[./](\d{4})(?!\d)/g)){
   const [,day,month,year]=m;
   const date=new Date(Date.UTC(+year,+month-1,+day));
   if(date.getUTCMonth()+1!==+month||date.getUTCDate()!==+day)
    flag(key,m.index,m[0],"Takvimde böyle bir gün yok. Tarihi belgeden doğrulayın.",null,"Tarih");
  }
  const personal=/(?<!\d)\d{11}(?!\d)|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.exec(text);
  if(personal)flag(key,personal.index,personal[0],"Numara veya e-posta adresinin paylaşılması gerekli mi? Alıcıları kontrol edin.",null,"Gizlilik");
 }
 const body=d.body||"";
 function warn(re,reason,cat="İçerik"){
  const m=re.exec(body);
  if(m)flag("body",m.index,m[0],reason,null,cat);
 }
 if(!d.attachments?.trim())warn(/(?<!\p{L})(ekte|ektedir|ekli|ekteki|ekinde|ekindeki|ilişikte)(?!\p{L})/iu,"Yazıda ekten söz ediyorsunuz. Ekler alanına belgenin adını yazın. Gönderirken dosyayı da eklemeyi unutmayın.");
 if(!d.reference?.trim())warn(/(?:İlgi|ilgi) yazı/u,"Yazının tarih ve sayısını ilgi alanına ekleyin.");
 if(d.ending&&d.ending!=="—")warn(/(?:arz ederim|rica ederim|saygılarımızla|iyi çalışmalar dileriz|bilgilerinize sunarız|bilgilerinize sunulur)[.!]?\s*$/iu,"Metnin kendi kapanışı var. Kapanış menüsünden — seçebilir veya tekrarı kaldırabilirsiniz.","Kapanış");
 warn(/en kısa sürede|ivedilikle|bir an önce/iu,"Süre belirliyse doğrulanmış son tarihi ve iletim kanalını yazın.","Üslup");
 warn(/(?:işbu|bahse konu|mezkûr)(?!\p{L})/iu,"Belgeyi adıyla belirtmek ifadeyi daha anlaşılır kılabilir.","Üslup");
 return issues;
}
function corrected(value,issue){
 const {at,found,fix}=issue;
 if(fix===null||value.slice(at,at+found.length)!==found)throw Error("Metin değişti");
 return value.slice(0,at)+fix+value.slice(at+found.length);
}
if(typeof module!=="undefined")module.exports={review,corrected,buildIndex,spellings};




