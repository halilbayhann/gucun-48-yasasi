{
  const al = s => document.querySelector('#m43 ' + s), cubuk = al('#m43-hava');
  const DURUM = [
    [25, 'Paltosuna sarıldı.', 'Şapkasını kaptırdı ama paltoyu bırakmıyor. Sen sertleştikçe o daha sıkı tutuyor.'],
    [50, 'Doğruldu.', 'Rüzgâr kesildi, ellerini gevşetti. Düğmeler hâlâ ilikli, çünkü sana henüz güvenmiyor.'],
    [75, 'Düğmelerini açtı.', 'Kimse ondan bir şey istemedi. Hava ısındı, kararı kendisi verdi.'],
    [101, 'Palto kolunda.', 'Artık seninle aynı yöne yürüyor. Yarın yine üşürse paltosunu giyebileceğini de biliyor.']
  ];
  const kar = (a, b, t) => a + (b - a) * t, sinir = t => Math.min(1, Math.max(0, t));
  const ciz = () => {
    const p = +cubuk.value, t = p / 100, k = DURUM.findIndex(d => p < d[0]);
    al('#m43-sicak').style.opacity = sinir((p - 32) / 28);
    al('#m43-gunes').setAttribute('transform', `translate(0 ${kar(520, 0, sinir((p - 18) / 47)).toFixed(1)})`);
    al('#m43-agac').setAttribute('transform', `rotate(${kar(20, 0, sinir(p / 45)).toFixed(1)} 600 500)`);
    al('#m43-ruzgar').style.opacity = p < 25 ? 1 : 0;
    const b = kar(1, .55, sinir((p - 10) / 50));
    al('#m43-bulut').setAttribute('transform', `translate(${(60 * (1 - b)).toFixed(1)} ${(60 * (1 - b)).toFixed(1)}) scale(${b.toFixed(3)})`);
    al('#m43-bulut').style.opacity = 1 - sinir((p - 45) / 25);
    DURUM.forEach((d, i) => al('#m43-e' + (i + 1)).setAttribute('display', i === k ? 'inline' : 'none'));
    const s = DURUM[k], kutu = al('#m43-durum');
    if (kutu.dataset.d !== s[1]) { kutu.dataset.d = s[1]; const e = document.createElement('b'); e.textContent = s[1]; kutu.replaceChildren(e, ' ' + s[2]); }
    cubuk.setAttribute('aria-valuetext', s[1]);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
