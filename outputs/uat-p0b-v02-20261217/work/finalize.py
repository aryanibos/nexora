from copy import deepcopy
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from lxml import etree as E

NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
q = lambda a: "{"+NS+"}"+a
src = Path("building.xlsx")
out = Path("../NEXORA_UAT_P0B_v0.2.xlsx").resolve()
if out.exists():
    raise SystemExit("Refusing to overwrite final workbook")
templ = Path("../../01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_UAT_P0A_v0.2.xlsx")
with ZipFile(src) as base, ZipFile(templ) as ref:
    assert base.testzip() is None and ref.testzip() is None
    assert not any("vbaProject" in n or "externalLinks/" in n for n in base.namelist())
    assert not any("vbaProject" in n or "externalLinks/" in n for n in ref.namelist())
    changes = {}
    for ix in range(1, 4):
        name = "xl/worksheets/sheet%d.xml" % ix
        sheet = E.fromstring(base.read(name))
        tmpl = E.fromstring(ref.read(name))
        if ix > 1:
            assert sheet.find(q("autoFilter")) is None
            at = sheet.index(sheet.find(q("sheetData"))) + 1
            sheet.insert(at, E.Element(q("autoFilter"), ref="B6:J38"))
        else:
            links = E.Element(q("hyperlinks"))
            E.SubElement(links, q("hyperlink"), ref="F3", location="'Test Case P0B'!B2", display="Buka Test Case P0B")
            E.SubElement(links, q("hyperlink"), ref="G3", location="'Hasil Uji'!B2", display="Buka Hasil Uji")
            sheet.append(links)
        if ix == 3:
            before = sheet.find(q("dataValidations"))
            assert before is not None
            source_dv = deepcopy(tmpl.find(q("dataValidations")))
            assert len(source_dv) == 1
            source_dv[0].set("sqref", "E7:E38")
            sheet.replace(before, source_dv)
        changes[name] = E.tostring(sheet, xml_declaration=True, encoding="utf-8")
    styles = E.fromstring(base.read("xl/styles.xml"))
    fonts = styles.find(q("fonts"))
    xf = styles.find(q("cellXfs"))
    p = E.fromstring(changes["xl/worksheets/sheet1.xml"])
    for cell_ref in ("F3","G3"):
        elem = next(c for c in p.iter(q("c")) if c.get("r") == cell_ref)
        source_xf = xf[int(elem.get("s", "0"))]
        new_font = deepcopy(fonts[int(source_xf.get("fontId", "0"))])
        if new_font.find(q("u")) is None:
            E.SubElement(new_font, q("u"), val="single")
        fonts.append(new_font)
        new_xf = deepcopy(source_xf)
        new_xf.set("fontId", str(len(fonts)-1))
        xf.append(new_xf)
        elem.set("s", str(len(xf)-1))
    fonts.set("count", str(len(fonts)))
    xf.set("count", str(len(xf)))
    changes["xl/styles.xml"] = E.tostring(styles, xml_declaration=True, encoding="utf-8")
    changes["xl/worksheets/sheet1.xml"] = E.tostring(p, xml_declaration=True, encoding="utf-8")
    with ZipFile(out,"x",compression=ZIP_DEFLATED) as res:
        for name in base.namelist():
            res.writestr(name, changes.get(name, base.read(name)))
print(out)
