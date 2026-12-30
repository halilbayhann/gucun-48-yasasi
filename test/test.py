"""Derlenmiş sayfanın tamamını başsız Edge'de denetler.
Kullanım: python test.py <görüntü klasörü> kabuk            liste, geçişler, geri tuşu, yazı boyutu, yazı tipleri
          python test.py <görüntü klasörü> yasa 1-12        o yasaların her biri: taşma, kapak, renk karşıtlığı (açık ve koyu)
G48_HTML ortam değişkeni verilirse o dosya denetlenir.
Parçalar birbirinden bağımsızdır; bu bilgisayarda en çok ikisi aynı anda çalıştırılmalı (bellek az)."""
import base64, io, os, shutil, sys, tempfile, time
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from cdp import Tarayici

HTML = Path(os.environ.get("G48_HTML") or Path(__file__).resolve().parents[1] / "Gücün 48 Yasası.html").resolve()
CIKTI = Path(sys.argv[1])
CIKTI.mkdir(parents=True, exist_ok=True)
PARCA = sys.argv[2]
sonuc = []


def dene(ad, tamam, ek="", sessiz=False):
    sonuc.append(bool(tamam))
    if not tamam or not sessiz:
        print(("GEÇTİ  " if tamam else "KALDI  ") + ad + (f"  {ek}" if ek != "" else ""))


# Yazı taşıyan her öğenin rengini arkasındaki ilk dolu zeminle karşılaştırır; 4,5'in altını (iri yazıda 3) döndürür.
KARSITLIK = r"""(()=>{const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),son={};
const rgb=s=>son[s]??=(()=>{c.clearRect(0,0,1,1);c.fillStyle='#000';c.fillStyle=s;c.fillRect(0,0,1,1);return [...c.getImageData(0,0,1,1).data]})();
const isik=r=>{const f=r.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]};
const kotu={};for(const e of document.querySelectorAll('.madde:not([hidden]) *')){
 if(e.closest('svg')||![...e.childNodes].some(n=>n.nodeType===3&&n.data.trim()))continue;
 const s=getComputedStyle(e);if(!e.getClientRects().length)continue;let z=e,b;while(z&&(b=rgb(getComputedStyle(z).backgroundColor))[3]<250)z=z.parentElement;
 if(!z)b=[255,255,255,255];const y=isik(rgb(s.color)),a=isik(b),o=(Math.max(y,a)+.05)/(Math.min(y,a)+.05),p=parseFloat(s.fontSize),iri=p>=24||(p>=18.6&&+s.fontWeight>=700);
 if(o<(iri?3:4.5))kotu[e.tagName+' '+o.toFixed(1)]=e.textContent.trim().slice(0,30)}
return Object.entries(kotu).slice(0,4).map(x=>x.join(': ')).join(' | ')})()"""

