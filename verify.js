"use strict";
const fs=require("node:fs");
const crypto=require("node:crypto");
const assert=require("node:assert/strict");
const files=["index.html","style.css","core.js","app.js","assistant.js","examples.js","i18n.js","excel.js",
 "benchmark.js","verify.js","core.test.js","windows-launcher.rs","README.md","README.en.md","EVALUATION.md",
 "RELEASING.md","CHANGELOG.md","LICENSE","SECURITY.md","SUPPORT.md","CONTRIBUTING.md"];
const win=process.argv.includes("--windows");
const html=fs.readFileSync("index.html","utf8");
const launcher=fs.readFileSync("windows-launcher.rs","utf8");
for(const [,name] of html.matchAll(/<(?:script|link) [^>]*?(?:href|src)="([^"]+)"/g)){
 assert.ok(files.includes(name),name);
 assert.ok(launcher.includes('"'+name+'"'),name);
}
if(win){
 const exe="Ogrenci-Isleri-Asistani.exe";
 assert.equal(fs.readFileSync(exe).toString("ascii",0,2),"MZ");
 files.push(exe);
}
const manifest=files.map(name=>{
 const data=fs.readFileSync(name);
 assert.ok(data.length,name);
 return crypto.createHash("sha256").update(data).digest("hex")+"  "+name;
});
if(win)fs.writeFileSync("SHA256SUMS.txt",manifest.join("\n")+"\n");
console.log(files.length+" files checked");
