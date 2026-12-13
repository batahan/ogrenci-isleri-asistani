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
 assert.match(formatDraft(input),/^TASLAK\n\nÖrnek Birime/);
 assert.doesNotMatch(formatDraft(input),/İlgi:/);
 assert.match(formatDraft({...input,reference:'Örnek karar'}),/İlgi: Örnek karar/);
 assert.throws(()=>formatDraft({...input,body:' '}),TypeError);
});
test('workflow catalogue has distinct entries',()=>assert.equal(new Set(topics).size,21));
test('locale dictionaries cover the interface',()=>{
 const {locales,languageNames}=require('./i18n');
 assert.deepEqual(Object.keys(locales),Object.keys(languageNames));
 assert.equal(Object.keys(locales).length,12);
 for(const [code,dict] of Object.entries(locales)) {
  assert.equal(dict.length,32,code);
  assert.ok(dict.every(text=>typeof text==='string'&&text.trim()),code);
 }
 const tags=[...require('node:fs').readFileSync('index.html','utf8').matchAll(/data-i18n="(\d+)"/g)].map(x=>+x[1]);
 assert.equal(new Set(tags).size,32);
});
