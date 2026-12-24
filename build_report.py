"""Build the formatted Word report from the canonical BAO_CAO.md source."""

from pathlib import Path
import re

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "BAO_CAO.md"
OUTPUT = ROOT.parent / "word_baocao" / "bao_cao.docx"
TITLE = "Xây dựng hệ thống WebGIS hỗ trợ tìm kiếm và phân tích mật độ nhà trọ quanh khu vực trường đại học"
BLACK = (0, 0, 0)


def set_style_font(style, name="Times New Roman", size=13, bold=None, color=None):
    style.font.name = name
    style.font.size = Pt(size)
    if bold is not None:
        style.font.bold = bold
    if color:
        style.font.color.rgb = RGBColor(*color)
    rpr = style.element.get_or_add_rPr()
    fonts = rpr.rFonts
    if fonts is None:
        fonts = OxmlElement("w:rFonts")
        rpr.insert(0, fonts)
    for attr in ("ascii", "hAnsi", "eastAsia", "cs"):
        fonts.set(qn(f"w:{attr}"), name)


def add_page_field(paragraph):
    run = paragraph.add_run("— ")
    run.font.name = "Times New Roman"
    run.font.size = Pt(9)
    field = OxmlElement("w:fldSimple")
    field.set(qn("w:instr"), "PAGE")
    paragraph._p.append(field)
    run = paragraph.add_run(" —")
    run.font.name = "Times New Roman"
    run.font.size = Pt(9)


def add_toc_field(document):
    p = document.add_paragraph()
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.space_before = Pt(8)
    begin = OxmlElement("w:fldChar")
    begin.set(qn("w:fldCharType"), "begin")
    begin.set(qn("w:dirty"), "true")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = ' TOC \\o "1-3" \\h \\z \\u '
    separate = OxmlElement("w:fldChar")
    separate.set(qn("w:fldCharType"), "separate")
    result = OxmlElement("w:t")
    result.text = "Mục lục tự động. Nếu chưa hiển thị, mở bằng Word và nhấn F9 để cập nhật."
    end = OxmlElement("w:fldChar")
    end.set(qn("w:fldCharType"), "end")
    r = OxmlElement("w:r")
    r.append(begin)
    p._p.append(r)
    r = OxmlElement("w:r")
    r.append(instr)
    p._p.append(r)
    r = OxmlElement("w:r")
    r.append(separate)
    p._p.append(r)
    r = OxmlElement("w:r")
    r.append(result)
    p._p.append(r)
    r = OxmlElement("w:r")
    r.append(end)
    p._p.append(r)


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shading = OxmlElement("w:shd")
    shading.set(qn("w:fill"), fill)
    tc_pr.append(shading)


def set_cell_borders(cell):
    tc_pr = cell._tc.get_or_add_tcPr()
    borders = tc_pr.first_child_found_in("w:tcBorders")
    if borders is None:
        borders = OxmlElement("w:tcBorders")
        tc_pr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        tag = qn(f"w:{edge}")
        element = borders.find(tag)
        if element is None:
            element = OxmlElement(f"w:{edge}")
            borders.append(element)
        element.set(qn("w:val"), "single")
        element.set(qn("w:sz"), "5")
        element.set(qn("w:color"), "CBD8CE")


def add_inline(paragraph, text, size=13):
    pattern = re.compile(r"(\*\*.+?\*\*|\*.+?\*|`.+?`|<https?://[^>]+>)")
    position = 0
    for match in pattern.finditer(text):
        if match.start() > position:
            paragraph.add_run(text[position:match.start()])
        token = match.group(0)
        if token.startswith("**"):
            run = paragraph.add_run(token[2:-2])
            run.bold = True
        elif token.startswith("*"):
            run = paragraph.add_run(token[1:-1])
            run.italic = True
        elif token.startswith("`"):
            run = paragraph.add_run(token[1:-1])
            run.font.name = "Consolas"
            run.font.size = Pt(size - 1)
        else:
            run = paragraph.add_run(token[1:-1])
            run.font.color.rgb = RGBColor(42, 95, 133)
        position = match.end()
    if position < len(text):
        paragraph.add_run(text[position:])
    for run in paragraph.runs:
        run.font.name = run.font.name or "Times New Roman"
        rpr = run._element.get_or_add_rPr()
        fonts = rpr.rFonts
        if fonts is None:
            fonts = OxmlElement("w:rFonts")
            rpr.insert(0, fonts)
        fonts.set(qn("w:eastAsia"), run.font.name)


