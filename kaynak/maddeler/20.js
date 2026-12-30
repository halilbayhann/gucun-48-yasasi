// 20. yasa: ip cambazı. İki kale arasındaki kişinin seçimi ipi, komutanları ve kendisini değiştirir.
{
  const al = s => document.querySelector('#m20 ' + s), kutu = al('#m20-durum');
  const dugme = [...al('.secim').children];
  const PARCA = ['ip', 'ipsol', 'ipsag', 'kopru', 'cambaz', 'kusen', 'dusen', 'asker', 'baris', 'bariseller', 'solver', 'solemir', 'solkizgin', 'solel', 'sagver', 'sagkizgin', 'sagel'];
  // ac: görünen parçalar, sol/sag: komutanların yeri (yoksa görünmezler), isik: kalelerin ışığı
  const DURUM = [
    { ac: 'ip cambaz solver sagver', sol: [104, 396], sag: [616, 396], isik: 1, b: 'İki taraf da cömert.', m: 'Soldaki altın uzatıyor, sağdaki şehrin anahtarını. İkisi de seni dinliyor. Ama dengeni her gün yeniden kurman gerek.' },
    { ac: 'ipsol asker solemir sagkizgin', sol: [124, 396], sag: [616, 396], isik: 1, b: 'Hediyeler bitti.', m: 'Artık onun askerisin, altın kesesi ortadan kalktı. Sağdaki ipi kesti. Doğru karar olabilir, ama geri dönüşü yok.' },
    { ac: 'ipsol ipsag dusen solkizgin sagkizgin', sol: [104, 396], sag: [616, 396], isik: 1, b: 'İp koptu.', m: 'İki taraf konuştu ve aynı sözü ikisine de verdiğin ortaya çıktı. Şimdi tek ortak noktaları sana kızgın olmaları.' },
    { ac: 'ip kusen', isik: .3, b: 'Işıklar söndü.', m: 'Kimseye bağlı değilsin, seni arayan da yok. Bağlanmamak için ortadan kaybolman gerekmiyordu.' },
    { ac: 'kopru baris bariseller solel sagel', sol: [278, 350], sag: [442, 350], isik: 1, b: 'İp köprüye döndü.', m: 'En zor yol bu. Başarırsan ikisi de sana güvenir ve artık ipte yürümen gerekmez.' },
  ];
  const goster = n => {
    const d = DURUM[n], acik = d.ac.split(' ');
    dugme.forEach((x, i) => x.setAttribute('aria-pressed', i === n));
    PARCA.forEach(p => { al('#m20-' + p).style.opacity = acik.includes(p) ? 1 : 0; });
    al('#m20-dusen').style.transform = n === 2 ? 'none' : 'translateY(-120px)';
    ['sol', 'sag'].forEach(k => {
      const g = al('#m20-' + k);
      g.style.opacity = d[k] ? 1 : 0;
      if (d[k]) g.style.transform = `translate(${d[k][0]}px,${d[k][1]}px)`;
    });
    ['kalearka', 'kaleon', 'ay'].forEach(k => { al('#m20-' + k).style.opacity = d.isik; });
    const b = document.createElement('b'); b.textContent = d.b;
    kutu.replaceChildren(b, ' ' + d.m);
  };
  dugme.forEach((x, i) => x.addEventListener('click', () => goster(i)));
  goster(0);
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches)
    [...PARCA, 'sol', 'sag', 'kalearka', 'kaleon', 'ay'].forEach(p => { al('#m20-' + p).style.transition = 'opacity .35s, transform .6s'; });
}
