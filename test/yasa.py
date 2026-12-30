"""Tek bir yasayı denetler ve önizleme görüntülerini çıkarır. Asıl çıktı dosyasına dokunmaz.
Kullanım: python yasa.py 7 <klasör> [--metin]
  --metin : yalnız metin ve bağlantı denetimi (tarayıcı açmaz, birkaç saniye sürer)
Bilgisayarın belleği az olduğu için aynı anda tek tarayıcı açılır; sıra beklenir."""
import base64, html, io, msvcrt, os, re, shutil, subprocess, sys, tempfile, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
KOK = Path(__file__).resolve().parents[1]
NO = int(sys.argv[1])
CIKTI = Path(sys.argv[2])
CIKTI.mkdir(parents=True, exist_ok=True)
kaynak = KOK / "kaynak/maddeler" / f"{NO:02d}.html"
m = kaynak.read_text("utf-8")
sorun, uyari = [], []


def sart(tamam, mesaj):
    if not tamam:
        sorun.append(mesaj)


# --- yapı ---
sart(re.match(rf'\s*<article class="madde" id="m{NO}" data-no="{NO}" data-renk="(kobalt|bordo|petrol|mor|toprak|zumrut|gul|komur)">', m), "article açılışı kalıba uymuyor")
sart(m.rstrip().endswith("</article>"), "dosya </article> ile bitmiyor")
for ek in ("ozet", "gunluk", "uygula", "sinir", "ust", "nasihat", "son", "kaynak"):
    sart(f'id="m{NO}-{ek}"' in m, f"zorunlu bölüm yok: m{NO}-{ek}")
idler = re.findall(r'\sid="([^"]+)"', m)
sart(len(idler) == len(set(idler)), "yinelenen id: " + ", ".join({i for i in idler if idler.count(i) > 1}))
sart(all(i == f"m{NO}" or i.startswith(f"m{NO}-") for i in idler), "m%d- ile başlamayan id: %s" % (NO, [i for i in idler if not i.startswith(f"m{NO}")]))
for hedef in re.findall(r'href="#([^"]+)"', m):
    sart(hedef in idler, f"bağlantının hedefi yok: #{hedef}")
sart(not re.search(r"<(script|style|img|iframe|link)\b", m), "script/style/img/iframe/link kullanılamaz")
sart(m.count('class="bant ana acilis"') >= 2, "en az iki uzun hikâye açılışı (bant ana acilis) olmalı")
sart('class="not"' in m, "en az bir 'not' kutusu (efsane ile tarih ya da belirsizlik) olmalı")
sart(m.count('class="olay"') >= 4, "en az dört günlük hayat olayı olmalı")
sart(all(("aria-label=" in s) or ('aria-hidden="true"' in s) for s in re.findall(r"<svg[^>]*>", m)), "svg'de aria-label ya da aria-hidden eksik")
for et in ("article", "section", "div", "aside", "svg", "g", "ul", "ol", "dl", "table", "blockquote", "p", "h2", "h3"):
    a, k = len(re.findall(rf"<{et}[\s>]", m)), m.count(f"</{et}>")
    sart(a == k, f"<{et}> açılış/kapanış sayısı farklı: {a}/{k}")

# --- metin ---
govde = re.sub(r"(?s)<svg.*?</svg>", " ", m)
metin = html.unescape(re.sub(r"<[^>]+>", " ", govde))
metin = re.sub(r"\s+", " ", metin)
kelime = len(metin.split())
sart(3000 <= kelime <= 5200, f"kelime sayısı {kelime} (3000–5200 olmalı)")
sart("'" not in metin and '"' not in metin, "düz tırnak var, ’ “ ” kullan: " + str(re.findall(r".{12}['\"].{12}", metin)[:4]))
sart(metin.count("—") == 0, f"uzun tire (—) kullanma, {metin.count('—')} tane var")
sart("Greene" in metin, "kaynak bölümünde Robert Greene ve kitabın adı anılmalı")
sart("kurgu" in metin.lower(), "günlük hayat örneklerinin kurgu olduğu yazılmalı")
for k, n in (("Unutma", 4), ("adeta", 3), ("aslında", 9), ("tam da", 5), ("Üstelik", 5)):
    if metin.count(k) >= n:
        uyari.append(f"'{k}' {metin.count(k)} kez geçiyor")
