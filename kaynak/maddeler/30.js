{
  const al = s => document.querySelector('#m30 ' + s), cubuk = al('#m30-seviye'), kutu = al('#m30-durum');
  const DURUM = [
    [18, 'Yalnız kuğu görünüyor.', 'Hayran kalırlar. Bir yandan da “onda doğuştan var” derler ve işini kolay sanırlar.'],
    [50, 'Ayaklar seçiliyor.', 'Sonuç önde, emeğin bir ucu suyun altında belli. Müşteriyle ve yöneticinle çoğu gün bu kadarı yeter.'],
    [84, 'Atölye açıldı.', 'Çırağın, öğrencin ya da çocuğun en çok burada öğrenir. Zinciri, saati, defterleri görür.'],
    [101, 'Su tamamen boşaldı.', 'Her cümlen ne kadar yorulduğunu anlatıyor. Artık kimse kuğuya bakmıyor.']
  ];
  const sahneler = document.querySelectorAll('#m30 .sahne [data-s]');
  const ciz = () => {
    const p = +cubuk.value, n = DURUM.findIndex(x => p < x[0]), d = DURUM[n];
    al('#m30-su').setAttribute('transform', `translate(0 ${Math.round(p * 3.7)})`);
    if (kutu.dataset.d === d[1]) return;
    kutu.dataset.d = d[1];
    sahneler.forEach(g => { if (g.dataset.s.split(' ').includes(String(n))) g.removeAttribute('display'); else g.setAttribute('display', 'none'); });
    const b = document.createElement('b'); b.textContent = d[1];
    kutu.replaceChildren(b, ' ' + d[2]);
    cubuk.setAttribute('aria-valuetext', d[1]);
  };
  cubuk.addEventListener('input', ciz); ciz();
}
