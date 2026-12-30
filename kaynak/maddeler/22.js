// 22. yasa: fırtına çubuğu. Saz rüzgârla eğilir, meşe direnir ve devrilir. Sabah olunca saz doğrulur.
{
  const al = s => document.querySelector('#m22-' + s), cubuk = al('saat'), NS = 'http://www.w3.org/2000/svg';
  // sazlar: kök x, boy, yaprak açısı
  const SAZ = [[548, 214, -13], [584, 292, 10], [612, 250, -8], [640, 330, 7], [668, 276, 14], [700, 236, 9]];
  const DURUM = [
    [15, 'Hava sakin.', 'Meşe koca gölgesiyle övünüyor. Sazın başına bir serçe konsa boynu bükülüyor.'],
    [38, 'Rüzgâr çıktı.', 'Saz hemen eğildi, meşe yerinden oynamadı. Şu an bakan herkes meşeyi haklı bulur.'],
    [64, 'Fırtına.', 'Meşe bir dalını verdi, yaprakları savruluyor. Saz iyice eğildi, eksilen bir yeri yok.'],
    [88, 'Gecenin en sert saati.', 'Meşe kökünden söküldü. Saz suya değecek kadar yattı ama kökü hâlâ çamurun içinde.'],
    [101, 'Ertesi sabah.', 'Rüzgâr kesildi, saz doğruldu. Meşe olduğu yerde yatıyor.'],
  ];
  const kapak = document.querySelector('#m22 .kapak');
  const yeni = (ad, ust, oz) => { const e = document.createElementNS(NS, ad); for (const k in oz) e.setAttribute(k, oz[k]); ust.appendChild(e); return e; };
  const saz = SAZ.map(() => ({
    y1: yeni('path', al('saz'), { fill: '#d9b32c' }), y2: yeni('path', al('saz'), { fill: '#fff0a0' }),
    sap: yeni('path', al('saz'), { fill: 'none', stroke: 'var(--parlak)', 'stroke-width': 9, 'stroke-linecap': 'round' }),
    uc: yeni('path', al('saz'), { stroke: 'var(--parlak)', 'stroke-width': 5, 'stroke-linecap': 'round' }),
    bas: yeni('path', al('saz'), { stroke: '#7a3a1c', 'stroke-width': 23, 'stroke-linecap': 'round' }),
    isik: yeni('path', al('saz'), { stroke: '#b5622f', 'stroke-width': 7, 'stroke-linecap': 'round' }),
  }));
  for (let i = 0; i < 30; i++) { const x = (i * 197) % 1300 - 300, y = (i * 131) % 520 - 20; yeni('path', al('yagmur'), { d: `M${x} ${y}L${x - 30} ${y + 40}` }); }
  const yon = (a, u) => [-Math.sin(a * Math.PI / 180) * u, -Math.cos(a * Math.PI / 180) * u];
  const n = v => v.toFixed(1);
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))), ara = (a, b, t) => a + (b - a) * t;
    const guc = Math.min(sinir(6, 72), 1 - sinir(86, 95)), devril = sinir(64, 74) ** 2, sabah = sinir(86, 95);
    let konak = null;
    SAZ.forEach(([x, boy, yan], i) => {
      const e = saz[i], y = 604 + (i % 2) * 10, a = guc * 80 + Math.sin(p * .7 + i) * 4 * guc + (i % 2 ? 2 : -3);
      const nokta = (t, u) => { const [dx, dy] = yon(a * t, boy * u); return [x + dx, y + dy]; };
      const [ax, ay] = nokta(.12, .42), [bx, by] = nokta(.6, .8), [cx, cy] = nokta(1, 1);
      e.sap.setAttribute('d', `M${x} ${y}C${n(ax)} ${n(ay)} ${n(bx)} ${n(by)} ${n(cx)} ${n(cy)}`);
      const u = Math.hypot(cx - bx, cy - by), dx = (cx - bx) / u, dy = (cy - by) / u;
      e.bas.setAttribute('d', `M${n(cx)} ${n(cy)}l${n(dx * 48)} ${n(dy * 48)}`);
      e.isik.setAttribute('d', `M${n(cx + dy * 6)} ${n(cy - dx * 6)}l${n(dx * 46)} ${n(dy * 46)}`);
      e.uc.setAttribute('d', `M${n(cx + dx * 50)} ${n(cy + dy * 50)}l${n(dx * 26)} ${n(dy * 26)}`);
      if (i === 3) konak = [cx + dx * 62, cy + dy * 62];
      [[e.y1, yan * 2.1, .78], [e.y2, -yan * 1.7, .62]].forEach(([yol, ac, k]) => {
        const q = a * .92 - ac, [mx, my] = yon(q * .35, boy * k * .6), [tx, ty] = yon(q, boy * k);
        yol.setAttribute('d', `M${x - 7} ${y}Q${n(x - 9 + mx)} ${n(y + my)} ${n(x + tx)} ${n(y + ty)}Q${n(x + 9 + mx)} ${n(y + my + 4)} ${x + 7} ${y}Z`);
      });
    });
    al('serce').setAttribute('transform', `translate(${n(konak[0])} ${n(konak[1] - 8)})`);
    al('serce').style.opacity = guc < .06 ? 1 : 0;
    al('mese').setAttribute('transform', `translate(${ara(392, 408, devril)} ${ara(474, 456, devril)}) rotate(${n(guc * -4 * (1 - devril) - 82 * devril)})`);
    al('tac').setAttribute('transform', `translate(0 -270) scale(${n(ara(1, .84, sinir(26, 60)) * ara(1, .9, devril) * 100) / 100}) translate(${-8 * guc} 270)`);
    const kop = sinir(40, 52);
    const ucus = sinir(64, 80);
    al('dal').setAttribute('transform', `translate(${ara(362, 214, kop) - 1100 * ucus} ${ara(330, 556, kop * kop) - 60 * ucus}) rotate(${ara(guc * -4, -24, kop) - 200 * ucus})`);
    al('cukur').style.opacity = devril;
    const k = guc * .8, renk = [[31, 12], [63, 22], [208, 70]].map(([a, b]) => Math.round(ara(a, b, k)));
    kapak.style.setProperty('--ana', `rgb(${renk})`);
    al('gunes').setAttribute('transform', p < 60 ? `translate(${ara(640, 676, sinir(0, 40))} ${ara(150, 300, sinir(0, 40))})` : `translate(96 ${ara(420, 236, sabah)})`);
    al('gunes').style.opacity = p < 60 ? 1 - sinir(18, 40) : sabah;
    al('bulut').setAttribute('transform', `translate(${-2.4 * p} ${ara(0, 10, guc)})`);
    al('bulut').style.opacity = ara(1, .5, sabah);
    al('esinti').setAttribute('transform', `translate(${60 - p * 1.6} 0)`);
    al('esinti').style.opacity = sinir(14, 30) * (1 - sinir(86, 92));
    al('yagmur').setAttribute('transform', `translate(${-(p * 7) % 60} ${(p * 9) % 80})`);
    al('yagmur').style.opacity = sinir(40, 56) * (1 - sinir(84, 90));
    [...al('yaprak').children].forEach((e, i) => {
      const x = 700 - ((i * 113 + p * 11) % 900), y = 150 + (i * 67) % 300 + Math.sin(p * .3 + i * 2) * 24;
      e.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${(i * 57 + p * 8) % 360})`);
      e.style.opacity = sinir(24 + i * 2, 36 + i * 2) * (1 - sinir(82, 90));
    });
    const d = DURUM.find(q => p < q[0]), kutu = al('durum');
    if (kutu.dataset.d !== d[1]) {
      kutu.dataset.d = d[1];
      const kalin = document.createElement('b'); kalin.textContent = d[1];
      kutu.replaceChildren(kalin, ' ' + d[2]);
    }
    cubuk.setAttribute('aria-valuetext', d[1]);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
