// 23. yasa: mercek çubuğu. Işık doğru uzaklıkta fitilde toplanır, mum yanar, oda aydınlanır.
{
  const al = s => document.querySelector('#m23-' + s), cubuk = al('mesafe'), kapak = document.querySelector('#m23 .kapak');
  const DURUM = [
    [21, 'Işık dağınık.', 'Güneş aynı güneş. Geniş bir lekeye yayılınca masa ılınıyor, fitil kıpırdamıyor.'],
    [43, 'Toparlanıyor.', 'Leke küçüldü, fitilden ince bir duman çıktı. Çoğu kişi tam burada sıkılıp başka işe geçer.'],
    [64, 'Odakta.', 'Fitil tutuştu, oda aydınlandı. Güneş de mercek de değişmedi, yalnız uzaklık yerini buldu.'],
    [85, 'Fazla yaklaştın.', 'Işık yeniden yayıldı, alev söndü. Bir ayrıntıya gömülünce işin kendisi soğur.'],
    [101, 'Burnunun dibinde.', 'Mercek mumun üstüne kapandı. Fitili kocaman görüyorsun, ortada ateş yok.'],
  ];
  // ışığın geldiği yön, merceğe dik yön, fitil, mercek yarıçapı, odak uzaklığı
  const U = [-.5, -.866], V = [.866, -.5], FITIL = [432, 352], R = 70, ODAK = 150, MASA = 494;
  const n = v => v.map(k => k.toFixed(1)).join(' ');
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    const d = 296 - 2.7 * p, m = [FITIL[0] + d * U[0], FITIL[1] + d * U[1]];
    const kenar = s => [m[0] + s * R * V[0], m[1] + s * R * V[1]], a = kenar(-1), b = kenar(1);
    const f = [m[0] - ODAK * U[0], m[1] - ODAK * U[1]];
    const masada = k => { const t = (MASA - k[1]) / (f[1] - k[1]); return [k[0] + t * (f[0] - k[0]), MASA]; };
    const a2 = masada(a), b2 = masada(b), ust = k => [k[0] + 900 * U[0], k[1] + 900 * U[1]];
    al('mercek').setAttribute('transform', `translate(${n(m)}) rotate(-30)`);
    al('huzme').setAttribute('d', `M${n(ust(a))}L${n(a)}L${n(b)}L${n(ust(b))}Z`);
    al('koni').setAttribute('d', f[1] < MASA ? `M${n(a)}L${n(b)}L${n(f)}ZM${n(f)}L${n(a2)}L${n(b2)}Z` : `M${n(a)}L${n(b)}L${n(b2)}L${n(a2)}Z`);
    const en = Math.max(9, Math.abs(a2[0] - b2[0]) / 2), leke = al('leke');
    leke.setAttribute('cx', (a2[0] + b2[0]) / 2); leke.setAttribute('cy', MASA); leke.setAttribute('rx', en); leke.setAttribute('ry', en * .24);
    leke.style.opacity = Math.min(.9, .24 + 9 / en);
    const yanik = p >= 43 && p < 64, sicak = yanik ? 1 : 0;
    al('koni').style.opacity = yanik ? .62 : .4;
    al('alev').style.opacity = sicak;
    al('alev').setAttribute('transform', `translate(432 352) scale(1 ${(1 + .08 * Math.sin(p * 1.7)).toFixed(3)}) skewX(${(4 * Math.sin(p)).toFixed(1)}) translate(-432 -352)`);
    al('isima').style.opacity = sicak;
    al('kor').style.opacity = p >= 32 && p < 72 ? 1 : 0;
    al('duman').style.opacity = p >= 32 && p < 43 ? .8 : p >= 64 && p < 80 ? .9 : 0;
    al('oda').style.opacity = yanik ? 1 : .24;
    kapak.style.setProperty('--ana', yanik ? '#4a3a26' : '#2a2d34');
    const q = DURUM.find(k => p < k[0]), kutu = al('durum');
    if (kutu.dataset.d !== q[1]) {
      kutu.dataset.d = q[1];
      const kalin = document.createElement('b'); kalin.textContent = q[1];
      kutu.replaceChildren(kalin, ' ' + q[2]);
    }
    cubuk.setAttribute('aria-valuetext', q[1]);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
