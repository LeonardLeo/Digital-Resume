"""Check the generated CV documents with Poppler, including page content."""
import subprocess
from pathlib import Path

def read_pdf(path):
    info=subprocess.check_output(["pdfinfo",str(path)],text=True)
    pages=int(next(line.split(":")[1] for line in info.splitlines() if line.startswith("Pages:")))
    content=subprocess.check_output(["pdftotext","-layout",str(path),"-"],text=True)
    assert pages>0 and "A4" in info,info
    return pages,content

short,text=read_pdf(Path("review/print-preview.pdf"))
assert short==1,(short,text)
assert "Leonard Onyiriuba" in text
assert "FiftyFirstsWellness" in text
assert "MSc Applied Data Science" not in text
assert "Property Eye" not in text
assert "Print / save PDF" not in text
full,text=read_pdf(Path("review/full-cv.pdf"))
assert 1<=full<=5,full
for term in ("Leonard Onyiriuba","FiftyFirstsWellness","Property Eye","Azets","University of Lagos","Diamond Price Prediction","GOMYCODE"):
    assert term in " ".join(text.split()),(term,text)
assert "Download HTML" not in text
assert all(page.strip() for page in text.split("\f")[:-1]),"Empty page"
print(f"PDF_EXPORT_PASS: targeted={short} page; full={full} pages; content verified")
for name in ("print-preview","full-cv"):
    subprocess.run(["pdftoppm","-r","100","-png",f"review/{name}.pdf",f"review/{name}"],check=True)
