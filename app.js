"use strict";
const byId = id => document.getElementById(id);
for (const topic of topics) byId("kind").append(new Option(topic));
byId("kind").addEventListener("change",()=>{byId("subject").value=byId("kind").value;});
let draft = "";
byId("draft").addEventListener("submit",event=>{
  event.preventDefault();
  const fields = Object.fromEntries(["to","subject","reference","body","ending","institution","number","date","attachments","distribution","signature"].map(id=>[id,byId(id).value]));
  try { draft = formatDraft(fields); byId("preview").textContent = draft; }
  catch(error) { draft = ""; byId("preview").textContent = error.message; }
  byId("download").disabled = !draft;
});
byId("download").addEventListener("click",()=>{
  const url = URL.createObjectURL(new Blob([draft],{type:"text/plain;charset=utf-8"}));
  const link = document.createElement("a");
  link.href=url; link.download="resmi-yazi-taslagi.txt"; link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
});
byId("quota").addEventListener("submit",event=>{
  event.preventDefault();
  try { byId("total").value=calculateQuota(byId("base").valueAsNumber,byId("rate").valueAsNumber,byId("round").value); }
  catch(error) { byId("total").value=error.message; }
});

byId("xlsx").addEventListener("click",()=>{
  if (!byId("quota").reportValidity()) return;
  const base=byId("base").valueAsNumber,rate=byId("rate").valueAsNumber,mode=byId("round");
  try {
    const total=calculateQuota(base,rate,mode.value);
    const blob=createWorkbook([["Esas kontenjan","Oran (%)","Yuvarlama","Hesaplanan kontenjan"],[base,rate,mode.selectedOptions[0].text,total]]);
    const url=URL.createObjectURL(blob);
    const link=document.createElement("a");
    link.href=url; link.download="kontenjan.xlsx"; link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  } catch(error) { byId("total").value=error.message; }
});
byId("example").addEventListener("click",()=>{
  const editor=byId("body");
  if(editor.value.trim() && !window.confirm("Metni seçilen işlem örneğiyle değiştirmek istiyor musunuz?")) return;
  editor.value=draftExamples[byId("kind").selectedIndex];
  if(!byId("subject").value.trim()) byId("subject").value=byId("kind").value;
  editor.focus();
});
for(const [code,label] of Object.entries(languageNames)) byId("language").append(new Option(label,code));
const suggestedLanguage=navigator.language.toLowerCase().split("-")[0];
byId("language").value=Object.hasOwn(locales,suggestedLanguage)?suggestedLanguage:"tr";
setLanguage(byId("language").value);
byId("language").addEventListener("change",event=>setLanguage(event.target.value));
