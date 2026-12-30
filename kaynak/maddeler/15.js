// 15. yasa: iki ev ve aradaki ateş. Üç seçim, üç son.
{
  const al = s => document.querySelector('#m15 ' + s), dugme = [...document.querySelectorAll('#m15 .secim button')];
  const HAL = [
    ['Ateş söndü sandın.', 'Üstünde kül, altında kor var. Toprağın altından iki eve doğru yürüyor. İlk rüzgârda yeniden alevlenir.'],
    ['Komşun artık yok.', 'Evi yandı. Kıvılcım rüzgâr dinlemiyor, şimdi senin çatın tutuştu. Yardıma koşacak bir komşun da kalmadı.'],
    ['Hesap kapandı.', 'Ateş taşların içinde, üstünde ortak kazan kaynıyor. Eskisi kadar sıcak, ama artık kimseyi yakmıyor.'],
  ];
  const KATMAN = { '#m15-yarim': [1, 0, 0], '#m15-kizil': [0, 1, 0], '#m15-yanik': [0, 1, 0], '#m15-cati': [0, 1, 0], '#m15-kivilcim': [0, 1, 0], '#m15-is': [0, 1, 0], '#m15-saglam': [1, 0, 1], '#m15-ocak': [0, 0, 1], '#m15-sicaklik': [0, 0, 1] };
  const sec = n => {
    dugme.forEach((d, i) => d.setAttribute('aria-pressed', i === n));
    for (const k in KATMAN) al(k).style.opacity = KATMAN[k][n];
    const b = document.createElement('b'); b.textContent = HAL[n][0];
    al('#m15-durum').replaceChildren(b, ' ' + HAL[n][1]);
  };
  dugme.forEach((d, i) => d.addEventListener('click', () => sec(i)));
  sec(0);
}
