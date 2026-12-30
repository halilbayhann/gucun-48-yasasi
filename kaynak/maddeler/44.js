// 44. yasa: aynadaki görüntü seçilir, karşıdaki adamın tepkisi ona göre değişir.
{
  const kok = document.querySelector('#m44'), dugmeler = [...kok.querySelectorAll('.secim button')], kutu = kok.querySelector('#m44-durum');
  const DURUM = [
    ['Duraksadı.', 'Parmağını salladığı kişi kendisi. Nasıl göründüğünü ilk kez karşıdan görüyor.'],
    ['Yumuşadı.', 'Öfkesinin altındaki kırgınlığı fark ettiğini anladı. Kolunu indirdi, artık konuşabilirsiniz.'],
    ['Büyülendi.', 'Tacına bakarken cebine uzanan eli görmüyor. Bu, dolandırıcının aynasıdır.'],
    ['Çıldırdı.', 'Aynaya yumruk attı. Gülmesi kolaydı ama kırıklar aynayı tutanın üstüne dökülüyor.'],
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
