// 13. yasa: tekerleği kırık elma arabası ve kapı. Acındırınca kapalı, hatırlatınca zincirli aralık, kazandırınca açık.
{
  const kok = document.querySelector('#m13'), dugmeler = [...kok.querySelectorAll('.secim button')], kutu = kok.querySelector('#m13-durum');
  const DURUM = [
    ['Kapı kapalı kaldı.', '“Perişan oldum, ne olur yardım edin.” Delikten bakan adam derdini gördü. Açarsa başına ne iş alacağını bilmiyor.'],
    ['Zincir takılı duruyor.', '“Geçen kış odununu ben taşımıştım.” Haklısın. O da şimdi kendi yaptıklarını saymaya hazırlanıyor.'],
    ['Kapı açıldı.', '“Tekerleği bir günlüğüne ver, bu sepet senin olsun.” Ne istediğin de belli, ona ne kalacağı da.'],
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
