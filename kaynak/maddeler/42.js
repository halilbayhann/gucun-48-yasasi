{
  const al = s => document.querySelector('#m42 ' + s);
  const dugmeler = [...document.querySelectorAll('#m42-secim button')];
  const HAL = [
    ['Yedi kişi, tek grup.', 'İpler kimin kiminle gerçekten konuştuğunu gösteriyor. Birini çıkar ve kalanlara bak.'],
    ['Oda sessizleşti, grup yerinde.', 'En çok bağıranın tek bir ipi vardı. Öteki beş bağ olduğu gibi duruyor.'],
    ['Üç fotoğraf düştü.', 'Bu üçü birbirini tanımıyordu, aralarındaki her söz ortadaki kişiden geçiyordu.'],
    ['Grup ikiye ayrıldı.', 'Az konuşan biriydi, yalnız iki ipi vardı. İki tarafı birbirine o bağlıyordu.']
  ];
  const sec = i => {
    dugmeler.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    HAL.forEach((h, k) => al('#m42-e' + (k + 1)).setAttribute('display', k === i ? 'inline' : 'none'));
    const b = document.createElement('b');
    b.textContent = HAL[i][0];
    al('#m42-durum').replaceChildren(b, ' ' + HAL[i][1]);
  };
  dugmeler.forEach((b, i) => b.addEventListener('click', () => sec(i)));
  sec(0);
}
