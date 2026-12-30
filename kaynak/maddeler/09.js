// 9. yasa: köprü. Sözden köprü düşer, kâğıt köprü ikna etmez, taş köprüden geçilir, övünürsen geçen döner.
{
  const kok = document.querySelector('#m9'), dugmeler = [...kok.querySelectorAll('.secim button')], kutu = kok.querySelector('#m9-durum');
  const DURUM = [
    ['Sözler suya düştü.', 'Cümlelerin güzeldi, ama hiçbiri karşı kıyıya varmadı. Adam kollarını kavuşturdu.'],
    ['Çenesini tutup baktı.', 'Çizim sözden iyidir, merak uyandırır. Yine de kimse kâğıdın üstüne basmaz.'],
    ['Şapkasını çıkarıp geçti.', 'Haklı olup olmadığını konuşan yok. Köprü duruyor, adam karşıda.'],
    ['Köprü duruyor, adam gidiyor.', 'İş tuttu, sen de bunu yüzüne vurdun. Şimdi köprüden geçmek, sana yenilmek demek.'],
  ];
  const goster = no => {
    dugmeler.forEach((d, i) => d.setAttribute('aria-pressed', i === no));
    kok.querySelectorAll('.sahne [data-d]').forEach(g => { g.style.display = g.dataset.d.split(' ').includes(String(no)) ? '' : 'none'; });
    const kalin = document.createElement('b'); kalin.textContent = DURUM[no][0];
    kutu.replaceChildren(kalin, ' ' + DURUM[no][1]);
  };
  dugmeler.forEach((d, i) => d.addEventListener('click', () => goster(i)));
  goster(0);
}
