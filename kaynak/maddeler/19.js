// 19. yasa: lambanın önünde beş kişi, duvarda beş ayrı gölge.
{
  const al = s => document.querySelector('#m19 ' + s), dugme = [...document.querySelectorAll('#m19 .secim button')];
  const HAL = [
    ['Unutmaz.', 'Kırıldığını söylemedi, sen de fark etmedin. Üç yıl sonra dosyan onun masasına gelince hatırlarsın.'],
    ['Gürültüsü boyundan büyük.', 'Yarım saat sonra sana çay ısmarlar. Ciddiye alıp büyüttüğün kavgayı o çoktan unutmuştur.'],
    ['Dikenleri var.', 'Yumuşak konuşmasına bakıp her şakayı kaldırır sandın. Kırılınca içine kapandı, bir daha da yanına yaklaştırmadı.'],
    ['Kılığına bakıp yanıldın.', 'Paltosu yamalı diye sözünü kestin. Kararı verecek olan oydu.'],
    ['Överken seni tartıyor.', 'İlk gün gelen bu kadar övgünün ardında bir istek olabilir. Teşekkür et, imzayı iki hafta sonraya bırak.'],
  ];
  const sec = n => {
    dugme.forEach((d, i) => d.setAttribute('aria-pressed', i === n));
    HAL.forEach((_, i) => { al('#m19-k' + (i + 1)).style.opacity = al('#m19-g' + (i + 1)).style.opacity = i === n ? 1 : 0; });
    const b = document.createElement('b'); b.textContent = HAL[n][0];
    al('#m19-durum').replaceChildren(b, ' ' + HAL[n][1]);
  };
  dugme.forEach((d, i) => d.addEventListener('click', () => sec(i)));
  sec(0);
}
