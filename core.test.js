const assert = require('node:assert/strict');
const test = require('node:test');
const {topics,calculateQuota,formatDraft} = require('./core');
test('quota calculates exact and fractional cases',()=>{
 assert.equal(calculateQuota(40,15,'ceil'),6);
 assert.equal(calculateQuota(41,15,'ceil'),7);
 assert.equal(calculateQuota(41,15,'floor'),6);
 assert.equal(calculateQuota(10,15,'round'),2);
 assert.equal(calculateQuota(0,0,'round'),0);
});
test('quota checks range and precision',()=>{
 for(const args of [[-1,15,'ceil'],[1,101,'round'],[NaN,15,'ceil'],[12,15,'other'],[1,0.001,'ceil']]) assert.throws(()=>calculateQuota(...args),RangeError);
});
test('formats draft with optional reference',()=>{
 const input={to:'Örnek Birime',subject:'Kontenjan',body:'Talebin incelenmesi.',ending:'Gereğini rica ederim.'};
 assert.match(formatDraft(input),/^TASLAK\n\nKonu: Kontenjan\n\nÖrnek Birime/);
 assert.doesNotMatch(formatDraft(input),/İlgi:/);
 assert.match(formatDraft({...input,reference:'Örnek karar'}),/İlgi: Örnek karar/);
 assert.throws(()=>formatDraft({...input,body:' '}),TypeError);
});
test('workflow catalogue has distinct entries',()=>assert.equal(new Set(topics).size,38));
test('locale dictionaries cover the interface',()=>{
 const {locales,languageNames}=require('./i18n');
 assert.deepEqual(Object.keys(locales),Object.keys(languageNames));
 assert.equal(Object.keys(locales).length,12);
 for(const [code,dict] of Object.entries(locales)) {
  assert.equal(dict.length,49,code);
  assert.ok(dict.every(text=>typeof text==='string'&&text.trim()),code);
 }
 const tags=[...require('node:fs').readFileSync('index.html','utf8').matchAll(/data-i18n="(\d+)"/g)].map(x=>+x[1]);
 const dynamic=[...require("node:fs").readFileSync("app.js","utf8").matchAll(/\bt\((\d+)\)/g)].map(x=>+x[1]); assert.deepEqual(new Set([...tags,...dynamic]),new Set(locales.tr.keys()));
});


