// 8. yasa: olta. Çubuk bekleme süresi; balık yaklaşır, dokunur, yutar ya da yemi alıp gider.
{
  const al = s => document.querySelector('#m8 ' + s), cubuk = al('#m8-sabir');
  const DURUM = [
    [15, 'Suyu bulandırdın.', 'Olta suya değer değmez çektin. Balık daha yemi görmeden kaçtı.'],
    [38, 'Seni görmedi, yemi gördü.', 'Kendi isteğiyle yaklaşıyor. Şimdi senden beklenen tek şey kıpırdamamak.'],
    [62, 'Mantar oynadı.', 'Yeme burnuyla dokundu, henüz yutmadı. Çoğu insan oltayı işte burada çeker.'],
    [87, 'Şimdi çek.', 'Yemi yuttu, olta senin elinde. Bundan sonra yeri de zamanı da sen seçersin.'],
    [101, 'Kanca boş.', 'Yemi yedi ve gitti. Beklemek iyidir, doğru anı kaçıracak kadar beklemek değil.'],
  ];
  const ciz = () => {
    const p = +cubuk.value, oran = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))), ara = (a, b, t) => a + (b - a) * t;
    const erken = p < 15, cek = p >= 62 && p < 87, gec = p >= 87, burun = p >= 38 && p < 62;
    const yaz = (ad, ozellik, deger) => al('#m8-' + ad).setAttribute(ozellik, deger);
    const gor = (ad, acik) => { al('#m8-' + ad).style.opacity = acik ? 1 : 0; };
    // gün batar, geç kalınca ay çıkar
    const gun = oran(0, 86);
    yaz('gunes', 'cx', ara(480, 640, gun)); yaz('gunes', 'cy', ara(92, 236, gun * gun)); gor('gunes', !gec); gor('gece', gec);
    // kamış, misina, mantar, kanca
    const x = 452, dal = 6 * oran(38, 50), zor = oran(62, 86);
    if (erken) {
      yaz('kamis', 'd', 'M258 214Q340 130 420 26'); yaz('misina', 'd', 'M420 26Q438 100 452 170');
      yaz('kanca', 'transform', 'translate(452 184)'); yaz('mantar', 'transform', 'translate(446 132) rotate(-12)');
    } else if (cek) {
      const uy = ara(150, 184, zor), kx = ara(458, 446, zor), ky = ara(400, 384, zor);
      yaz('kamis', 'd', `M250 204Q${ara(385, 400, zor)} ${ara(70, 40, zor)} 466 ${uy}`); yaz('misina', 'd', `M466 ${uy}L${kx + 6} ${ky + 10}`);
      yaz('kanca', 'transform', `translate(${kx} ${ky})`); yaz('mantar', 'transform', `translate(${ara(466, kx, .56)} ${ara(uy, ky, .56)}) rotate(5)`);
    } else {
      yaz('kamis', 'd', 'M258 214Q350 150 452 64'); yaz('misina', 'd', gec ? 'M452 64Q440 170 452 262Q472 330 452 392' : `M452 64Q446 170 452 262V${386 + dal}`);
      yaz('kanca', 'transform', `translate(${x} ${400 + (gec ? 0 : dal)})`); yaz('mantar', 'transform', `translate(${x} ${262 + (gec ? 0 : dal)}) rotate(${gec ? 0 : dal * 2})`);
    }
    gor('halkalar', erken || cek || burun); gor('yem', !cek && !gec); gor('kanca', !cek);
    // balık: başlangıç noktası ağzıdır
    const y = oran(15, 50), b = oran(87, 100);
    yaz('balik', 'transform', erken ? 'translate(540 500) scale(-.6 .6)'
      : cek ? `translate(${ara(452, 440, zor)} ${ara(404, 390, zor)}) rotate(${ara(8, 30, zor)}) scale(1.04)`
      : gec ? `translate(${ara(676, 706, b)} ${ara(446, 462, b)}) scale(-1 1)`
      : `translate(${ara(574, 466, y)} ${ara(500, 412, y)}) scale(${ara(.52, 1, y)})`);
    gor('agiz', burun); gor('dudak', !burun);
    yaz('govde', 'transform', `rotate(${cek ? ara(-5, -11, zor) : 0} 222 240)`); yaz('kafa', 'transform', `rotate(${gec ? 17 : 0} 226 140)`);
    const d = DURUM.find(s => p < s[0]), kutu = al('#m8-durum');
    if (kutu.dataset.d !== d[1]) {
      kutu.dataset.d = d[1];
      const kalin = document.createElement('b'); kalin.textContent = d[1];
      kutu.replaceChildren(kalin, ' ' + d[2]);
    }
    cubuk.setAttribute('aria-valuetext', d[1]);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