kb = re.sub(r"(?s)<section[^>]*-kaynak\".*", "", m)
sart("http" not in re.sub(r"(?s)<svg.*?</svg>", "", kb), "bağlantılar yalnız kaynak bölümünde olmalı")
baglar = sorted(set(re.findall(r'href="(https?://[^"]+)"', m)))
sart(len(baglar) >= 6, f"en az 6 ayrı kaynak bağlantısı olmalı ({len(baglar)} var)")


GECTI = Path(tempfile.gettempdir()) / "g48-acilan-baglar.txt"   # bir kez açılan bağlantı yeniden istenmez, siteler yorulmaz
gecti = set(GECTI.read_text("utf-8").splitlines()) if GECTI.exists() else set()


def bak(u):
    if u in gecti:
        return u, 200
    try:
        r = urllib.request.Request(html.unescape(u), headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
        with urllib.request.urlopen(r, timeout=25) as y:
            if y.status == 200:
                with open(GECTI, "a", encoding="utf-8") as g:
                    g.write(u + "\n")
            return u, y.status
    except urllib.error.HTTPError as e:
        return u, e.code
    except Exception as e:
        return u, type(e).__name__


with ThreadPoolExecutor(3) as h:
    for u, d in h.map(bak, baglar):
        if d in (404, 410):
            sorun.append(f"kaynak sayfası yok ({d}): {u}")
        elif d != 200:
            uyari.append(f"kaynak açılamadı, elle doğrula ({d}): {u}")

# --- tarayıcı ---
if "--metin" not in sys.argv:
    from PIL import Image
    from cdp import Tarayici

    gecici = Path(tempfile.mkdtemp(prefix=f"g48-{NO}-"))
    sayfa = gecici / "yasa.html"
    r = subprocess.run([sys.executable, str(KOK / "derle.py"), str(NO), str(sayfa)], capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        print(r.stderr[-1500:])
        sys.exit(1)
    kilit = open(Path(tempfile.gettempdir()) / "g48-tarayici.kilit", "a+b")
    bekle = time.time()
    while True:
        try:
            kilit.seek(0)
            msvcrt.locking(kilit.fileno(), msvcrt.LK_NBLCK, 1)
            break
        except OSError:
            if time.time() - bekle > 540:
                print("tarayıcı sırası 9 dakikada gelmedi, yeniden dene")
                sys.exit(2)
            time.sleep(1)
    t = None
    try:
        t = Tarayici(str(gecici / "profil"))
        t.call("Page.enable")
        t.call("Page.addScriptToEvaluateOnNewDocument", {"source": "window.__h=[];addEventListener('error',e=>__h.push(e.message+' @'+e.lineno))"})

        def boyut(w, h):
            t.call("Emulation.setDeviceMetricsOverride", {"width": w, "height": h, "deviceScaleFactor": 1, "mobile": w < 600})
            t.call("Emulation.setEmulatedMedia", {"features": [{"name": "prefers-color-scheme", "value": "light"}, {"name": "prefers-reduced-motion", "value": "reduce"}]})
            time.sleep(.25)

        def resim(clip=None):
            p = {"format": "jpeg", "quality": 82}
            if clip:
                p |= {"clip": clip, "captureBeyondViewport": True}
            return Image.open(io.BytesIO(base64.b64decode(t.call("Page.captureScreenshot", p)["data"]))).convert("RGB")

        def yan_yana(rs, ad, sutun):
            h = max(i.height for i in rs)
            sat = -(-len(rs) // sutun)
            o = Image.new("RGB", (sutun * (rs[0].width + 10), sat * (h + 10)), "#999")
            for n, i in enumerate(rs):
                o.paste(i, ((n % sutun) * (i.width + 10), (n // sutun) * (h + 10)))
            o.save(CIKTI / ad, quality=84)

        def dilimle(w, olcek, dilim, ad):
            """Sayfanın tamamını dikey dilimlere bölüp yan yana koyar."""
            boy = t.js("document.documentElement.scrollHeight")
            rs, y = [], 0
            t.js("document.querySelectorAll('.ust,.bolumler').forEach(e=>e.style.position='static')")
            while y < boy:
                h = min(dilim, boy - y)
                rs.append(resim({"x": 0, "y": y, "width": w, "height": h, "scale": olcek}))
                y += dilim
            t.js("document.querySelectorAll('.ust,.bolumler').forEach(e=>e.style.position='')")
            if rs[-1].height < rs[0].height:
                tam = Image.new("RGB", rs[0].size, "#999")
                tam.paste(rs[-1], (0, 0))
                rs[-1] = tam
            return rs

        boyut(1280, 860)
        t.call("Page.navigate", {"url": sayfa.as_uri()})
        for _ in range(40):
            time.sleep(.25)
            if t.js("document.readyState") == "complete":
                break
        t.js("document.fonts.ready.then(()=>1)")
        hata = t.js("__h.join(' | ')")
        sart(not hata, "betik hatası: " + str(hata))
        # kapaktaki etkileşim: kaydırma çubuğu ya da seçim düğmeleri
        tur = t.js("document.querySelector('.kapak input[type=range]')?'cubuk':document.querySelectorAll('.kapak .secim button').length>2?'secim':''")
        sart(tur, "kapakta kaydırma çubuğu ya da en az üç .secim düğmesi yok")
        if tur:
            adim = [0, 25, 50, 75, 100] if tur == "cubuk" else list(range(t.js("document.querySelectorAll('.kapak .secim button').length")))
            durum, kareler = [], []
            for v in adim:
                if tur == "cubuk":
                    t.js(f"(()=>{{const c=document.querySelector('.kapak input[type=range]');c.value=+c.min+(c.max-c.min)*{v}/100;c.dispatchEvent(new Event('input',{{bubbles:true}}))}})()")
                else:
                    t.js(f"document.querySelectorAll('.kapak .secim button')[{v}].click()")
                time.sleep(.2)
                durum.append(t.js("document.querySelector('.kapak .durum')?.textContent.trim()||''"))
                kareler.append(resim().resize((800, 537)))
            sart(all(durum) and len(set(durum)) >= 3, f"kapak en az üç ayrı durum göstermeli: {[d[:30] for d in durum]}")
            yan_yana(kareler[:6], "kapak.jpg", 2)
            hata = t.js("__h.join(' | ')")
            sart(not hata, "kapak kullanılınca betik hatası: " + str(hata))
            t.js("(()=>{const c=document.querySelector('.kapak input[type=range]');if(c){c.value=c.defaultValue;c.dispatchEvent(new Event('input',{bubbles:true}))}else document.querySelector('.kapak .secim button').click()})()")
        for w, h in ((1280, 860), (720, 900), (360, 740), (390, 844)):
            boyut(w, h)
            sart(t.js("document.documentElement.scrollWidth<=innerWidth"), f"{w} px genişlikte sayfa yana taşıyor")
            tasan = t.js("[...document.querySelectorAll('.madde *')].filter(e=>!e.closest('svg,.scroll')&&e.getBoundingClientRect().right>innerWidth+1).slice(0,3).map(e=>e.tagName+'.'+e.className+' '+e.textContent.trim().slice(0,30)).join(' | ')")
            sart(not tasan, f"{w} px genişlikte taşan öğe: {tasan}")
            kucuk = t.js("[...document.querySelectorAll('.madde svg text')].filter(e=>{const r=e.closest('svg').getBoundingClientRect(),b=e.closest('svg').viewBox.baseVal;return r.width&&parseFloat(getComputedStyle(e).fontSize)*Math.min(r.width/b.width,r.height/b.height)<11}).map(e=>e.textContent).slice(0,4).join(', ')")
            sart(not kucuk, f"{w} px genişlikte 11 pikselden küçük çizim yazısı: {kucuk}")
            if w == 1280:
                rs = dilimle(1265, .5, -(-t.js("document.documentElement.scrollHeight") // 6), "")
                yan_yana(rs, "genis.jpg", len(rs))
                sart(t.js("(()=>{const b=document.querySelector('.bolumler');return b.scrollWidth<=b.clientWidth})()"), "bölüm şeridi 1280 pikselde tek satıra sığmıyor, adları kısalt")
            if w == 390:
                rs = dilimle(390, .62, -(-t.js("document.documentElement.scrollHeight") // 11), "")
                yan_yana(rs, "telefon.jpg", len(rs))
    finally:
        if t:
            t.kapat()
        kilit.seek(0)
        msvcrt.locking(kilit.fileno(), msvcrt.LK_UNLCK, 1)
        kilit.close()
        shutil.rmtree(gecici, ignore_errors=True)

for u in uyari:
    print("UYARI ", u)
for s in sorun:
    print("SORUN ", s)
print(f"Yasa {NO}: {kelime} kelime, {len(baglar)} kaynak, " + ("TEMİZ" if not sorun else f"{len(sorun)} sorun"))
if "--metin" not in sys.argv:
    print("Görüntüler:", *(str(CIKTI / a) for a in ("kapak.jpg", "genis.jpg", "telefon.jpg")))
sys.exit(1 if sorun else 0)
