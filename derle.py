"""Gücün 48 Yasası: kaynak\\maddeler\\NN.html (+ varsa NN.js) dosyalarını tek HTML'de birleştirir.
Kullanım: python derle.py                   ->  Gücün 48 Yasası.html (yanda Uygulamalar klasörü varsa oraya da kopyalar)
          python derle.py 7 cikti.html      ->  yalnız 7. yasanın önizlemesi (asıl dosyaya dokunmaz)
          python derle.py hepsi cikti.html  ->  yazılmış bütün yasalar, başka bir dosyaya"""
import base64, html, json, re, sys
from pathlib import Path

KOK = Path(__file__).resolve().parent
CIKTI = KOK / "Gücün 48 Yasası.html"
KOPYA = KOK.parent / "Uygulamalar"
UR = {"latin": "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212",
      "latin-ext": "U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0"}
FONTLAR = [("Bodoni Moda", "bodonimoda-normal", "normal", "500 800"), ("Literata", "literata-normal", "normal", "400 700"), ("Literata", "literata-italic", "italic", "400")]


def fontlar():
    s = ""
    for ad, dosya, stil, agirlik in FONTLAR:
        for alt, ur in UR.items():
            b = base64.b64encode((KOK / "fontlar" / f"{dosya}-{alt}.woff2").read_bytes()).decode()
            s += f'@font-face{{font-family:"{ad}";font-style:{stil};font-weight:{agirlik};font-display:swap;src:url(data:font/woff2;base64,{b}) format("woff2");unicode-range:{ur}}}\n'
    return s


adlar = json.loads((KOK / "kaynak/liste.json").read_text("utf-8"))
assert len(adlar) == 48
TEK = int(sys.argv[1]) if len(sys.argv) > 2 and sys.argv[1] != "hepsi" else None
if len(sys.argv) > 2:
    CIKTI = Path(sys.argv[2])
dosyalar = [f for f in sorted((KOK / "kaynak/maddeler").glob("[0-9][0-9].html")) if TEK in (None, int(f.stem))]
hazir = {int(f.stem) for f in dosyalar}
madde = ""
for i, f in enumerate(dosyalar):
    gecis = ""
    for etiket, komsu in (("Önceki yasa", i - 1), ("Sonraki yasa", i + 1)):
        if 0 <= komsu < len(dosyalar):
            n = int(dosyalar[komsu].stem)
            gecis += f'<a href="#{n}" data-git="{n}"><small>{etiket}</small><b>{n}. {html.escape(adlar[n - 1])}</b></a>'
    m = f.read_text("utf-8")
    assert m.count("</article>") == 1, f
    if len(adlar[int(f.stem) - 1]) > 37:   # uzun başlık kapağa sığsın
        m = m.replace("<h1>", '<h1 class="uzun">', 1)
    madde += m.replace("</article>", f'<nav class="gecis" aria-label="Diğer yasalar">{gecis}</nav>\n</article>' if gecis else "</article>")
betik = "\n".join(f"<script>\n{f.read_text('utf-8')}</script>" for f in (d.with_suffix(".js") for d in dosyalar) if f.exists())
kimlik = re.findall(r'\sid="([^"]+)"', madde)
assert len(kimlik) == len(set(kimlik)), "yinelenen id: " + str({k for k in kimlik if kimlik.count(k) > 1})
liste = "".join(f'<li><i>{n}</i>' + (f'<a href="#{n}" data-git="{n}">{html.escape(a)}</a>' if n in hazir else f"<span>{html.escape(a)}</span><small>Yazılacak</small>") + "</li>" for n, a in enumerate(adlar, 1))
s = (KOK / "kaynak/sablon.html").read_text("utf-8")
for isaret, icerik in (("/*FONTLAR*/", fontlar()), ("<!--MADDELER-->", madde), ("<!--LISTE-->", liste), ("<!--BETIKLER-->", betik)):
    assert s.count(isaret) == 1, isaret
    s = s.replace(isaret, icerik)
CIKTI.write_text(s, "utf-8", newline="\n")
if len(sys.argv) < 3 and KOPYA.is_dir():
    (KOPYA / CIKTI.name).write_text(s, "utf-8", newline="\n")
kelime = len(re.sub(r"<[^>]+>", " ", re.sub(r"(?s)<svg.*?</svg>", "", madde)).split())
print(f"{CIKTI}  {len(s) // 1024} KB, {len(hazir)} yasa, {kelime} kelime")