def add_table(document, markdown_rows):
    rows = []
    for raw in markdown_rows:
        cells = [cell.strip() for cell in raw.strip().strip("|").split("|")]
        if cells and all(re.fullmatch(r":?-{3,}:?", cell.replace(" ", "")) for cell in cells):
            continue
        rows.append(cells)
    if not rows:
        return
    columns = max(len(row) for row in rows)
    table = document.add_table(rows=len(rows), cols=columns)
    table.style = "Table Grid"
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = True
    for row_index, row in enumerate(rows):
        for column_index in range(columns):
            cell = table.cell(row_index, column_index)
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            cell.text = ""
            p = cell.paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.first_line_indent = Cm(0)
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.line_spacing = 1.05
            add_inline(p, row[column_index] if column_index < len(row) else "", 10)
            for run in p.runs:
                run.font.size = Pt(10)
                if row_index == 0:
                    run.bold = True
                    run.font.color.rgb = RGBColor(*BLACK)
            if row_index == 0:
                set_cell_shading(cell, "E7F0E9")
            set_cell_borders(cell)
    spacer = document.add_paragraph()
    spacer.paragraph_format.space_after = Pt(2)


def add_cover(document):
    for _ in range(4):
        p = document.add_paragraph()
        p.paragraph_format.space_after = Pt(4)
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    run = p.add_run("BÁO CÁO ĐỀ TÀI")
    run.bold = True
    run.font.name = "Times New Roman"
    run.font.size = Pt(16)
    run.font.color.rgb = RGBColor(*BLACK)
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.space_before = Pt(24)
    p.paragraph_format.space_after = Pt(18)
    run = p.add_run(TITLE)
    run.bold = True
    run.font.name = "Times New Roman"
    run.font.size = Pt(23)
    run.font.color.rgb = RGBColor(31, 76, 54)
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    run = p.add_run("WebGIS · Leaflet · GeoJSON")
    run.italic = True
    run.font.name = "Times New Roman"
    run.font.size = Pt(14)
    run.font.color.rgb = RGBColor(105, 119, 108)
    for _ in range(3):
        p = document.add_paragraph()
        p.paragraph_format.space_after = Pt(4)
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.space_before = Pt(20)
    run = p.add_run("Khu vực minh họa: Trường Đại học Điện lực, Hoàng Quốc Việt, Hà Nội")
    run.font.size = Pt(12)
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    run = p.add_run("Báo cáo học tập · 2026")
    run.font.size = Pt(12)
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.space_before = Pt(20)
    run = p.add_run("Lưu ý: dữ liệu phòng trọ, trạm, tuyến và polygon trong bản demo là dữ liệu mô phỏng.")
    run.italic = True
    run.font.size = Pt(10)
    run.font.color.rgb = RGBColor(158, 111, 54)
    document.add_page_break()