test('each template flags unresolved fields',()=>{
 const examples=require('./examples');
 assert.equal(examples.length,topics.length);
 for(const body of examples) assert.throws(()=>formatDraft({body,to:'M',subject:'S',ending:'Gereğini rica ederim.'}),TypeError);
});
test('draft file round trip and schema validation',()=>{
 const {parseFile,fields}=require('./core');
 const data={...Object.fromEntries(fields.map(k=>[k,''])),schema:1,kind:topics[1],body:'Örnek',ending:'—'};
 assert.deepEqual(parseFile(JSON.stringify(data)),data);
 assert.throws(()=>parseFile('{}'));
 for(const invalid of [{date:'2026-02-30'},{subject:'x'.repeat(181)}])assert.throws(()=>parseFile(JSON.stringify({...data,...invalid}))); 
});
test('Word and Excel keep user input as text',async()=>{
 const {createDocument,createWorkbook}=require('./excel');
 const text='=1+2 & <test>';
 for(const blob of [createDocument([['center',text]]),createWorkbook([[text]])]){
  assert.match(await blob.text(),/=1\+2 &amp; &lt;test&gt;/);
  assert.equal((await blob.text()).slice(0,2),'PK');
 }
});
const {review,corrected,buildIndex,spellings}=require('./assistant');
const rank=buildIndex(topics,require('./examples'));
test('recommendations work on short Turkish requests',()=>{
 for(const [text,i] of [["eski kontenjan tablosunu tekrar iste",32],["EBYS imzalı cevap",33],["not itirazı",28],["mazeret sınavı",27],["eksik evrak tamamla",34],["kayit dondurma",21],["yöksis program adı düzelt",18]]){
  assert.equal(rank(text)[0]?.i,i,text);
 }
 assert.deepEqual(rank('xyzq123'),[]);
});
test('all spelling pairs and uppercase Turkish letters',()=>{
 for(const [body,fix] of spellings)assert.equal(review({body})[0]?.fix,fix,body);
 assert.equal(review({body:"YANLIŞ YANLIZ"})[0].fix,"YALNIZ");
 assert.equal(review({body:"Herkes yalnız bir şey istedi. YÖKSİS"}).length,0);
});
test('exact offsets and stale suggestions',()=>{
 const body="İşlem 📄 bir çok kez yapıldı.";
 const issue=review({body})[0];
 assert.equal(corrected(body,issue),"İşlem 📄 birçok kez yapıldı.");
 assert.throws(()=>corrected("XX"+body,issue));
});
test('reminders never rewrite a date, attachment or personal data',()=>{
 const found=review({body:"Ekte 29.02.2025 tarihli yazı var. test@example.invalid"});
 assert.deepEqual(found.map(x=>x.category).sort(),["Gizlilik","Tarih","İçerik"].sort());
 assert.ok(found.every(x=>x.fix===null));
 assert.deepEqual(review({body:"Ekte 29.02.2024 tarihli yazı var.",attachments:"Liste"}),[]);
});
test('spacing preserves numeric decimals and checks repeated words',()=>{
 assert.deepEqual(review({body:"Oran %12,5 olarak belirlendi."}),[]);
 assert.equal(review({body:"Belge ve ve ekleri."})[0].category,"Tekrar");
 assert.equal(review({body:"Ekler,belgeler"})[0].fix,", ");
});
test('closing follows one blank line and flags duplicates',()=>{
 assert.match(formatDraft({to:'A',subject:'B',body:'İletilmesi hususunda',ending:'Gereğini arz ederim.'}),/hususunda\n\n    Gereğini arz ederim\.$/);
 assert.equal(review({body:'Bilgilerinize arz ederim.',ending:'Gereğini rica ederim.'})[0].category,'Kapanış');
});
test('every template can be found and has no spelling replacements',()=>{
 const examples=require('./examples');
 topics.forEach((name,i)=>{
 assert.ok(rank(name).some(r=>r.i===i),name);
 assert.deepEqual(review({subject:name,body:examples[i]}).filter(x=>x.fix!==null),[],name);
 });
});
test('release dependencies agree with launcher and manifest',()=>{require('./verify');});
test('letter closing follows the selected workflow in exports',()=>{
 const {closing,defaultEnding,parts}=require('./core');
 const examples=require('./examples');
 for(const [i,text] of examples.entries()){
  const ending=closing[defaultEnding(i)];
  const d={to:'Birim',subject:topics[i],body:text.replace(/\[[^\]]+\]/g,'örnek'),ending};
  const txt=formatDraft(d);
  assert.equal(txt.replace(/\n\n    /g,'\n\n'),parts(d).map(p=>p[1]).join('\n\n'));
  assert.ok(!txt.includes('—'));
  if(ending!=='—')assert.ok(txt.endsWith('\n\n    '+ending),topics[i]);
  if(i===0)assert.match(txt,/gerekmektedir\.\n\n    Gereğini bilgilerinize arz ederim\.$/);
 }
});
test('previous saved letters retain their chosen ending',()=>{
 const {parseFile,fields}=require('./core');
 const old={...Object.fromEntries(fields.map(k=>[k,''])),schema:1,kind:topics[0],ending:'Gereğini arz ederim.'};
 assert.deepEqual(parseFile(JSON.stringify(old)),old);
});

