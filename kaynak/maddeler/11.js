// 11. yasa: çark. Yerindeyken kimse fark etmez, çekilince makine durur, fazla bekletirse yerine yenisi takılır.
{
  const kok = document.querySelector('#m11'), cubuk = kok.querySelector('#m11-cek'), kutu = kok.querySelector('#m11-durum');
  const DURUM = [
    [18, 'Çark yerinde.', 'Ekmekler sırayla geliyor, fırıncının keyfi yerinde. Kimsenin aklına küçük çark gelmiyor.'],
    [48, 'Makine teklemeye başladı.', 'Çark biraz yukarıda. Somunlar birbirine girdi, fırıncı başını kaldırıp ilk kez ona baktı.'],
    [82, 'Makine durdu.', 'Fırıncı ne istenirse vermeye hazır. Yasanın sözünü ettiği güç bu an başlıyor.'],
    [100, 'Yerine yenisi takıldı.', 'Çok bekledi. Ekmekler yine geliyor, sarı çark ise elde kaldı.'],
  ];
  // Büyük çarkta 22, küçük çarkta 12 diş var: küçük çark ters yönde ve 22/12 kat hızlı döner.
  const goster = () => {
    const v = +cubuk.value, no = DURUM.findIndex(d => v <= d[0]);
    const kalkis = v <= 18 ? 0 : Math.min(152, (v - 18) * 2.6);
    const donus = v <= 48 ? v * 1.1 : v <= 82 ? 53 : 53 + (v - 82) * 1.6;
    kok.querySelectorAll('.sahne [data-d]').forEach(g => { g.style.display = g.dataset.d.split(' ').includes(String(no)) ? '' : 'none'; });
    kok.querySelectorAll('.sahne [data-cark]').forEach(g => g.setAttribute('transform', `rotate(${(g.dataset.cark === 'h' ? 15 - donus * 22 / 12 : donus).toFixed(1)})`));
    kok.querySelector('.sahne [data-cek]').setAttribute('transform', `translate(0 ${-Math.round(kalkis)})`);
    const kalin = document.createElement('b'); kalin.textContent = DURUM[no][1];
    kutu.replaceChildren(kalin, ' ' + DURUM[no][2]);
  };
  cubuk.addEventListener('input', goster);
  goster();
}
