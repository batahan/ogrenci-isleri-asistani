"use strict";
const byId = id => document.getElementById(id);
for (const topic of topics) byId("kind").append(new Option(topic));
byId("kind").addEventListener("change",()=>{byId("subject").value=byId("kind").value;});
let draft = "";
byId("draft").addEventListener("submit",event=>{
  event.preventDefault();
  const fields = Object.fromEntries(["to","subject","reference","body","ending"].map(id=>[id,byId(id).value]));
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
