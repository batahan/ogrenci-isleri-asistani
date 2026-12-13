"use strict";
// Minimal, dependency-free ZIP writer for an OOXML workbook.
function createWorkbook(rows) {
  const encoder = new TextEncoder();
  const escape = value => String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const column = index => { let result = ""; for (index++; index; index = Math.floor((index - 1) / 26)) result = String.fromCharCode(65 + (index - 1) % 26) + result; return result; };
  const sheet = rows.map((row,i)=>`<row r="${i+1}">${row.map((value,j)=>{
    const ref = column(j)+(i+1);
    return typeof value==="number" && Number.isFinite(value) ? `<c r="${ref}"><v>${value}</v></c>` : `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${escape(value)}</t></is></c>`;
  }).join("")}</row>`).join("");
  const office = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const rel = "http://schemas.openxmlformats.org/package/2006/relationships";
  const ss = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
  const files = {
    "[Content_Types].xml": '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
    "_rels/.rels": `<Relationships xmlns="${rel}"><Relationship Id="rId1" Type="${office}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    "xl/workbook.xml": `<workbook xmlns="${ss}" xmlns:r="${office}"><sheets><sheet name="Kontenjan" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    "xl/_rels/workbook.xml.rels": `<Relationships xmlns="${rel}"><Relationship Id="rId1" Type="${office}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`,
    "xl/worksheets/sheet1.xml": `<worksheet xmlns="${ss}"><sheetData>${sheet}</sheetData></worksheet>`
  };
  return officeZip(files,"spreadsheetml.sheet");
}

function officeZip(files, type) {
  const encoder = new TextEncoder();
  const local = [], central = [];
  let offset=0, directorySize=0;
  function header(length, fields) {
    const bytes = new Uint8Array(length), view = new DataView(bytes.buffer);
    for (const [at,value,width] of fields) width===2 ? view.setUint16(at,value,true) : view.setUint32(at,value,true);
    return bytes;
  }
  for (const [path,xml] of Object.entries(files)) {
    const name = encoder.encode(path), data = encoder.encode('<?xml version="1.0" encoding="UTF-8"?>'+xml);
    let crc=0xffffffff;
    for(const byte of data) { crc ^= byte; for(let bit=0;bit<8;bit++) crc=(crc>>>1)^((crc&1)?0xedb88320:0); }
    crc=~crc;
    const entry = header(30,[[0,0x04034b50],[4,20,2],[12,33,2],[14,crc],[18,data.length],[22,data.length],[26,name.length,2]]);
    const record = header(46,[[0,0x02014b50],[4,20,2],[6,20,2],[14,33,2],[16,crc],[20,data.length],[24,data.length],[28,name.length,2],[42,offset]]);
    local.push(entry,name,data); central.push(record,name);
    offset+=entry.length+name.length+data.length;
    directorySize+=record.length+name.length;
  }
  const count=Object.keys(files).length;
  return new Blob([...local,...central,header(22,[[0,0x06054b50],[8,count,2],[10,count,2],[12,directorySize],[16,offset]])],{type:"application/vnd.openxmlformats-officedocument."+type});
}
if(typeof module!=="undefined") module.exports={createWorkbook,createDocument};

function createDocument(parts) {
  const rel="http://schemas.openxmlformats.org/package/2006/relationships";
  const office="http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const escape=s=>s.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const paragraphs=parts.map(([style,text],index)=>{
    const beforeClosing=parts[index+1]?.[0]==="closing";
    const align={center:"center",right:"right",justify:"both"}[style]||"left";
    const gap=style==="closing"?'<w:p><w:pPr><w:keepNext/><w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:rPr><w:sz w:val="24"/></w:rPr></w:r></w:p>':"";
    return gap+text.split("\n").map((line,i,lines)=>`<w:p><w:pPr>${beforeClosing&&i===lines.length-1?'<w:keepNext/><w:spacing w:after="0"/>':'<w:spacing w:after="160"/>'}${style==="justify"||style==="closing"?'<w:ind w:firstLine="680"/>':""}<w:jc w:val="${align}"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>${style==="center"?"<w:b/>":""}<w:sz w:val="24"/></w:rPr><w:t xml:space="preserve">${escape(line)}</w:t></w:r></w:p>`).join("");
  }).join("");
  return officeZip({
    "[Content_Types].xml":'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
    "_rels/.rels":`<Relationships xmlns="${rel}"><Relationship Id="rId1" Type="${office}/officeDocument" Target="word/document.xml"/></Relationships>`,
    "word/document.xml":`<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>`
  },"wordprocessingml.document");
}
