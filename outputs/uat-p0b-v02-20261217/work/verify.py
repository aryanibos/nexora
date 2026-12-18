from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from lxml import etree as E
import json, hashlib, re, sys
import openpyxl

wd = Path.cwd()
repo = wd.parents[2]
target = wd.parent / "NEXORA_UAT_P0B_v0.2.xlsx"
temp = wd / "order-corrected.xlsx"
assert target.exists() and not temp.exists()

with ZipFile(target) as z:
    n = "xl/worksheets/sheet1.xml"
    root = E.fromstring(z.read(n))
    q = lambda a: "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"+a
    hyperlink, margins = root.find(q("hyperlinks")), root.find(q("pageMargins"))
    assert hyperlink is not None and margins is not None
    if root.index(hyperlink) > root.index(margins):
        root.remove(hyperlink)
        root.insert(root.index(margins), hyperlink)
    with ZipFile(temp, "x", compression=ZIP_DEFLATED) as out:
        for f in z.namelist():
            out.writestr(f,E.tostring(root, xml_declaration=True, encoding="utf-8") if f == n else z.read(f))
temp.replace(target)
assert ZipFile(target).testzip() is None
assert not any("vbaProject" in n or "externalLinks/" in n for n in ZipFile(target).namelist())

origin=repo / "outputs/01a2837f-5f23-7920-a24d-f0b9442e6706"
template=origin / "NEXORA_UAT_P0A_v0.2.xlsx"
ba=origin / "NEXORA_BA_UserStory_AC_v0.2.xlsx"
prd=repo / "docs/final-for-po-review/04_MASTER_PRD.md"
rtm=repo / "docs/final-for-po-review/appendices/REQUIREMENTS_TRACEABILITY.md"
digest=lambda p: hashlib.sha256(p.read_bytes()).hexdigest().upper()
for source,expected in {
    template:"A0D0BE612274770021324B9B722BAA5ECF65BCF8E511896614A398F1981ADE0B",
    ba:"1B7F7B10780EABFE2F106E4FFAB008097B394015A4CAEC7574D8148520D161AB",
    prd:"9D46EF3D111304FFD2DABD9D033465FAADDB921B0496452418535C238FD03C09",
    rtm:"D653CBE8E4ACB07716437C1DC7AA93CE2E518BFE3BEEA38598F7B568AC9C58D2"
}.items():
    assert digest(source)==expected, f"changed source {source.name}"

w = openpyxl.load_workbook(target,data_only=False,keep_links=False)
cache = openpyxl.load_workbook(target,data_only=True,keep_links=False)
a = openpyxl.load_workbook(ba,data_only=False,keep_links=False)
t = openpyxl.load_workbook(template,data_only=False,keep_links=False)
m = json.loads((wd/"data.json").read_text("utf-8"))
assert w.sheetnames==["Panduan","Test Case P0B","Hasil Uji"]
p,s,h=w.worksheets
t1,t2,t3=t.worksheets
assert a["BA Approval"]["B5"].value=="Draft"
assert p["F3"].hyperlink.location=="'Test Case P0B'!B2" and p["G3"].hyperlink.location=="'Hasil Uji'!B2"
assert [x.freeze_panes for x in w.worksheets]==[None,"D7","D7"]
for wS,tS in zip(w.worksheets,t.worksheets):
    assert [v.width for v in wS.column_dimensions.values()]==[v.width for v in tS.column_dimensions.values()]
    assert set(map(str,wS.merged_cells.ranges))==set(map(str,tS.merged_cells.ranges))
    assert wS.page_setup.orientation=="landscape" and wS.page_setup.fitToWidth==1 and wS.page_setup.fitToHeight==0
    assert not wS.sheet_view.showGridLines
for sh in (s,h):
    assert sh.auto_filter.ref=="B6:J38" and sh.print_title_rows=="$1:$6"
assert s.max_row==h.max_row==38
assert [x.value for x in s[6]][1:]==[x.value for x in t2[6]][1:]
assert [x.value for x in h[6]][1:]==[x.value for x in t3[6]][1:]
dv=h.data_validations.dataValidation
assert len(dv)==1 and str(dv[0].sqref)=="E7:E38" and dv[0].formula1=='"Belum diuji,Lulus,Gagal,Terblokir,Tidak berlaku"'
cf=list(h.conditional_formatting._cf_rules.items())
assert len(cf)==1 and str(cf[0][0].sqref)=="E7:E38" and len(cf[0][1])==4
formula_cells=[(sh.title,c.coordinate,c.value) for sh in w.worksheets for row in sh.iter_rows() for c in row if c.data_type=="f"]
assert set((n,c) for n,c,f in formula_cells)=={("Panduan",f"{c}9") for c in "BCDEFG"}|{("Panduan",f"{c}11") for c in "BCD"}
assert all("95" not in f and "P0A" not in f and "[" not in f for n,c,f in formula_cells)
assert [cache["Panduan"].cell(9,j).value for j in range(2,8)]==[32,32,0,0,0,0]
assert [cache["Panduan"].cell(11,j).value for j in range(2,5)]==[5,14,13]
assert all(c.data_type!="e" for sh in cache.worksheets for row in sh.iter_rows() for c in row)
ba_ac={v[0]:[v[2],v[6]] for v in a["Acceptance Criteria"].iter_rows(min_row=2,values_only=True) if v[7]=="P0B"}
assert len(ba_ac)==32
prdc,rtmc=prd.read_text("utf-8"),rtm.read_text("utf-8")
for i,row in enumerate(m["rows"],7):
    assert row==[s.cell(i,j).value for j in range(2,11)]
    assert ba_ac[row[1]]==[row[3],row[-1]]
    assert all(re.search(r"\b"+re.escape(cid)+r"\b",prdc) and re.search(r"\b"+re.escape(cid)+r"\b",rtmc) for cid in row[-1].splitlines())
    assert [h.cell(i,j).value for j in range(2,11)]==row[:3]+["Belum diuji"]+[None]*5
    assert row[6].startswith("1. ") and len(row[6].splitlines())==3 and "Bukti:" in row[7]
assert len({x[1] for x in m["rows"]})==32 and len(set(m["refs"]))==24
calc=w.calculation
assert calc.calcMode=="autoNoTable" and calc.iterate and calc.iterateCount==100 and calc.iterateDelta==0.001
print(json.dumps({"sha256":digest(target),"source_hashes_unchanged":4,"cases":len(ba_ac),"unique_prd_ac":len(m["refs"]),"sheets":w.sheetnames,"frozen":"D7","filters":"B6:J38","drop_down":"E7:E38, 5 choices","methods":{"UAT Bisnis":5,"UAT + QA":14,"QA Teknis":13},"baseline":"32 Belum diuji; 0 completed", "result_actuals_empty":True,"ba_approval":"Draft"},ensure_ascii=True))
