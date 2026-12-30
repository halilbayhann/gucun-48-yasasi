{
  const al = s => document.querySelector('#m29 ' + s), cubuk = al('#m29-ote'), kutu = al('#m29-durum');
  const DURUM = [
    [16, 'Yalnız ayağının dibi.', 'Fenerin bir adımı aydınlatıyor. Su derin mi, karşı kıyı var mı, bilmiyorsun.'],
    [46, 'Hedef görünüyor, yol görünmüyor.', 'Planların çoğu burada kalır. Varılacak yer ezberde, aradaki taşları soran yok.'],
    [82, 'Bütün yol görünüyor.', 'Taşlar işaretli, dönüş kayığı kıyıda hazır. Sıradaki adımı atabilirsin.'],
    [101, 'Harita hâlâ bitmedi.', 'Her taşa bir levha dikildi, hava karardı. Yola çıkan olmadı.']
  ];
  const sahneler = document.querySelectorAll('#m29 .sahne [data-s]');
  const ciz = () => {
    const p = +cubuk.value, n = DURUM.findIndex(x => p < x[0]), d = DURUM[n];
    al('#m29-sis').setAttribute('transform', `translate(0 ${Math.min(p, 46) * 5.3})`);
    if (kutu.dataset.d === d[1]) return;
    kutu.dataset.d = d[1];
    sahneler.forEach(g => { if (g.dataset.s.split(' ').includes(String(n))) g.removeAttribute('display'); else g.setAttribute('display', 'none'); });
    const b = document.createElement('b'); b.textContent = d[1];
    kutu.replaceChildren(b, ' ' + d[2]);
    cubuk.setAttribute('aria-valuetext', d[1]);
  };
  cubuk.addEventListener('input', ciz); ciz();
}
