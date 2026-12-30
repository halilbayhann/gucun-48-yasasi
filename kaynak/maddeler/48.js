// 48. yasa: aynı su dört hâle girer, yüzü değişse de hep aynı sudur.
{
  const kok = document.querySelector('#m48'), dugmeler = [...kok.querySelectorAll('.secim button')], kutu = kok.querySelector('#m48-durum');
  const yuz = kok.querySelector('#m48-yuz');
  const YER = ['350 320', '452 520', '292 316', '372 172'];
  const DURUM = [
    ['Kabına uydu.', 'Ne taşıyor ne itiraz ediyor. Yarın başka bir kaba geçmesi bir dakika sürer.'],
    ['Taşla tartışmıyor.', 'Etrafından dolanıp yoluna devam ediyor. Nereye gittiğini hiç unutmadı.'],
    ['Dondu.', 'Sağlam görünüyor, üstünde yürünür. Dört hâlin içinde çatlayan tek hâl de bu.'],
    ['Kapağı attı.', 'Avucunu kapatsan elinde kalmaz. Soğuyunca yine su olur, özü hiç değişmemiştir.'],
  ];
  const sec = n => {
    dugmeler.forEach((d, i) => d.setAttribute('aria-pressed', i === n));
    yuz.setAttribute('transform', `translate(${YER[n]})`);
    kok.querySelectorAll('.sahne [data-s]').forEach(g => {
      if (g.dataset.s.split(' ').includes(String(n))) g.removeAttribute('display'); else g.setAttribute('display', 'none');
    });
    const b = document.createElement('b'); b.textContent = DURUM[n][0];
    kutu.replaceChildren(b, ' ' + DURUM[n][1]);
  };
  dugmeler.forEach((d, i) => d.addEventListener('click', () => sec(i)));
  sec(0);
}
