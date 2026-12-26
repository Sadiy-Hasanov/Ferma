// QO‘SHIMCHA: kirish sovg‘asi, yangi ekinlar, qo‘ylar, tovuq tuxumi va jo‘jalar

// ---------- Telefon: urug‘lar va joylar tugma ichiga yig‘iladi ----------
const urugTugma = el("urugTugma"), menyu = el("menyu"), sinf = document.body.classList;
urugTugma.onclick = () => { sinf.toggle("urugOchiq"); sinf.remove("menyuOchiq"); };
menyu.onclick = () => { sinf.toggle("menyuOchiq"); sinf.remove("urugOchiq"); ochiq = null; oynaniChiz(); };
el("urug").addEventListener("click", () => sinf.remove("urugOchiq"));
el("joylar").addEventListener("click", () => sinf.remove("menyuOchiq"));
function tanlanganUrug() {
  const e = holat && holat.ekinlar[tanlangan];
  if (e) urugTugma.innerHTML = `<span>${e.belgi}</span>${e.nomi}`;
}
const eskiPanel6 = panelniYangila;
panelniYangila = function () { eskiPanel6(); tanlanganUrug(); };

// ---------- Har kirganda +100 tanga ----------
sora("kirish").then(b => b && xabar("🎁 Xush kelibsiz! +100 tanga"));

// ---------- Yangi ekinlarning ko‘rinishi ----------
function ildizli(barg1, barg2, meva, r, sy, y) {   // bargli tup va tagida meva
  const b = new Qolip(), m = new Qolip(), bg = bargYasa(.13, .42, .8);
  har((x, z) => {
    for (let i = 0; i < 7; i++) b.qosh(bg, i % 2 ? barg1 : barg2, { x, z, ry: i * .9, rx: tasodif(.15, .6), s: tasodif(.75, 1.1) });
    m.qosh(shar(r, 10), meva, { x: x + .08, y, z: z + .08, sy }).qosh(shar(r * .75, 8), meva, { x: x - .1, y: y - .02, z: z + .03, sy });
  });
  return [b, m];
}
function tupli(barg, meva, r, sy) {                // baland tup, atrofida mevalar
  const b = new Qolip(), m = new Qolip(), k = yumaloqBarg(.15);
  har((x, z) => {
    for (let i = 0; i < 4; i++) b.qosh(k, barg, { x: x + Math.cos(i * 2.2) * .09, y: .15 + i * .11, z: z + Math.sin(i * 2.2) * .09, ry: i, sy: .7 });
    for (let i = 0; i < 4; i++) m.qosh(shar(r, 8), meva, { x: x + Math.cos(i * 2.5) * .2, y: .18 + i * .09, z: z + Math.sin(i * 2.5) * .2, sy });
  });
  return [b, m];
}
Object.assign(SHAKLLAR, {
  kartoshka: () => ildizli("#4f8a2c", "#3f7424", "#c9a05a", .1, .8, .08),
  piyoz: () => ildizli("#5fae4a", "#7cc25a", "#d9a441", .11, 1.1, .1),
  qulupnay: () => tupli("#3f8a2c", "#e0202e", .065, 1.25),
  qalampir: () => tupli("#356b22", "#d81f12", .045, 2.8),
  karam() {
    const b = new Qolip(), m = new Qolip(), k = yumaloqBarg(.2);
    har((x, z) => {
      for (let i = 0; i < 6; i++) b.qosh(k, "#4f9a52", { x: x + Math.cos(i) * .14, y: .08, z: z + Math.sin(i) * .14, ry: i, sy: .3 });
      m.qosh(shar(.18, 12), "#b9e08a", { x, y: .18, z });
    });
    return [b, m];
  },
  tarvuz() {
    const b = new Qolip(), m = new Qolip(), k = yumaloqBarg(.16);
    for (const x of [-.55, .5]) for (const z of [-.55, .1, .65]) {
      for (let i = 0; i < 6; i++) b.qosh(k, i % 2 ? "#4c8a30" : "#3f7a2a", { x: x + Math.cos(i * 1.3) * .28, y: .06, z: z + Math.sin(i * 1.3) * .2, sy: .3 });
      m.qosh(shar(.24, 14), "#2f7d32", { x, y: .2, z, sx: 1.3 });
      for (let i = -2; i <= 2; i++) m.qosh(shar(.242, 10), "#1d5220", { x: x + i * .1, y: .2, z, sx: .12, sy: 1 - Math.abs(i) * .09, sz: 1.01 - Math.abs(i) * .09 });
    }
    return [b, m];
  }
});
sora("holat");   // ekinlar yuklangan bo‘lsa, ko‘rinishi yangilansin