def build():
    if not SOURCE.exists():
        raise FileNotFoundError(f"Không tìm thấy nguồn báo cáo: {SOURCE}")
    lines = SOURCE.read_text(encoding="utf-8-sig").splitlines()
    document = Document()
    section = document.sections[0]
    section.page_width = Cm(21)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2.5)
    section.left_margin = Cm(3)
    section.right_margin = Cm(2)
    section.header_distance = Cm(1.2)
    section.footer_distance = Cm(1.2)
    section.different_first_page_header_footer = True

    normal = document.styles["Normal"]
    set_style_font(normal, size=13)
    normal.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    normal.paragraph_format.line_spacing = 1.5
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.first_line_indent = Cm(1)
    normal.paragraph_format.widow_control = True
    title_style = document.styles["Title"]
    set_style_font(title_style, size=16, bold=True, color=BLACK)
    title_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_style.paragraph_format.first_line_indent = Cm(0)
    title_style.paragraph_format.space_after = Pt(16)
    for name, size in (("Heading 1", 16), ("Heading 2", 14), ("Heading 3", 13)):
        style = document.styles[name]
        set_style_font(style, size=size, bold=True, color=BLACK)
        style.paragraph_format.keep_with_next = True
        style.paragraph_format.first_line_indent = Cm(0)
        style.paragraph_format.space_before = Pt(12)
        style.paragraph_format.space_after = Pt(6)
        style.paragraph_format.line_spacing = 1.15
    document.styles["Heading 1"].paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
    document.styles["Heading 1"].paragraph_format.space_after = Pt(16)
    document.styles["Heading 2"].paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
    document.styles["Heading 3"].paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
    for name in ("List Bullet", "List Number"):
        style = document.styles[name]
        set_style_font(style, size=13)
        style.paragraph_format.left_indent = Cm(0.9)
        style.paragraph_format.first_line_indent = Cm(-0.45)
        style.paragraph_format.line_spacing = 1.3
        style.paragraph_format.space_after = Pt(3)
    if "Caption" in document.styles:
        caption = document.styles["Caption"]
        set_style_font(caption, size=10)
        caption.font.italic = True
        caption.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
        caption.paragraph_format.first_line_indent = Cm(0)
        caption.paragraph_format.space_after = Pt(10)

    header = section.header.paragraphs[0]
    header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    header.paragraph_format.space_after = Pt(0)
    run = header.add_run("WEBGIS · TÌM KIẾM VÀ PHÂN TÍCH NHÀ TRỌ")
    run.font.name = "Times New Roman"
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(120, 130, 122)
    add_page_field(section.footer.paragraphs[0])
    section.footer.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
    first_footer = section.first_page_footer.paragraphs[0]
    first_footer.text = ""
    first_header = section.first_page_header.paragraphs[0]
    first_header.text = ""

    add_cover(document)
    toc_title = document.add_paragraph(style="Title")
    toc_title.paragraph_format.page_break_before = False
    toc_title.add_run("MỤC LỤC")
    add_toc_field(document)
    note = document.add_paragraph()
    note.alignment = WD_ALIGN_PARAGRAPH.LEFT
    note.paragraph_format.first_line_indent = Cm(0)
    note.paragraph_format.space_before = Pt(8)
    note_run = note.add_run("Nếu mục lục chưa tự cập nhật trong Microsoft Word, nhấn Ctrl+A rồi F9.")
    note_run.italic = True
    note_run.font.size = Pt(9)
    in_code = False
    code_lines = []
    i = 0
    while i < len(lines):
        raw = lines[i]
        text = raw.strip()
        if text.startswith("```"):
            if not in_code:
                in_code = True
                code_lines = []
            else:
                p = document.add_paragraph()
                p.paragraph_format.left_indent = Cm(0.5)
                p.paragraph_format.right_indent = Cm(0.4)
                p.paragraph_format.first_line_indent = Cm(0)
                p.paragraph_format.space_before = Pt(3)
                p.paragraph_format.space_after = Pt(8)
                p.paragraph_format.line_spacing = 1.05
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                p.paragraph_format.keep_together = True
                p.paragraph_format.widow_control = False
                shading = OxmlElement("w:shd")
                shading.set(qn("w:fill"), "F3F5F3")
                p._p.get_or_add_pPr().append(shading)
                run = p.add_run("\n".join(code_lines))
                run.font.name = "Consolas"
                run.font.size = Pt(9)
                in_code = False
            i += 1
            continue
        if in_code:
            code_lines.append(raw)
            i += 1
            continue
        if not text or text == "---":
            i += 1
            continue
        if text.startswith("|"):
            group = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                group.append(lines[i].strip())
                i += 1
            add_table(document, group)
            continue
        image_match = re.match(r"!\[(.*?)\]\((.*?)\)", text)
        if image_match:
            alt, path = image_match.groups()
            image_path = (ROOT / path).resolve()
            if not image_path.exists():
                raise FileNotFoundError(f"Không tìm thấy hình minh họa: {image_path}")
            p = document.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.first_line_indent = Cm(0)
            p.paragraph_format.space_before = Pt(4)
            p.paragraph_format.space_after = Pt(2)
            inline = p.add_run()
            inline.add_picture(str(image_path), width=Cm(15.7))
            drawing_props = inline._r.find(".//" + qn("wp:docPr"))
            if drawing_props is not None:
                drawing_props.set("descr", alt)
            caption = document.add_paragraph(style="Caption")
            caption.add_run(alt)
            i += 1
            continue
        if text.startswith("# "):
            title = text[2:].strip()
            p = document.add_paragraph(style="Heading 1")
            if title == "MỞ ĐẦU" or title.startswith("CHƯƠNG ") or title in ("KẾT LUẬN VÀ KIẾN NGHỊ", "TÀI LIỆU THAM KHẢO") or title.startswith("PHỤ LỤC "):
                p.paragraph_format.page_break_before = True
            add_inline(p, title)
            i += 1
            continue
        if text.startswith("## "):
            p = document.add_paragraph(style="Heading 2")
            add_inline(p, text[3:].strip())
            i += 1
            continue
        if text.startswith("### "):
            p = document.add_paragraph(style="Heading 3")
            if text.startswith("### 7.3.2.") or text.startswith("### 7.3.3."):
                p.paragraph_format.page_break_before = True
            add_inline(p, text[4:].strip())
            i += 1
            continue
        if text.startswith("\\[") or text.startswith("\\]"):
            i += 1
            continue
        if text.startswith("- "):
            p = document.add_paragraph(style="List Bullet")
            add_inline(p, text[2:])
            i += 1
            continue
        ordered = re.match(r"^(\d+)\.\s+(.*)$", text)
        if ordered:
            p = document.add_paragraph(style="List Paragraph")
            p.paragraph_format.left_indent = Cm(0.8)
            p.paragraph_format.first_line_indent = Cm(0)
            p.paragraph_format.line_spacing = 1.3
            add_inline(p, f"{ordered.group(1)}. {ordered.group(2)}")
            i += 1
            continue
        if text.startswith("\\") and any(symbol in text for symbol in ("sqrt", "≤", "x_")):
            p = document.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.first_line_indent = Cm(0)
            p.paragraph_format.space_before = Pt(4)
            p.paragraph_format.space_after = Pt(8)
            formula = text.replace("\\[", "").replace("\\]", "").replace("\\sqrt", "√").replace("\\", "")
            run = p.add_run(formula)
            run.italic = True
            run.font.name = "Cambria Math"
            run.font.size = Pt(12)
            i += 1
            continue
        p = document.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.first_line_indent = Cm(1)
        add_inline(p, text)
        i += 1

    settings = document.settings.element
    update_fields = OxmlElement("w:updateFields")
    update_fields.set(qn("w:val"), "true")
    settings.append(update_fields)
    document.core_properties.title = TITLE
    document.core_properties.subject = "Báo cáo đề tài WebGIS"
    document.core_properties.language = "vi-VN"
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document.save(OUTPUT)
    check = Document(OUTPUT)
    print(f"Built {OUTPUT.name}: {len(check.paragraphs)} paragraphs, {len(check.tables)} tables, {len(check.inline_shapes)} images.")


if __name__ == "__main__":
    build()
