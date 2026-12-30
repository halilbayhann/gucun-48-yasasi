// 5. yasa: vazo. Yalan çatlatır, bant çiçekleri soldurur, inkâr kırar, açıkça söylenip onarılan çatlak altınla dolar.
{
  const kok = document.querySelector('#m5'), al = s => kok.querySelector('#m5-' + s), dugmeler = [...kok.querySelectorAll('.secim button')];
  const DURUM = [
    ['Çiçekler dik duruyor.', 'Kimse sana bir şey demiyor, çünkü denecek bir şey yok. Senden söz edince yüzleri gülüyor.'],
    ['İnce bir çatlak.', 'Sana küçük göründü. Su sızmaya başladı ve kadın bunu fark etti.'],
    ['Bant tutmadı.', 'Çatlak bandın altında büyüyor, çiçekler soluyor. İki bakan artık seninle konuşmuyor, birbiriyle konuşuyor.'],
    ['Vazo elinde kaldı.', 'Herkes çatlağı görmüştü. “Öyle bir şey yok” deyince ikisi de sırtını döndü.'],
    ['Çatlaklar altınla doldu.', 'İz duruyor, artık herkes nerede olduğunu biliyor. Kadın geri döndü. Adam biraz daha bekleyecek.'],
  ];
  // her durumda görünecek parçalar
  const PARCA = [['dik', 'vazo', 'sy', 'ay', 'b1', 'b2', 'yildiz'], ['dik', 'vazo', 'sy', 'ay', 'su1', 'b1', 'soruis'], ['solgun', 'vazo', 'bant', 'sy', 'ay', 'su2', 'b1', 'b2', 'fis'], ['kirik', 'su2', 'ss', 'as'], ['dik', 'vazo', 'sy', 'as', 'b1', 'altin']];
  const HEPSI = [...new Set(PARCA.flat())];
  const AGIZ = [['M-6 -16C2 -6 18 -6 24 -16', 'M-22 -8C-14 2 2 2 8 -8'], ['M8 -14C4 -14 4 -4 9 -4S14 -14 8 -14', 'M-18 -4H4'], ['M-2 -8C4 -16 16 -16 22 -8', 'M-22 0C-14 -8 0 -8 6 0'], ['', ''], ['M-4 -14C2 -8 16 -8 22 -14', '']];
  const goster = no => {
    dugmeler.forEach((d, i) => d.setAttribute('aria-pressed', i === no));
    HEPSI.forEach(s => { al(s).style.display = PARCA[no].includes(s) ? '' : 'none'; });
    al('sa').setAttribute('d', AGIZ[no][0]); al('aa').setAttribute('d', AGIZ[no][1]);
    al('sg').setAttribute('transform', no === 2 ? 'translate(5 -2)' : ''); al('ag').setAttribute('transform', no === 2 ? 'translate(-5 -2)' : '');
    al('vazo').setAttribute('transform', no === 2 ? 'rotate(-3 306 430)' : '');
    al('c1').style.display = no ? '' : 'none'; al('c2').style.display = no === 2 || no === 4 ? '' : 'none';
    ['c1', 'c2'].forEach(s => { al(s).setAttribute('stroke', no === 4 ? '#ffc23d' : '#1d0b38'); al(s).setAttribute('stroke-width', no === 4 ? 9 : 6); });
    al('ucuncu').style.display = no === 4 ? 'none' : ''; al('tomurcuk').style.display = no === 4 ? '' : 'none';
    al('sk').style.display = no === 3 ? 'none' : ''; al('ak').style.display = no > 2 ? 'none' : '';
    const b = document.createElement('b'); b.textContent = DURUM[no][0];
    al('durum').replaceChildren(b, ' ' + DURUM[no][1]);
  };
  dugmeler.forEach((d, i) => d.addEventListener('click', () => goster(i)));
  goster(0);
}
