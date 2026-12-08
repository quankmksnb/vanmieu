"""Trích chữ + ảnh từ file .docx (đọc được cả file bị hỏng phần cuối).

Cách dùng:
    python tools/extract_docx.py <thư_mục_xuất> <file1.docx> [file2.docx ...]

Mỗi file tạo một thư mục con gồm text.txt (có đánh dấu [Heading], [IMG:...], [LINK:...])
và các ảnh gốc trong word/media.
"""
import html
import io
import os
import re
import struct
import sys
import zipfile
import zlib

sys.stdout.reconfigure(encoding="utf-8")


def read_entries(path):
    """Trả về dict {tên_entry: bytes}. Nếu zip hỏng thì quét local header."""
    try:
        with zipfile.ZipFile(path) as z:
            return {n: z.read(n) for n in z.namelist()}, False
    except zipfile.BadZipFile:
        pass
    data = open(path, "rb").read()
    entries, i = {}, 0
    while (i := data.find(b"PK\x03\x04", i)) >= 0:
        _, flag, meth, _, _, _, cs, _, nl, el = struct.unpack("<HHHHHIIIHH", data[i + 4:i + 30])
        name = data[i + 30:i + 30 + nl].decode("utf8", "replace")
        start = i + 30 + nl + el
        try:
            if meth == 8:
                end = start + cs if cs and not flag & 8 else len(data)
                entries[name] = zlib.decompressobj(-15).decompress(data[start:end])
            else:
                entries[name] = data[start:start + cs]
        except zlib.error:
            pass  # entry bị cắt cụt, bỏ qua
        i += 4
    return entries, True


def extract(path, out_root):
    entries, broken = read_entries(path)
    name = os.path.splitext(os.path.basename(path))[0].replace(" ", "_")
    out = os.path.join(out_root, name)
    os.makedirs(out, exist_ok=True)

    rels = {}
    rel_xml = entries.get("word/_rels/document.xml.rels", b"").decode("utf8")
    for m in re.finditer(r"<Relationship [^>]*>", rel_xml):
        rid = re.search(r'Id="([^"]+)"', m.group(0)).group(1)
        rels[rid] = html.unescape(re.search(r'Target="([^"]+)"', m.group(0)).group(1))

    doc = entries.get("word/document.xml", b"").decode("utf8")
    lines, words = [], 0
    for p in re.findall(r"<w:p[ >].*?</w:p>", doc, re.S):
        text = html.unescape("".join(re.findall(r"<w:t[^>]*>([^<]*)</w:t>", p)))
        style = re.search(r'<w:pStyle w:val="([^"]+)"', p)
        seg = f"[{style.group(1)}] " if style and "Heading" in style.group(1) else ""
        seg += text
        seg += "".join(f" [IMG:{rels.get(r, r)}]" for r in re.findall(r'r:embed="([^"]+)"', p))
        seg += "".join(f" [LINK:{rels.get(r, r)}]" for r in re.findall(r'<w:hyperlink [^>]*r:id="([^"]+)"', p))
        if seg.strip():
            lines.append(seg)
            words += len(text.split())

    with io.open(os.path.join(out, "text.txt"), "w", encoding="utf8") as f:
        f.write("\n".join(lines))
    media = [n for n in entries if n.startswith("word/media/")]
    for n in media:
        with open(os.path.join(out, os.path.basename(n)), "wb") as f:
            f.write(entries[n])
    flag = " (FILE HỎNG: có thể thiếu ảnh/nội dung)" if broken else ""
    print(f"{name}: {words} chữ, {len(lines)} đoạn, {len(media)} ảnh{flag}")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    for p in sys.argv[2:]:
        extract(p, sys.argv[1])