profil = tempfile.mkdtemp(prefix="g48-")
t = Tarayici(profil)
try:
    t.call("Page.enable")
    t.call("Page.addScriptToEvaluateOnNewDocument", {"source": "window.__h=[];addEventListener('error',e=>__h.push(e.message+' @'+e.lineno))"})

    def boyut(w, h, koyu=False):
        t.call("Emulation.setDeviceMetricsOverride", {"width": w, "height": h, "deviceScaleFactor": 1, "mobile": w < 600})
        t.call("Emulation.setEmulatedMedia", {"features": [{"name": "prefers-color-scheme", "value": "dark" if koyu else "light"}, {"name": "prefers-reduced-motion", "value": "reduce"}]})

    def cek():
        time.sleep(.1)
        return Image.open(io.BytesIO(base64.b64decode(t.call("Page.captureScreenshot", {"format": "jpeg", "quality": 80})["data"]))).convert("RGB")

    boyut(1280, 860)
    t.call("Page.navigate", {"url": HTML.as_uri()})
    for _ in range(60):
        time.sleep(.25)
        if t.js("document.readyState") == "complete":
            break
    t.js("document.fonts.ready.then(()=>1)")
    dene("açılışta betik hatası yok", t.js("__h.length") == 0, t.js("__h.join(' | ')"))
    acik = "document.querySelector('.madde:not([hidden])').dataset.no"

    if PARCA == "kabuk":
        dene("yazı tipleri yüklendi", t.js("[...document.fonts].filter(f=>f.status==='loaded').length") >= 5)
        dene("dış kaynak çağrısı yok", t.js("performance.getEntriesByType('resource').filter(r=>r.name.startsWith('http')).length") == 0)
        n = t.js("document.querySelectorAll('.madde').length")
        nolar = t.js("[...document.querySelectorAll('.madde')].map(m=>m.dataset.no).join()")
        dene("yasalar sıralı", nolar.split(",") == sorted(nolar.split(","), key=int), f"{n} yasa")
        dene("listede 48 yasa, yazılan kadar bağlantı", t.js("document.querySelectorAll('.liste li').length+'/'+document.querySelectorAll('.liste a').length") == f"48/{n}")
        dene("sayfadaki başlıklar listedekiyle aynı", t.js("[...document.querySelectorAll('.madde')].filter(m=>m.querySelector('h1').textContent.replace(/\\s+/g,' ').trim()!==document.querySelector(`.liste a[data-git='${m.dataset.no}']`).textContent.trim()).map(m=>m.dataset.no).join()") == "", t.js("[...document.querySelectorAll('.madde')].filter(m=>m.querySelector('h1').textContent.replace(/\\s+/g,' ').trim()!==document.querySelector(`.liste a[data-git='${m.dataset.no}']`).textContent.trim()).map(m=>m.dataset.no).join()"))
        dene("tek yasa görünüyor", t.js("document.querySelectorAll('.madde:not([hidden])').length") == 1)
        t.js("document.querySelector('#listeac').click()")
        dene("liste açılıyor", t.js("document.querySelector('#liste').open"))
        cek().save(CIKTI / "liste.jpg")
        hedef = nolar.split(",")[-1]
        t.js(f"document.querySelector(`.liste a[data-git='{hedef}']`).click()")
        dene("listeden seçince o yasa açılıyor, liste kapanıyor", t.js(acik) == hedef and not t.js("document.querySelector('#liste').open"))
        dene("adres seçilen yasayı gösteriyor", t.js("location.hash") == "#" + hedef, t.js("location.hash"))
        t.js("history.back()")
        time.sleep(.4)
        dene("geri tuşu önceki yasaya dönüyor", t.js(acik) == "1", t.js(acik))
        gez = ["1"]
        while t.js("(()=>{const a=[...document.querySelectorAll('.madde:not([hidden]) .gecis a')].find(a=>a.textContent.startsWith('Sonraki'));a?.click();return !!a})()"):
            gez.append(t.js(acik))
        dene("“sonraki yasa” ile baştan sona gidiliyor", gez == nolar.split(","), len(gez))
        t.call("Page.reload")
        time.sleep(3)
        dene("yenileyince kalınan yasa açılıyor", t.js(acik) == hedef, t.js(acik))
        t.js("document.querySelector('#buyut').click()")
        dene("yazı büyütme çalışıyor", t.js("getComputedStyle(document.documentElement).fontSize") == "18.7px", t.js("getComputedStyle(document.documentElement).fontSize"))
        boyut(390, 844)
        t.js("document.querySelector('#listeac').click()")
        cek().save(CIKTI / "liste-telefon.jpg")
        dene("telefonda liste taşmıyor", t.js("(()=>{const l=document.querySelector('#liste');return l.scrollWidth<=l.clientWidth&&l.getBoundingClientRect().right<=innerWidth+1})()"))
    else:
        a, b = map(int, sys.argv[3].split("-"))
        nolar = [n for n in map(int, t.js("[...document.querySelectorAll('.madde')].map(m=>m.dataset.no).join()").split(",")) if a <= n <= b]
        acikk, koyuk, telk = [], [], []
        for n in nolar:
            boyut(1280, 860)
            t.js(f"document.querySelector(`.liste a[data-git='{n}']`).click()")
            time.sleep(.15)
            dene(f"{n}: açılıyor, rengi doğru", t.js(acik) == str(n) and t.js("document.documentElement.dataset.renk===document.querySelector('.madde:not([hidden])').dataset.renk"), sessiz=True)
            dene(f"{n}: bölüm şeridi sığıyor", t.js("(()=>{const b=document.querySelector('.madde:not([hidden]) .bolumler');return b.scrollWidth<=b.clientWidth})()"), sessiz=True)
            dene(f"{n}: bölüm bağlantıları yerine gidiyor", t.js("[...document.querySelectorAll('.madde:not([hidden]) .bolumler a')].every(a=>document.getElementById(a.getAttribute('href').slice(1))?.closest('.madde').hidden===false)"), sessiz=True)
            durum = t.js("""(()=>{const k=document.querySelector('.madde:not([hidden]) .kapak'),c=k.querySelector('input[type=range]'),d=()=>k.querySelector('.durum').textContent.trim();
              if(c){const i=c.value,s=[0,25,50,75,100].map(v=>{c.value=+c.min+(c.max-c.min)*v/100;c.dispatchEvent(new Event('input',{bubbles:true}));return d()});c.value=i;c.dispatchEvent(new Event('input',{bubbles:true}));return new Set(s).size}
              const b=[...k.querySelectorAll('.secim button')];const s=b.map(x=>{x.click();return d()});b[0]?.click();return new Set(s).size})()""")
            dene(f"{n}: kapak en az üç durum gösteriyor", durum >= 3, durum, sessiz=True)
            k = t.js(KARSITLIK)
            dene(f"{n}: açık temada yazılar okunur", not k, k, sessiz=True)
            acikk.append(cek().resize((640, 430)))
            boyut(1280, 860, True)
            k = t.js(KARSITLIK)
            dene(f"{n}: koyu temada yazılar okunur", not k, k, sessiz=True)
            t.js("document.querySelectorAll('.madde:not([hidden]) .acilis')[0].scrollIntoView()")
            koyuk.append(cek().resize((640, 430)))
            t.js("scrollTo(0,0)")
            for w, h in ((360, 740), (390, 844)):
                boyut(w, h)
                time.sleep(.1)
                tasan = t.js("[...document.querySelectorAll('.madde:not([hidden]) *')].filter(e=>!e.closest('svg,.scroll')&&e.getBoundingClientRect().right>innerWidth+1).slice(0,3).map(e=>e.tagName+' '+e.textContent.trim().slice(0,30)).join(' | ')")
                dene(f"{n}: {w} px taşma yok", not tasan and t.js("document.documentElement.scrollWidth<=innerWidth"), tasan, sessiz=True)
            telk.append(cek().resize((292, 633)))
        for ad, ks, sutun in (("acik", acikk, 3), ("koyu", koyuk, 3), ("telefon", telk, 6)):
            w, h = ks[0].size
            o = Image.new("RGB", (sutun * (w + 8), -(-len(ks) // sutun) * (h + 8)), "#999")
            for i, r in enumerate(ks):
                o.paste(r, ((i % sutun) * (w + 8), (i // sutun) * (h + 8)))
            o.save(CIKTI / f"{ad}-{a:02d}-{b:02d}.jpg", quality=82)
        print("denetlenen yasalar:", *nolar)
    dene("sonunda da betik hatası yok", t.js("__h.length") == 0, t.js("__h.join(' | ')"))
finally:
    t.kapat()
    shutil.rmtree(profil, ignore_errors=True)
print(f"{PARCA} {' '.join(sys.argv[3:])}: {sum(sonuc)}/{len(sonuc)}")
sys.exit(0 if all(sonuc) else 1)
