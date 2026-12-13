"use strict";
const $=id=>document.getElementById(id);
const t=i=>locales[$("language").value][i];
const el=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
function download(name,data){
 const a=document.createElement("a");
 a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:"text/plain;charset=utf-8"}));
 a.download=name;
 a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
const tabs=[...document.querySelectorAll("nav button")];
tabs.forEach((tab,i)=>tab.onclick=()=>{
 tabs.forEach(b=>b.setAttribute("aria-pressed",String(b===tab)));
 document.querySelectorAll("section").forEach((s,j)=>s.hidden=i!==j);
});
for(const link of document.links){link.target="_blank";link.rel="noopener noreferrer";}
for(const [code,name] of Object.entries(languageNames)) $("language").add(new Option(name,code));
for(const name of topics) $("kind").add(new Option(name,name));
for(const name of closing) $("ending").add(new Option(name,name));
function read(){
 return {schema:1,kind:$("kind").value,...Object.fromEntries(fields.map(k=>[k,$(k).value]))};
}
function render(){
 const d=read();
 $("preview").replaceChildren(...parts(d).map(([style,text])=>Object.assign(el("div",text),{className:style})));
 const gaps=missing(d).map(k=>({to:t(8),subject:t(9),body:t(11)})[k]||k);
 $("status").textContent=gaps.length?t(38)+" · "+gaps.join(" · "):"✓ "+t(42);
 $("status").className=gaps.length?"":"ok";
 for(const k of ["download","word","print"]) $(k).disabled=!!gaps.length;
}
function example(){
 const i=$("kind").selectedIndex;
 $("subject").value=topics[i];
 $("body").value=draftExamples[i];
 $("ending").selectedIndex=i===3?3:[17,24,31].includes(i)?4:0;
 render();
}
let current=0;
$("kind").onchange=()=>{
 if($("body").value&&$("body").value!==draftExamples[current]&&!confirm(t(40))){
   $("kind").selectedIndex=current;
 }else{current=$("kind").selectedIndex;example();}
 render();
};
$("example").onclick=()=>{if(!$("body").value||confirm(t(40)))example();};
$("clear").onclick=()=>{
 if(!confirm(t(40)))return;
 $("editor").reset();current=0;render();
};
$("editor").oninput=render;
$("editor").onsubmit=e=>{
 e.preventDefault();render();
 const d=read();
 const key=fields.find(k=>/\[[^\]\n]*\]/.test(d[k])||(["to","body","subject"].includes(k)&&!d[k].trim()));
 if(!key)return $("preview").scrollIntoView({block:"center"});
 const box=$(key);
 box.focus();
 const hit=box.value.match(/\[[^\]\n]*\]/);
 if(hit&&box.type!=="date")box.setSelectionRange(hit.index,hit.index+hit[0].length);
};
$("save").onclick=()=>download("taslak.json",JSON.stringify(read(),null,2));
$("open").onclick=()=>$("file").click();
$("file").onchange=async()=>{
 const file=$("file").files[0];
 if(!file)return;
 try{
  if(file.size>2000000)throw Error();
  const d=parseFile(await file.text());
  if(!confirm(t(40)))return;
  for(const key of ["kind",...fields])$(key).value=d[key];
  current=$("kind").selectedIndex;render();
 }catch{alert(t(41));}finally{$("file").value="";}
};
$("word").onclick=()=>download("taslak.docx",createDocument(parts(read())));
$("download").onclick=()=>download("taslak.txt",formatDraft(read()));
$("print").onclick=()=>window.print();

const entries=[];
function estimate(){
 const base=$("base").valueAsNumber,rate=$("rate").valueAsNumber,mode=$("round").value;
 try{
  const count=calculateQuota(base,rate,mode);
  $("estimate").textContent=base+" × "+rate+"% → "+count;
  return {base,rate,mode,count,program:$("program").value.trim()};
 }catch{$("estimate").textContent="—";}
}
function rowData(r){return [r.program,r.base,r.rate,t({ceil:23,round:24,floor:25}[r.mode]),r.count];}
function total(){return entries.reduce((n,r)=>n+r.count,0);}
function table(){
 $("rows").replaceChildren();
 entries.forEach((r,i)=>{
  const row=$("rows").insertRow();
  rowData(r).forEach(v=>row.insertCell().textContent=v);
  const remove=el("button",t(43));
  remove.onclick=()=>{entries.splice(i,1);table();};
  row.insertCell().append(remove);
 });
 $("sum").textContent=t(37)+" · "+total();
 $("xlsx").disabled=!entries.length;
}
$("quota").oninput=estimate;
$("quota").onsubmit=e=>{
 e.preventDefault();
 const r=estimate();
 if(!r?.program)return $("program").focus();
 entries.push(r);table();$("program").value="";$("program").focus();
};
$("xlsx").onclick=()=>download("kontenjan.xlsx",createWorkbook([[36,20,21,22,37].map(t),...entries.map(rowData),[t(37),"","","",total()]]));
$("language").onchange=()=>{setLanguage($("language").value);render();table();};
const code=navigator.language.split("-")[0];
$("language").value=Object.hasOwn(locales,code)?code:"tr";
example();estimate();$("language").onchange();
