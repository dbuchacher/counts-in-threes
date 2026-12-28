# puts the parts together into one page that works offline: ../index.html
#
#   python3 parts/build.py
#
# signs.json holds all 81 signs, pages1 to 3 and engine.js draw them, page.html is the frame.

import base64, json, re
from pathlib import Path

here = Path(__file__).resolve().parent
read = lambda name: (here / name).read_text(encoding="utf-8")
b64 = lambda name: base64.b64encode((here / name).read_bytes()).decode()

js = "\n".join(read(f) for f in ("core.js", "pages1.js", "pages2.js", "pages3.js", "engine.js"))
html, signs = read("page.html"), json.loads(read("signs.json"))
data = "[\n" + ",\n".join(json.dumps(s, ensure_ascii=False, separators=(",", ":")) for s in signs) + "\n]"

# fonts/han.otf has only the chinese signs that are used here. a new one needs a new cut of the font:
#   hb-subset NotoSerifCJK-Medium.ttc --face-index=3 --text-file=han.txt --layout-features= -o han.otf
used = re.sub(r"\\u([0-9A-Fa-f]{4})", lambda m: chr(int(m[1], 16)), js) + html + "".join(s["zh"] for s in signs)
missing = {c for c in used if "\u3400" <= c <= "\u9fff"} - set(read("fonts/han.txt"))
assert not missing, f"not in fonts/han.otf yet: {''.join(sorted(missing))}"

def font(family, weight, name, kind="ttf"):
    return ('@font-face{font-family:"%s";font-weight:%s;font-display:block;src:url(data:font/%s;base64,%s) format("%s")}'
            % (family, weight, kind, b64("fonts/" + name), {"ttf": "truetype", "otf": "opentype"}[kind]))

fonts = "\n".join([
    font("Book Serif", 600, "NotoSerifDisplay-SemiBold.ttf"),
    font("Book Sans", 400, "NotoSans-Regular.ttf"),
    font("Book Sans", 500, "NotoSans-Medium.ttf"),
    font("Book Sans", 600, "NotoSans-SemiBold.ttf"),
    font("Book Han", "400 600", "han.otf", "otf")])
pictures = json.dumps({k: "data:image/jpeg;base64," + b64(f"pictures/{k}.jpg") for k in ("wheel", "tree", "strip", "rim")})

for mark, what in (("/*FONTS*/", fonts), ("/*STYLE*/", read("style.css")), ("/*SIGNS*/", data), ("/*IMG*/", pictures), ("/*SCRIPT*/", js)):
    assert html.count(mark) == 1, mark
    html = html.replace(mark, what)
(here.parent / "index.html").write_text(html, encoding="utf-8")
print("index.html,", len(html.encode()) // 1024, "kb")
