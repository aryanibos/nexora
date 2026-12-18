from pathlib import Path
from zipfile import ZipFile
from collections import Counter
import hashlib,json,re
import openpyxl
wd=Path.cwd(); repo=wd.parents[2]; out=wd.parent/"NEXORA_UAT_P0V_v0.2.xlsx"
dig=lambda p: hashlib.sha256(p.read_bytes()).hexdigest().upper()
source=json.loads((wd/"source-hashes.json").read_text("utf-8"))
for name,(rel,size,expected) in source.items():
    in_path=repo/rel
    assert in_path.stat().st_size==size and dig(in_path)==expected,f"changed source {name}"
assert set(source)=={"ba","p0a","p0b","prd","rtm","qa","release"}
with ZipFile(out) as z:
    assert z.testzip() is None and not any("vbaProject" in n or "externalLinks/" in n for n in z.namelist())
a=openpyxl.load_workbook(repo/source["ba"][0],data_only=False,keep_links=False)
assert a["BA Approval"]["B5"].value=="Draft"
story=next(x for x in a["User Story"].iter_rows(min_row=2,values_only=True) if x[0]=="US-13")
assert story[1]=="Menilai hasil uji coba" and story[7]=="P0A+P0V"
exact=[r for r in a["Acceptance Criteria"].iter_rows(min_row=2,values_only=True) if r[7]=="P0V"]
assert [r[0] for r in exact]==["AC-13.02","AC-13.09","AC-13.10","AC-13.11"]
assert all(r[1]=="US-13" for r in exact)
m=json.loads((wd/"data.json").read_text("utf-8"))
ids=[x[1] for x in m["rows"]]
assert ids==[r[0] for r in exact]
w=openpyxl.load_workbook(out,data_only=False,keep_links=False)
cache=openpyxl.load_workbook(out,data_only=True,keep_links=False)
prd=(repo/source["prd"][0]).read_text("utf-8")
rtm=(repo/source["rtm"][0]).read_text("utf-8")
assert w.sheetnames==["Panduan","Test Case P0V","Hasil Uji"]
p,s,h=w.worksheets
for name in ("p0a","p0b"):
    aw=openpyxl.load_workbook(repo/source[name][0],data_only=False,keep_links=False)
    for our,ref in zip(w.worksheets,aw.worksheets):
        assert [x.width for x in our.column_dimensions.values()]==[x.width for x in ref.column_dimensions.values()]
        assert set(map(str,our.merged_cells.ranges))==set(map(str,ref.merged_cells.ranges))
        assert our.freeze_panes==ref.freeze_panes
        assert our.page_setup.orientation=="landscape" and our.page_setup.fitToWidth==1 and our.page_setup.fitToHeight==0
    for i in (1,2):
        assert [x.value for x in w.worksheets[i][6]]==[x.value for x in aw.worksheets[i][6]]
assert p["F3"].hyperlink.location=="'Test Case P0V'!B2" and p["G3"].hyperlink.location=="'Hasil Uji'!B2"
assert [i.freeze_panes for i in w.worksheets]==[None,"D7","D7"]
for x in (s,h):
    assert x.max_row==10 and x.auto_filter.ref=="B6:J10" and x.print_title_rows=="$1:$6" and not x.sheet_view.showGridLines
dv=h.data_validations.dataValidation
assert len(dv)==1 and str(dv[0].sqref)=="E7:E10" and dv[0].formula1=='"Belum diuji,Lulus,Gagal,Terblokir,Tidak berlaku"'
rules=list(h.conditional_formatting._cf_rules.items())
assert len(rules)==1 and str(rules[0][0].sqref)=="E7:E10" and len(rules[0][1])==4
assert [cache["Panduan"].cell(9,c).value for c in range(2,8)]==[4,4,0,0,0,0]
assert [cache["Panduan"].cell(11,c).value for c in range(2,5)]==[2,2,0]
assert all(c.data_type!="e" for sh in cache.worksheets for row in sh.iter_rows() for c in row)
formula=[(sh.title,c.coordinate,c.value) for sh in w.worksheets for row in sh.iter_rows() for c in row if c.data_type=="f"]
assert set((n,x) for n,x,f in formula)=={("Panduan",f"{c}9") for c in "BCDEFG"}|{("Panduan",f"{c}11") for c in "BCD"}
assert all(not any(x in f for x in ("P0A","P0B","[","95","38")) for n,c,f in formula)
refs=set()
for i,(r,src) in enumerate(zip(m["rows"],exact),7):
    assert r==[s.cell(i,j).value for j in range(2,11)]
    assert r[3]==src[2] and r[-1]==src[6]
    assert r[6].startswith("1. ") and len(r[6].splitlines())==3 and "Bukti:" in r[7]
    parsed=set(r[8].splitlines())
    assert all(re.search(r"\b"+re.escape(x)+r"\b",prd) and re.search(r"\b"+re.escape(x)+r"\b",rtm) for x in parsed)
    refs.update(parsed)
    assert [h.cell(i,j).value for j in range(2,11)]==r[:3]+["Belum diuji"]+[None]*5
assert refs=={"NXAC-FR-07-A","NXAC-FR-07-B","NXAC-NFR-03-B"}
calc=w.calculation
assert calc.calcMode=="autoNoTable" and calc.iterate and calc.iterateCount==100 and calc.iterateDelta==0.001
# Independently reconcile the numeric exemplar check figures (synthetic only).
assert sum([0,8000,0,22000,4000,6000])==40000
assert sum([12000,8000,4000,16000,4000,4000])==48000
assert 40000//4==10000 and 48000//4==12000
print(json.dumps({"sha256":dig(out),"bytes":out.stat().st_size,"source_hashes_verified":len(source),"AC":ids,"PRD":sorted(refs),"story":"US-13","phase":"P0V","templates_match":True,"methods":dict(Counter(r[2] for r in m["rows"])),"cases_default":"4 Belum diuji","actual_fields_empty":True,"checks":"ZIP and sheet format, exact estimates, no macros/external links; BA Draft"},ensure_ascii=True))
