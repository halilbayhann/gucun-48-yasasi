# Gücün 48 Yasası

Gücün 48 yasası, gerçek tarih hikâyeleri ve günlük hayattan örneklerle anlatılıyor. Türkçe, tek HTML dosyası, internet istemez.

**Okumak için: https://halilbayhann.github.io/gucun-48-yasasi/**

Belli bir yasaya doğrudan gitmek için adresin sonuna numarasını ekle, örneğin `https://halilbayhann.github.io/gucun-48-yasasi/#7`.

İnternetsiz okumak için `Gücün 48 Yasası.html` dosyasını indir, çift tıkla. Kurulum yok, telefonda da açılır.

## İçinde ne var?

Her yasa ayrı bir sayfadır, 48 yasa toplam 168 bin kelime tutar. Sayfalarda şunlar bulunur:

- Yasanın özü ve oynanabilen bir kapak çizimi
- Osmanlı'dan bugüne gerçek olaylar; efsane olanlar efsane diye ayrılmıştır
- İşten, aileden, komşuluktan kurgu örnekler ve her birinde daha iyi bir yol
- Uygulama adımları ve yasanın sınırı: ne zaman uymamalı, nerede yanlış olur
- Yasa sana karşı kullanılıyorsa nasıl fark eder, nasıl korunursun
- Kaynağı gösterilen nasihatler, akılda kalacaklar ve kaynak bağlantıları

Yazı boyutu büyütülür, koyu tema cihazın ayarına uyar, sayfa kaldığın yasadan açılır.

## Kitapla ilişkisi

Yasaların başlığı ve sırası Robert Greene'in *The 48 Laws of Power* (1998) kitabındandır. Metinler özgündür, kitaptan alıntı ya da çeviri değildir. Ortak hikâyeler bağımsız kaynaklardan yeniden yazıldı. Bu çalışmanın yazarla ya da yayıneviyle bağı yoktur ve kitabın yerini tutmaz.

Olgular sayfaların altındaki kaynaklarla karşılaştırıldı. Yine de hata kalmış olabilir; önemli bir bilgiyi kullanmadan önce kaynağına bak.

## Değiştirmek için

| Yer | İçeriği |
|---|---|
| `kaynak/maddeler/NN.html`, `NN.js` | Yasanın metni, çizimleri ve kapak etkileşimi |
| `kaynak/sablon.html` | Görünüm, renkler, üst menü |
| `kaynak/liste.json` | 48 yasanın başlıkları |
| `fontlar` | Bodoni Moda ve Literata (SIL Open Font License, metinleri klasörde) |

Derlemek için Python 3.10 ya da üstü yeter, ek paket gerekmez:

```
python derle.py                       48 yasayı tek HTML'de birleştirir
python test/yasa.py 7 CIKTI --metin   7. yasanın metin ve bağlantı denetimi
python test/test.py CIKTI kabuk       bütün sayfanın denetimi (Windows, Edge ve Pillow gerekir)
```

`CIKTI`, önizleme görüntülerinin yazılacağı klasördür.
