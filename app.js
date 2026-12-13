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
 renderReview();
 const d=read();
 $("preview").replaceChildren(...parts(d).map(([style,text])=>Object.assign(el("div",text),{className:style})));
 const gaps=missing(d);
 $("status").textContent=gaps.length?t(38)+"  ":"✓ "+t(42);
 for(const gap of gaps){
  const jump=el("button",({to:t(8),subject:t(9),body:t(11)})[gap]||gap);
  const key=gap.startsWith("[")?fields.find(k=>d[k].includes(gap)):gap;
  jump.onclick=()=>{
   const box=$(key);
   box.focus();
   box.scrollIntoView({block:"center"});
   if(gap.startsWith("[")){
    const start=box.value.indexOf(gap);
    box.setSelectionRange(start,start+gap.length);
   }
  };
  $("status").append(jump);
 }
 $("status").className=gaps.length?"":"ok";
 for(const k of ["download","word","print"]) $(k).disabled=!!gaps.length;
}
function example(){
 const i=$("kind").selectedIndex;
 $("subject").value=topics[i];
 $("body").value=draftExamples[i];
 $("ending").selectedIndex=defaultEnding(i);
 render();
}
let current=0;
$("kind").onchange=()=>{
 if((($("subject").value&&$("subject").value!==topics[current])||($("body").value&&$( "body").value!==draftExamples[current])||$("ending").selectedIndex!==defaultEnding(current))&&!confirm(t(40))){
   $("kind").selectedIndex=current;
 }else{current=$("kind").selectedIndex;example();}
 render();
};
$("example").onclick=()=>{if((!$("body").value&&!$("subject").value)||confirm(t(40)))example();};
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
let editing=null;
function editMode(r){
 editing=r; $("program").setCustomValidity("");
 $("cancel").hidden=!r;
 $("apply").textContent=r?t(45):t(26)+" +";
 $("xlsx").disabled=!!r||!entries.length;
}
function finishEdit(){
 editMode(null);
 $("program").value="";
 table();
 estimate();
 $("program").focus();
}
$("cancel").onclick=finishEdit;
function normalizeSearch(value){
 return value.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"").replaceAll("ı","i").trim();
}
$("search").oninput=()=>{
 let count=0;
 for(const a of document.links){
  a.hidden=!normalizeSearch(a.textContent+" "+a.hostname).includes(normalizeSearch($("search").value));
  if(!a.hidden)count++;
 }
 $("empty").hidden=!!count;
};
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
  const edit=el("button",t(44));
  edit.disabled=!!editing;
  edit.onclick=()=>{
   $("program").value=r.program;
   $("base").value=r.base;
   $("rate").value=r.rate;
   $("round").value=r.mode;
   editMode(r);table();estimate();$("program").focus();
  };
  const remove=el("button",t(43));
  remove.disabled=!!editing;
  remove.onclick=()=>{entries.splice(i,1);table();};
  row.insertCell().append(edit,remove);
 });
 $("sum").textContent=t(37)+" · "+total();
 editMode(editing);
}
$( "quota").oninput=()=>{$("program").setCustomValidity("");estimate();};
$("quota").onsubmit=e=>{
 e.preventDefault();
 const r=estimate();
 if(!r?.program){$("program").setCustomValidity(t(38)+" · "+t(36));$("program").reportValidity();return;}
 if(editing)Object.assign(editing,r);else entries.push(r);finishEdit();
};
$("xlsx").onclick=()=>download("kontenjan.xlsx",createWorkbook([[36,20,21,22,37].map(t),...entries.map(rowData),[t(37),"","","",total()]]));
$("language").onchange=()=>{setLanguage($("language").value);render();table();};
const code=navigator.language.split("-")[0];
$("language").value=Object.hasOwn(locales,code)?code:"tr";

function defaultEnding(i){
 if([17,24,31].includes(i))return 4;
 if([3,33,36].includes(i))return 6;
 if([32,34,35].includes(i))return 5;
 return /hususunda$/.test(draftExamples[i])?7:0;
}
const suggestTemplates=buildIndex(topics,draftExamples);
function suggest(){
 const list=$("matches");
 list.replaceChildren();
 if(!$("intent").value.trim())return;
 const results=suggestTemplates($("intent").value);
 if(!results.length)list.textContent="Eşleşme bulunamadı. İşlem adını veya belge türünü yazın.";
 for(const {i} of results){
  const pick=el("button",topics[i]);
  pick.append(el("small",draftExamples[i].split(". ")[0].slice(0,80)+"…"));
  pick.onclick=()=>{
   if(current!==i){$("kind").selectedIndex=i;$("kind").onchange();}
   if(current===i)$("kind").focus();
  };
  list.append(pick);
 }
}
$("intent").oninput=suggest;
$("suggest").onclick=suggest;
let lastEdit=null;
function renderReview(){
 const d=read(),issues=review(d);
 const list=$("report");
 const labels={body:11,subject:9,to:8,reference:10,attachments:12,distribution:13,institution:5,signature:14};
 if(lastEdit&&JSON.stringify(d)!==lastEdit.after)lastEdit=null;
 $("undo").hidden=!lastEdit;
 $("auditTitle").textContent="Türkçe yazım ve içerik denetimi · "+(issues.length===60?"60+":issues.length);
 list.replaceChildren();
 if(!issues.length)list.textContent="Tanımlı kurallarda uyarı yok. Bilgileri ve imza yetkisini ayrıca doğrulayın.";
 for(const issue of issues){
  const {key,at,found,reason,fix,category}=issue;
  const box=$(key);
  const row=el("div","");
  const line=d[key].slice(0,at).split("\n").length;
  row.append(el("strong",category+" · "+locales.tr[labels[key]]+" · "+line+". satır"),el("div",reason));
  const jump=el("button",category==="Gizlilik"?"Konuma git":"“"+found.replaceAll(" ","·")+"”");
  jump.onclick=()=>{box.focus();box.setSelectionRange(at,at+found.length);box.scrollIntoView({block:"center"});};
  row.append(jump);
  if(fix!==null){
   const apply=el("button",fix.trim()?"Uygula → "+fix.replace(/ $/,"␣"):"Boşluğu düzelt");
   apply.className="primary";
   apply.disabled=d[key].length+fix.length-found.length>box.maxLength;
   apply.onclick=()=>{
    if(box.value!==d[key])return render();
    box.value=corrected(box.value,issue);
    lastEdit={key,before:d[key],after:JSON.stringify(read())};
    render();
   };
   row.append(apply);
  }
  list.append(row);
 }
}
$("undo").onclick=()=>{
 if(lastEdit&&JSON.stringify(read())===lastEdit.after)$(lastEdit.key).value=lastEdit.before;
 lastEdit=null;
 render();
};
example();estimate();$("language").onchange();