test('DOCX keeps an indented closing after one blank paragraph before the signature',async()=>{
 const {parts}=require('./core');
 const {createDocument}=require('./excel');
 const ending='Gereğini bilgilerinize arz ederim.';
 const d={to:'Fakülte',subject:'Çizelge',body:'İlk paragraf.\nSon satır.',ending,signature:'İmza'};
 const xml=await createDocument(parts(d)).text();
 const paragraphs=xml.match(/<w:p>.*?<\/w:p>/g);
 const i=paragraphs.findIndex(p=>p.includes(ending));
 assert.ok(i>0);
 assert.doesNotMatch(paragraphs[i-1],/<w:t[ >]/);
 assert.match(paragraphs[i-1],/<w:keepNext\/>/);
 assert.match(paragraphs[i-2],/<w:keepNext\/><w:spacing w:after="0"\/>.*Son satır\./);
 assert.match(paragraphs[i],/<w:ind w:firstLine="680"\/>/);
 assert.match(paragraphs[i+1],/İmza/);
 assert.equal(parts({...d,ending:'—'}).some(([style])=>style==='closing'),false);
});
const {advise,officeType,officeNames,relation}=require('./core');
test('internal directions, peers and delegated signatures',()=>{
 const office='Öğrenci İşleri Daire Başkanlığı';
 assert.equal(relation(office,'REKTÖRLÜĞÜNE'),'up');
 assert.equal(relation(office,'Personel Daire Başkanlığına'),'equal');
 assert.equal(relation(office,'Kayıt Kabul Şube Müdürlüğüne'),'down');
 assert.equal(relation('Dekanlık','İktisat Bölümü Başkanlığına'),'down');
 assert.equal(relation('A Üniversitesi Rektörlüğü','B Üniversitesi Dekanlığı'),'external');
 const a=advise({institution:office,to:'Genel Sekreterliğe',signature:'Örnek\nRektör a.\nGenel Sekreter',ending:'Bilgilerinize arz ederim.'});
 assert.equal(a.scope,'down');assert.equal(a.suggestion,'Gereğini rica ederim.');assert.ok(a.conflict);
});
test('external public offices are not assumed to be superiors',()=>{
 for(const n of officeNames)assert.notEqual(officeType(n),'unknown',n);
 for(const to of ['Dışişleri Bakanlığına','MİLLÎ EĞİTİM BAKANLIĞINA','Cumhuriyet Başsavcılığına','Aydın 2. Asliye Hukuk Mahkemesine','Berlin Büyükelçiliğine','İzmir Adliyesine','Başkonsolosluğuna','YÖK Başkanlığına','Adalet Bakanlığına']){
  const result=advise({institution:'Rektörlük',to});
  assert.equal(result.scope,'external',to);
  assert.equal(result.suggestion,'Gereğini bilgilerinize arz ederim.');
 }
});
test('mixed list, parenthesized unit, manual override and unknown recipient',()=>{
 const d={institution:'Daire Başkanlığı',to:'REKTÖRLÜĞÜNE (Personel Daire Başkanlığı)'};
 assert.equal(advise(d).scope,'up');
 assert.equal(advise({...d,distribution:'Gereği:\nŞube Müdürlüğüne\nBilgi:\nRektörlüğe'}).scope,'mixed');
 assert.equal(advise({...d,to:'Bilinmeyen'}).suggestion,undefined);
 assert.equal(advise({...d,to:'Bilinmeyen',scope:'person'}).suggestion,'Bilgilerinize sunulur.');
 assert.equal(advise({...d,authority:'Rektörlük',to:'Dekanlık'}).scope,'down');
 assert.equal(advise({...d,distribution:'Dekanlık\nBilinmeyen'}).scope,'unknown');
});
test('authority settings stay in JSON and out of the exported letter',()=>{
 const {parseFile,fields}=require('./core');
 const data={...Object.fromEntries(fields.map(k=>[k,''])),schema:1,kind:topics[0],body:'Metin.',subject:'Yazı',to:'Dekanlık',ending:'Gereğini rica ederim.',authority:'Rektörlük',scope:'down'};
 assert.deepEqual(parseFile(JSON.stringify(data)),data);
 assert.doesNotMatch(formatDraft(data),/Rektörlük|down/);
 assert.throws(()=>parseFile(JSON.stringify({...data,scope:'other'})));
});
