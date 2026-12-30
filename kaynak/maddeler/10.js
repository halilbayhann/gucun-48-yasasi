// 10. yasa: yağmur. Hiç uğramazsan o ıslanır, bir süre kalırsan şemsiye ikinize yeter, hiç ayrılmazsan yağmur evine kadar gelir.
{
  const kok = document.querySelector('#m10'), cubuk = kok.querySelector('#m10-sure'), kutu = kok.querySelector('#m10-durum');
  const DURUM = [
    [14, 'Sen kuru kaldın.', 'Üstüne damla değmedi. O hâlâ orada, aynı yağmurun altında, bu kez tek başına.'],
    [52, 'Şemsiye ikinize de yetti.', 'Bir çay içimi kaldın. Yağmur dinmedi, ama o bugün ilk kez güldü ve sen de kuru dönüyorsun.'],
    [82, 'Şemsiye ters döndü.', 'Her akşam buradasın. Montunun rengi akıyor, ikiniz de ıslanıyorsunuz ve bulut büyüyor.'],
    [100, 'Yağmur evine kadar geldi.', 'Ona da yararın kalmadı. Işık söndü, kapıda bekleyen çocuğun balonu bile indi.'],
  ];
  const goster = () => {
    const v = +cubuk.value, no = DURUM.findIndex(d => v <= d[0]);
    kok.querySelectorAll('.sahne [data-d]').forEach(g => { g.style.display = g.dataset.d.split(' ').includes(String(no)) ? '' : 'none'; });
    kok.querySelectorAll('.sahne [data-bulut]').forEach(g => g.setAttribute('transform', `translate(${Math.round((v - [7, 33, 67, 91][no]) * .9)} 0)`));
    const kalin = document.createElement('b'); kalin.textContent = DURUM[no][1];
    kutu.replaceChildren(kalin, ' ' + DURUM[no][2]);
  };
  cubuk.addEventListener('input', goster);
  goster();
}
