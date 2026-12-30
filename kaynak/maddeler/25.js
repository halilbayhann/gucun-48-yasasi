// 25. yasa: çekiç çubuğu. Mermer blok alçaldıkça içinden kendini yontan insan çıkar, fazla vurunca geriye talaş kalır.
{
  const al = s => document.querySelector('#m25-' + s), cubuk = al('cekic');
  const DURUM = [
    [20, 'Ham taş.', 'Üstüne başkaları bir yüz çizmiş. İçinde ne olduğunu ancak ilk vuruştan sonra göreceksin.'],
    [42, 'Yüz belirdi.', 'Gürültü çok, toz çok. Çevrende “eski hâlin iyiydi” diyenler çıkar, ellerinde belki de haklı bir şey vardır.'],
    [66, 'Kendi elinden.', 'Çekiç sende, keski sende. Ayakların hâlâ geldiğin taşın içinde ve seni ayakta tutan da o.'],
    [86, 'Fazla cila.', 'Bütün izleri sildin. Pürüzsüz oldun, inceldin. Yüzünü nerede bıraktığını hatırlıyor musun?'],
    [101, 'Geriye talaş kaldı.', 'Her sabah yeniden başlayan, sonunda kaidede bir çift ayak bırakır. Yerdeki yığın sendin.'],
  ];
  // taşın üst kenarı: her durumda başlangıç ve bitiş yüksekliği
  const KENAR = [[70, 78], [226, 262], [356, 372]];
  const goster = (s, a) => { al(s).style.display = a ? '' : 'none'; };
  const ciz = () => {
    const p = +cubuk.value, n = DURUM.findIndex(k => p < k[0]), bas = n ? DURUM[n - 1][0] : 0;
    const t = Math.max(0, Math.min(1, (p - bas) / (DURUM[n][0] - 1 - bas)));
    const tas = n < 3;
    ['tepe', 'on', 'yan', 'damar'].forEach(s => goster(s, tas));
    if (tas) {
      const y = KENAR[n][0] + t * (KENAR[n][1] - KENAR[n][0]), k = n ? 1 : .35, s = v => (y + v * k).toFixed(1);
      al('on').setAttribute('d', `M280 480L282 ${s(8)}L304 ${s(-7)}L330 ${s(9)}L354 ${s(-3)}L382 ${s(12)}L406 ${s(0)}L430 ${s(-9)}L452 ${s(5)}V480Z`);
      al('yan').setAttribute('d', `M452 480V${s(5)}L474 ${(y - 16).toFixed(1)}L496 ${(y - 22).toFixed(1)}V454Z`);
      al('tepe').setAttribute('d', `M282 ${s(12)}L330 ${(y - 26).toFixed(1)}H496L452 ${s(12)}Z`);
    }
    goster('insan', n === 1 || n === 2);
    goster('kol2', n === 2);
    goster('goz1', n === 1);
    goster('goz2', n === 2);
    goster('cizim', n === 0);
    goster('alet', n === 0);
    goster('kivilcim', n === 2);
    goster('ince', n === 3);
    goster('ayak', n === 4);
    [1, 2, 3, 4].forEach(i => goster('y' + i, i === 1 ? n === 1 || n === 2 : i === 2 ? n === 2 || n === 3 : i === n));
    al('kol').setAttribute('transform', `rotate(${(7 * Math.sin(p * .8)).toFixed(1)} 420 262)`);
    al('bas').setAttribute('transform', `rotate(${n === 2 ? -7 : 3} 368 214)`);
    al('ince').setAttribute('transform', `translate(373 480) scale(${(1 - .16 * t).toFixed(3)} 1) translate(-373 -480)`);
    const q = DURUM[n], kutu = al('durum');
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
