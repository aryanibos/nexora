import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const cwd = process.cwd(), m = JSON.parse(await fs.readFile(path.join(cwd,"data.json"), "utf8"));
const templatePath = path.resolve(cwd,m.inputRelative);
const ref = await SpreadsheetFile.importXlsx(await FileBlob.load(templatePath));
for(const [s,range,i] of [["Panduan","A1:H19",1],["Test Case P0A","D5:I8",2],["Hasil Uji","A1:J11",3]]){
  try {const b=await ref.render({sheetName:s,range,format:"png",scale:1});await fs.writeFile("template-"+i+".png",new Uint8Array(await b.arrayBuffer()));}
  catch(e){console.warn("Reference render "+s+" "+String(e));}
}
const w = Workbook.create(), p=w.worksheets.add("Panduan"), t=w.worksheets.add("Test Case P0B"), h=w.worksheets.add("Hasil Uji");
const N=6+m.rows.length;
const C={blue:"#1976D2",dark:"#163A59",body:"#172E43",light:"#E3F2FD",paleblue:"#F3F7FC",gray:"#5A6A77",stripe:"#F2F7FB",yellow:"#FFF9D9",line:"#D7E5F2"};
const font=(extra={})=>({name:"Calibri",size:10,color:C.body,...extra});
function cell(s,a,v){s.getRange(a).values=[[v]]}
function f(s,a){return s.getRange(a).format}
function exactColumns(s, cols){for(const [k,width] of Object.entries(cols))f(s,k+":"+k).columnWidth=width;}
function setRow(s,row,height,last="J"){f(s,"A"+row+":"+last+row).rowHeight=height;}
function setup(s,sourceCol,last,lastRow,title){
 s.showGridLines=false; s.tabColor=C.blue; exactColumns(s,m.columns[sourceCol]);
 const all=f(s,"B2:"+last+lastRow);all.font=font();all.verticalAlignment="center";all.wrapText=true;
 cell(s,"B2",title);
 const titleLine=f(s,"B2:"+last+"2");titleLine.font=font({size:14,bold:true,color:C.dark});titleLine.wrapText=false;titleLine.borders={bottom:{style:"thin",color:C.blue}};
 cell(s,"B3",s.name);f(s,"B3:"+last+"3").font=font({color:C.gray});setRow(s,2,24,last);setRow(s,3,16,last);setRow(s,4,8,last);
}
function gap(s,row,last) {setRow(s,row,8,last);}
function merged(s,a,v) {s.getRange(a).merge();cell(s,a.split(":")[0],v);}
function band(s,r,text){merged(s,"B"+r+":H"+r,text); let f1=f(s,"B"+r+":H"+r);f1.fill=C.light;f1.font=font({color:C.dark,bold:true});setRow(s,r,19,"H");}
function cappedLineCount(text,width){return (String(text??"").split("\n")).map(line=>{
 let cols=0, lines=1; const max=width*0.91; for(const tok of line.split(/\s+/g)){let n=[...tok].reduce((s,ch)=>s+("MWHW_".includes(ch)?1.17:".ilI,:'|".includes(ch)?0.51:0.96),0); if(cols+1+n>max&&cols>0){lines++;cols=0} if(n>max){lines+=Math.floor(n/max);n=n%max}cols+=n+0.9}return lines;
}).reduce((n,v)=>n+v,0);}
setup(p,"Panduan","H",31,"NEXORA UAT P0B");
cell(p,"F3","Buka Test Case P0B"); cell(p,"G3","Buka Hasil Uji"); f(p,"F3:G3").font=font({bold:true,color:C.blue});
merged(p,"B5:H5",m.guide["5"]);setRow(p,5,42,"H");
for(const [r,x] of [[7,"RINGKASAN EKSEKUSI"],[13,"PERSIAPAN LINGKUNGAN"],[21,"CARA PELAKSANAAN"],[29,"ACUAN"]])band(p,r,x);
const stat=["Belum diuji","Lulus","Gagal","Terblokir","Tidak berlaku"];
p.getRange("B8:G8").values=[["Total kasus",...stat]];
p.getRange("B10:D10").values=[m.methods];
const top=f(p,"B8:G8");top.fill=C.blue;top.font=font({bold:true,color:"#FFFFFF"});top.horizontalAlignment="center";setRow(p,8,20,"H");
for(const ran of ["B9:G9","B10:D10","B11:D11"])f(p,ran).horizontalAlignment="center";
const totals=f(p,"B9:G9");totals.fill=C.paleblue;totals.font=font({bold:true,color:C.dark});setRow(p,9,24,"H");setRow(p,10,17,"H");setRow(p,11,17,"H");
p.getRange("B9:G9").formulas=[["=COUNTA('Hasil Uji'!B7:B"+N+")",...Array.from("CDEFG",x=>"=COUNTIF('Hasil Uji'!$E$7:$E$"+N+","+x+"8)")]];
p.getRange("B11:D11").formulas=[[..."BCD"].map(x=>"=COUNTIF('Test Case P0B'!$D$7:$D$"+N+","+x+"10)")];
for(const [r,tag] of [[14,"Lingkungan uji"],[15,"Build / versi"],[16,"Periode pelaksanaan"]]){cell(p,"B"+r,tag);p.getRange("C"+r+":H"+r).merge();f(p,"C"+r+":H"+r).fill=C.yellow;setRow(p,r,22,"H");}
for(const [r,units] of Object.entries(m.guide).filter(([n])=>Number(n)!==5)){
 const [tag,v]=units;cell(p,"B"+r,tag);merged(p,"C"+r+":H"+r,v);
 const h1=Math.max(22,10+14*cappedLineCount(v,108));setRow(p,Number(r),h1,"H");
}
for(const r of [6,12,20,28])gap(p,r,"H");
setup(t,"Test Case P0A","J",N,"Langkah uji dan hasil yang diharapkan");
setup(h,"Hasil Uji","J",N,"Pencatatan hasil UAT P0B");
merged(t,"B5:J5","Filter Cara verifikasi untuk memilih alur bisnis, pemeriksaan gabungan, atau kasus QA teknis.");
merged(h,"B5:J5","Cocokkan ID Kasus Uji dengan Test Case P0B. Catat bukti tiap subcek pada baris yang sama.");
for(const [s,header] of [[t,m.headers],[h,m.resultHeaders]]){
 f(s,"B5:J5").font=font({color:C.gray,italic:true});setRow(s,5,22);setRow(s,6,27);
 s.getRange("B6:J6").values=[header];
 const hd=f(s,"B6:J6");hd.font=font({bold:true,color:"#FFFFFF"});hd.fill=C.blue;hd.horizontalAlignment="center";hd.borders={insideVertical:{style:"thin",color:"#FFFFFF"}};
 s.freezePanes.freezeRows(6);s.freezePanes.freezeColumns(3);
 f(s,"C7:D"+N).horizontalAlignment="center";
}
t.getRange("B7:J"+N).values=m.rows;
h.getRange("B7:J"+N).values=m.rows.map(r=>[...r.slice(0,3),"Belum diuji",null,null,null,null,null]);
for(const [i,row] of m.rows.entries()){
 const r=i+7,col=m.columns["Test Case P0A"];
 let lines=Math.max(1,...row.map((x,j)=>cappedLineCount(x,col["BCDEFGHIJ"[j]])));
 setRow(t,r,Math.min(330,Math.ceil(12+14.5*lines)));
 setRow(h,r,30);
 for(const [s,right] of [[t,"J"],[h,"D"]]){
   const rg=f(s,"B"+r+":"+right+r);rg.fill=(i%2===0?C.stripe:"#FFFFFF");rg.borders={bottom:{style:"thin",color:C.line}};
 }
}
f(h,"E7:J"+N).fill=C.yellow;f(h,"E7:E"+N).horizontalAlignment="center";h.getRange("J7:J"+N).setNumberFormat("dd/mm/yyyy");
const states=h.getRange("E7:E"+N);
states.dataValidation={rule:{type:"list",values:stat}};
for(const [x,bg,fg] of [["Lulus","#DDF2E6","#18573B"],["Gagal","#FBE4E5","#9B2624"],["Terblokir","#FEEBCB","#7E4610"],["Tidak berlaku","#E8EDF4","#465A73"]]){
 states.conditionalFormats.addCustom('$E7="'+x+'"',{fill:bg,font:{color:fg}});
}
w.recalculate();
const assert = (ok,m)=>{ if(!ok)throw new Error(m); };
function eq(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function topCounts(){return p.getRange("B9:G9").values[0]}
assert(eq(topCounts(),[32,32,0,0,0,0]),"initial summary "+JSON.stringify(topCounts()));
assert(eq(p.getRange("B11:D11").values[0],m.counts),"method summary mismatch");
cell(h,"E7","Lulus");cell(h,"E"+N,"Gagal");w.recalculate();
assert(eq(topCounts(),[32,30,1,1,0,0]),"dynamic summary "+JSON.stringify(topCounts()));
cell(h,"E7","Belum diuji");cell(h,"E"+N,"Belum diuji");w.recalculate();
assert(eq(topCounts(),[32,32,0,0,0,0]),"restore initial summary");
console.log((await w.inspect({kind:"table",range:"Panduan!B8:G11",include:"values,formulas",tableMaxRows:4,tableMaxCols:6,maxChars:3000})).ndjson);
console.log((await w.inspect({kind:"match",searchTerm:"#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!",options:{useRegex:true,maxResults:50},summary:"final formula scan"})).ndjson);
for(const [s,range,i] of [["Panduan","A1:H31",1],["Test Case P0B","B5:J9",2],["Test Case P0B","E28:J30",4],["Hasil Uji","A1:J12",3]]){
 try{const b=await w.render({sheetName:s,range,format:"png",scale:1});await fs.writeFile("preview-"+i+".png",new Uint8Array(await b.arrayBuffer()));}
 catch(e){console.warn("Output render "+s+" "+String(e));}
}
const b=await SpreadsheetFile.exportXlsx(w);await b.save(path.join(cwd,"building.xlsx"));
console.log(JSON.stringify({caseCount:m.rows.length,methods:m.counts,summary:topCounts(),dynamicSummaryVerified:true,exported:"building.xlsx"}));
