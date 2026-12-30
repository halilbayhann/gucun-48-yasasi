// 31. yasa: üç kapı, tek oda. Sahnedeki her parça data-s ile hangi düğmede görüneceğini söyler.
{
  const kok = document.querySelector('#m31'), dugmeler = [...kok.querySelectorAll('.secim button')], kutu = kok.querySelector('#m31-durum');
  const DURUM = [
    ['İçeride bir masa.', 'Üstünde tek bir kâğıt, yanında kırmızı bir kalem. Kapıyı sen seçtin, kâğıdı başkası yazdı. Öteki kapıları da dene.'],
    ['Bir masa, bir lamba.', 'Kapı sarı, tabelada güneş var. Sandalye hazır, kâğıt imzanı bekliyor. Öteki kapılara da bak.'],
    ['Masa burada da var.', 'Üç ayrı renk, üç ayrı tabela. İmza atılacak yer hep aynı. Şimdi bir de geri çekilmeyi dene.'],
    ['Üç kapı, tek oda.', 'Yukarıdan bakınca görülüyor. Duvar az ileride bitiyor. Bahçeye çıkan yolu ise kimse söylememişti.'],
  ];
  const sec = n => {
    dugmeler.forEach((d, i) => d.setAttribute('aria-pressed', i === n));
    kok.querySelectorAll('.sahne [data-s]').forEach(g => {
      if (g.dataset.s.split(' ').includes(String(n))) g.removeAttribute('display'); else g.setAttribute('display', 'none');
    });
    const b = document.createElement('b'); b.textContent = DURUM[n][0];
    kutu.replaceChildren(b, ' ' + DURUM[n][1]);
  };
  dugmeler.forEach((d, i) => d.addEventListener('click', () => sec(i)));
  sec(0);
}
