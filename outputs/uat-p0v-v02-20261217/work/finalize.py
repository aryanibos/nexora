from copy import deepcopy
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from lxml import etree as E

q = lambda tag: "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"+tag
out = Path("../NEXORA_UAT_P0V_v0.2.xlsx").resolve()
if out.exists():
    raise SystemExit("Refusing to overwrite final workbook")
with ZipFile("building.xlsx") as base, ZipFile("../../../docs/uat/NEXORA_UAT_P0B_v0.2.xlsx") as ref:
    assert base.testzip() is None and ref.testzip() is None
    assert not any("vbaProject" in n or "externalLinks/" in n for n in base.namelist()+ref.namelist())
    changes = {}
    for ix in range(1,4):
        name = "xl/worksheets/sheet%d.xml" % ix
        sheet = E.fromstring(base.read(name))
        tmpl = E.fromstring(ref.read(name))
        if ix > 1:
            assert sheet.find(q("autoFilter")) is None
            at = sheet.index(sheet.find(q("sheetData"))) + 1
            sheet.insert(at, E.Element(q("autoFilter"), ref="B6:J10"))
        else:
            links = E.Element(q("hyperlinks"))
            E.SubElement(links, q("hyperlink"), ref="F3", location="'Test Case P0V'!B2", display="Buka Test Case P0V")
            E.SubElement(links, q("hyperlink"), ref="G3", location="'Hasil Uji'!B2", display="Buka Hasil Uji")
            position = next((j for j,elem in enumerate(sheet) if E.QName(elem).localname in ("printOptions","pageMargins","pageSetup","drawing","legacyDrawing","extLst")),len(sheet))
            sheet.insert(position,links)
        if ix == 3:
            before = sheet.find(q("dataValidations"))
            assert before is not None
            source_dv = deepcopy(tmpl.find(q("dataValidations")))
            assert len(source_dv) == 1
            source_dv[0].set("sqref", "E7:E10")
            sheet.replace(before, source_dv)
        changes[name] = E.tostring(sheet, xml_declaration=True, encoding="utf-8")
    styles = E.fromstring(base.read("xl/styles.xml"))
    fonts = styles.find(q("fonts"))
    xfs = styles.find(q("cellXfs"))
    guide = E.fromstring(changes["xl/worksheets/sheet1.xml"])
    for address in ("F3","G3"):
        link = next(c for c in guide.iter(q("c")) if c.get("r")==address)
        x = deepcopy(xfs[int(link.get("s","0"))])
        f = deepcopy(fonts[int(x.get("fontId","0"))])
        if f.find(q("u")) is None:
            E.SubElement(f, q("u"), val="single")
        fonts.append(f)
        x.set("fontId",str(len(fonts)-1))
        xfs.append(x)
        link.set("s",str(len(xfs)-1))
    fonts.set("count",str(len(fonts))); xfs.set("count",str(len(xfs)))
    changes["xl/styles.xml"] = E.tostring(styles, xml_declaration=True, encoding="utf-8")
    changes["xl/worksheets/sheet1.xml"] = E.tostring(guide, xml_declaration=True, encoding="utf-8")
    with ZipFile(out,"x",compression=ZIP_DEFLATED) as res:
        for name in base.namelist():
            res.writestr(name,changes.get(name,base.read(name)))
print(out)
