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
test('workflow catalogue has distinct entries',()=>assert.equal(new Set(topics).size,32));
test('locale dictionaries cover the interface',()=>{
 const {locales,languageNames}=require('./i18n');
 assert.deepEqual(Object.keys(locales),Object.keys(languageNames));
 assert.equal(Object.keys(locales).length,12);
 for(const [code,dict] of Object.entries(locales)) {
  assert.equal(dict.length,44,code);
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
});
test('Word and Excel keep user input as text',async()=>{
 const {createDocument,createWorkbook}=require('./excel');
 const text='=1+2 & <test>';
 for(const blob of [createDocument([['center',text]]),createWorkbook([[text]])]){
  assert.match(await blob.text(),/=1\+2 &amp; &lt;test&gt;/);
  assert.equal((await blob.text()).slice(0,2),'PK');
 }
});
