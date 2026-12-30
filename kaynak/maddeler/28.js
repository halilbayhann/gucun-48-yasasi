// 28. yasa: bekleme çubuğu. Bekledikçe uçurum genişler, güneş alçalır. Dört duruş data-s ile değişir.
{
  const al = s => document.querySelector('#m28 ' + s), cubuk = al('#m28-bekle'), kutu = al('#m28-durum');
  const DURUM = [
    [16, 'Bakmadan atladı.', 'Uçurumu gözüyle ölçmedi, gerilip hız da almadı. Karşı kıyı göründüğünden uzakmış.'],
    [50, 'Baktı, gerildi, atladı.', 'Hâlâ korkuyor. Ama bütün soruları kenarda sordu, havada soru sormuyor.'],
    [76, 'Yarım adımla atladı.', 'Son anda ayağı fren yaptı. Aralık biraz açılmıştı, bacakları da ikna olmamıştı.'],
    [101, 'Hâlâ kenarda.', 'O düşünürken toprak ufalandı, güneş alçaldı. Önce atlayanlar yola koyuldu bile.'],
  ];
  const sahneler = document.querySelectorAll('#m28 .sahne [data-s]');
  const ciz = () => {
    const p = +cubuk.value, n = DURUM.findIndex(x => p < x[0]), d = DURUM[n];
    al('#m28-karsi').setAttribute('transform', `translate(${Math.max(0, p - 44) * 1.5} 0)`);
    al('#m28-gunes').setAttribute('transform', `translate(${p * .5} ${p * 2.2})`);
    if (kutu.dataset.d === d[1]) return;
    kutu.dataset.d = d[1];
    sahneler.forEach(g => { if (g.dataset.s.split(' ').includes(String(n))) g.removeAttribute('display'); else g.setAttribute('display', 'none'); });
    const b = document.createElement('b'); b.textContent = d[1];
    kutu.replaceChildren(b, ' ' + d[2]);
    cubuk.setAttribute('aria-valuetext', d[1]);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
