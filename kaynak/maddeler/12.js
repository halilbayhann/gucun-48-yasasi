// 12. yasa: hediye paketi. Önden güzel, açınca para çıkar, kesince içinde biri var, komşuya sorunca el boşta kalır.
{
  const kok = document.querySelector('#m12'), dugmeler = [...kok.querySelectorAll('.secim button')], kutu = kok.querySelector('#m12-durum');
  const DURUM = [
    ['Güzel paket.', 'Kurdelesi özenli, göndereni yazmıyor. Cüzdanın hâlâ cebinde.'],
    ['Para gerçek.', 'Gözün ona takıldı. Kutunun yanındaki küçük kapağın açıldığını görmedin.'],
    ['İçeride biri var.', 'Para, rafın üstündeki yem. Yerdeki cüzdanlar senden önce gelenlerin.'],
    ['El boşta kaldı.', 'Komşun paraya değil, kutunun yanına baktı. Cüzdan yeniden sende.'],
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
