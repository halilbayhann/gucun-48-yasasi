"""Yasalar arasında yinelenenleri bulur.
python tekrar.py            bütün yasalar: ortak söz dizileri, yinelenen kurgu adları, yinelenen nasihatler
python tekrar.py 9          yalnız 9. yasanın ötekilerle ortak yanları
python tekrar.py nasihat    şimdiye kadar kullanılan bütün nasihatler"""
import html, re, sys
from collections import defaultdict
from pathlib import Path

KOK = Path(__file__).parents[1] / "kaynak/maddeler"
duz = lambda s: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"(?s)<svg.*?</svg>", " ", s)))).strip()


def bolum(s, ad):
    r = re.search(rf'(?s)<section[^>]*id="m\d+-{ad}".*?</section>', s)
    return r.group(0) if r else ""


yasa = {int(f.stem): f.read_text("utf-8") for f in sorted(KOK.glob("[0-9][0-9].html"))}
sec = sys.argv[1] if len(sys.argv) > 1 else ""
nas = {n: [duz(a) for a in re.findall(r"(?s)<blockquote[^>]*>(.*?)</blockquote>", bolum(s, "nasihat"))] for n, s in yasa.items()}
if sec == "nasihat":
    for n, l in nas.items():
        for a in l:
            print(f"{n:2d}  {a}")
    sys.exit()
tek = int(sec) if sec else None
ilgili = lambda ns: len(ns) > 1 and (tek is None or tek in ns)

yer = defaultdict(set)
K = 6
for n, s in yasa.items():
    s = s.replace(bolum(s, "kaynak"), "")
    k = re.findall(r"[\wâîûÂÎÛ’]+", re.sub(r'(?s)<nav.*?</nav>', "", re.sub(r"(?s)<svg.*?</svg>", " ", s)) and duz(re.sub(r'(?s)<nav.*?</nav>', "", s)).lower())
    for i in range(len(k) - K + 1):
        yer[tuple(k[i:i + K])].add(n)
gruplar = defaultdict(list)
for d, ns in yer.items():
    if ilgili(ns):
        gruplar[tuple(sorted(ns))].append(" ".join(d))
print("== Ortak söz dizileri (6 sözcük)")
for ns, l in sorted(gruplar.items(), key=lambda x: (-len(x[0]), x[0])):
    print(ns, "|", " / ".join(l[:6]), "…" if len(l) > 6 else "")

adlar = defaultdict(set)
for n, s in yasa.items():
    for b in re.findall(r'(?s)<div class="olay">(.*?)</div>', s):
        for c in re.split(r"[.!?“”:]\s*", duz(re.sub(r"(?s)<h3>.*?</h3>|<b>.*?</b>", " ", b))):
            w = c.split()
            for i, x in enumerate(w):
                x = re.split(r"[’,]", x)[0]
                if re.fullmatch(r"[A-ZÇĞİÖŞÜ][a-zçğıöşüâîû]{2,}", x) and (i > 0 or len(w) > 1):
                    adlar[x].add((n, i > 0))
print("\n== Birden çok yasanın günlük olaylarında geçen adlar")
for a, v in sorted(adlar.items()):
    ns = {n for n, _ in v}
    if ilgili(ns) and any(i for _, i in v):
        print(f"{a}: {sorted(ns)}")

print("\n== Yinelenen nasihatler")
o = [(n, a, set(re.findall(r"\w{4,}", a.lower()))) for n, l in nas.items() for a in l]
for i, (n, a, x) in enumerate(o):
    for m, b, y in o[i + 1:]:
        if n != m and ilgili({n, m}) and x and y and len(x & y) / min(len(x), len(y)) > .55 and len(x & y) > 2:
            print(f"{n} ve {m}: {a[:90]} || {b[:90]}")