// ---------- Qo‘ylar ----------
const qoylar = [0, 1, 2, 3].map(i => {
  const q = Q().qosh(shar(.34), "#f4f1ea", { y: .62, sz: 1.4 }).qosh(shar(.24), "#ffffff", { y: .76, z: -.2 }).qosh(shar(.24), "#ffffff", { y: .76, z: .15 })
    .qosh(shar(.17), "#3a2f2a", { y: .76, z: .56, sz: 1.2 }).qosh(shar(.12), "#f4f1ea", { y: .92, z: .52 });
  for (const x of [-.17, .17]) { q.qosh(quti(.17, .06, .1), "#3a2f2a", { x: x * 1.3, y: .82, z: .52 }); for (const z of [-.25, .25]) q.qosh(quti(.09, .4, .09), "#3a2f2a", { x, y: .2, z }); }
  const m = narsa(q, -12.8 + i * 1.25, 0, 7.6); m.rotation.y = .3 - i * .2; G.molxona.add(m); return m;
});

// ---------- Tuxum va jo‘jalar: har tovuq 60 s da tuxum qo‘yadi, 30 s dan keyin ochiladi ----------
const inTuxum = tovuqlar.map(() => { const m = narsa(Q().qosh(shar(.09, 10), "#fff6e6", { sy: 1.35 }), 0, -5, 0); m.visible = false; G.tovuqxona.add(m); return m; });
let holatVaqti = Date.now(), soraldi = 0, oxirgiHolat = null;
const eskiDunyo5 = dunyoYur;
dunyoYur = function (dt, vaqt) {
  eskiDunyo5(dt, vaqt);
  if (!holat) return;
  if (holat !== oxirgiHolat) { oxirgiHolat = holat; holatVaqti = Date.now(); }
  qoylar.forEach((m, i) => { m.visible = !tun() && i < (holat.ombor.qoy || 0); m.rotation.x = Math.max(0, Math.sin(vaqt * 1.2 + i * 2)) * .1; });
  const jooja = holat.ombor.jooja || 0, onalar = Math.min(holat.ombor.tovuq || 0, tovuqlar.length);
  (holat.tovuq_otgan || []).forEach((s, i) => {
    const otdi = s + (Date.now() - holatVaqti) / 1000;
    if (otdi >= 90 && jooja < 12 && Date.now() - soraldi > 3000) {
      soraldi = Date.now();
      sora("holat").then(ok => ok && (holat.ombor.jooja || 0) > jooja && xabar("🐣 Jo‘ja ochib chiqdi!"));
    }
  });
  inTuxum.forEach((m, i) => {
    const s = (holat.tovuq_otgan || [])[i], otdi = s === undefined ? 0 : s + (Date.now() - holatVaqti) / 1000;
    const bor = otdi >= 60 && jooja < 12;
    if (bor && !m.visible) { const p = tovuqlar[i].t.position; m.position.set(p.x, .12, p.z); xabar("🥚 Tovuq tuxum qo‘ydi!"); }
    m.visible = bor;
    if (bor) m.rotation.z = otdi > 82 ? Math.sin(vaqt * 25) * .25 : 0;   // ochilishidan oldin qimirlaydi
  });
  jojalar.forEach((j, i) => {
    j.visible = i < jooja && !tun();
    if (!j.visible || !onalar) return;
    const ona = tovuqlar[i % onalar].t.position, a = vaqt * .9 + i * 2.1, r = .5 + (i % 3) * .18;
    const dx = ona.x + Math.cos(a) * r - j.position.x, dz = ona.z + Math.sin(a) * r - j.position.z, d = Math.hypot(dx, dz);
    const q = Math.min(d, dt * 1.6);
    if (d > .02) { j.position.x += dx / d * q; j.position.z += dz / d * q; j.rotation.y = Math.atan2(dx, dz); }
    j.position.y = Math.abs(Math.sin(vaqt * 10 + i)) * .05;
  });
};
