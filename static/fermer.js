// FERMER: ko'rinishi, yurishi va ishlashi

const fermer = new THREE.Group();
const TERI = "#d9a077", KOYLAK = "#c8503c", KOMBINEZON = "#3f638f";

const tana = new Qolip()
  .qosh(ustun(.24, .27, .55, 14), KOMBINEZON, { y: 1.02, sz: .75 }).qosh(ustun(.23, .25, .3, 14), KOYLAK, { y: 1.35, sz: .72 }).qosh(shar(.235, 14), KOYLAK, { y: 1.48, sy: .45, sz: .72 })
  .qosh(quti(.3, .3, .04), KOMBINEZON, { y: 1.33, z: .175 }).qosh(quti(.06, .34, .04), KOMBINEZON, { x: .13, y: 1.45, z: .165, rx: -.15 }).qosh(quti(.06, .34, .04), KOMBINEZON, { x: -.13, y: 1.45, z: .165, rx: -.15 })
  .qosh(ustun(.075, .085, .16), TERI, { y: 1.62 }).mesh();

const bosh = new Qolip()
  .qosh(shar(.2, 18), TERI, { y: .14, sy: 1.12 }).qosh(shar(.205, 16), "#4a2f1c", { y: .17, z: -.03, sy: 1.02 })
  .qosh(shar(.038, 8), TERI, { y: .12, z: .205 }).qosh(shar(.045, 8), TERI, { x: .2, y: .13 }).qosh(shar(.045, 8), TERI, { x: -.2, y: .13 })
  .qosh(shar(.024, 8), "#22160e", { x: .07, y: .18, z: .182 }).qosh(shar(.024, 8), "#22160e", { x: -.07, y: .18, z: .182 })
  .qosh(quti(.09, .018, .02), "#4a2f1c", { x: .07, y: .235, z: .19 }).qosh(quti(.09, .018, .02), "#4a2f1c", { x: -.07, y: .235, z: .19 }).qosh(quti(.1, .016, .02), "#9c4a3a", { y: .04, z: .185 })
  .qosh(ustun(.4, .42, .035, 24), "#e0bd6a", { y: .29 }).qosh(ustun(.17, .215, .2, 18), "#e6c678", { y: .39 }).qosh(ustun(.214, .22, .05, 18), "#a63d2e", { y: .325 }).mesh();
bosh.position.y = 1.66;

const qol = s => {
  const q = new Qolip().qosh(ustun(.07, .06, .3), KOYLAK, { y: -.14 }).qosh(shar(.075, 8), KOYLAK, {}).qosh(ustun(.052, .045, .3), TERI, { y: -.42 }).qosh(shar(.06, 8), TERI, { y: -.59 }).mesh();
  const g = new THREE.Group(); g.add(q); g.position.set(s * .3, 1.47, 0); g.rotation.z = s * .1; return g;
};
const oyoq = s => {
  const m = new Qolip().qosh(ustun(.115, .09, .78), KOMBINEZON, { y: -.38 }).qosh(quti(.17, .15, .32), "#5a3a22", { y: -.77, z: .05 }).mesh();
  m.position.set(s * .13, .84, 0); return m;
};
const chapQol = qol(1), ongQol = qol(-1), chapOyoq = oyoq(1), ongOyoq = oyoq(-1);

// Asboblar: qo'lda faqat kerakligi ko'rinadi
const asboblar = {
  ek: new Qolip().qosh(ustun(.022, .022, 1.5, 6), "#a87b48", { y: -.6, z: .2, rx: 1.2 }).qosh(quti(.24, .03, .2), "#8a9096", { y: -.92, z: .92, rx: .5 }).mesh(),
  sugor: new Qolip().qosh(ustun(.17, .19, .3, 14), "#3d86a8", { y: -.72, z: .12 }).qosh(ustun(.025, .035, .42, 6), "#3d86a8", { y: -.68, z: .42, rx: 1 }).qosh(ustun(.075, .03, .07, 10), "#2f6c89", { y: -.57, z: .61, rx: 1 }).qosh(new THREE.TorusGeometry(.12, .018, 6, 14), "#2f6c89", { y: -.58, z: .06, ry: Math.PI / 2 }).mesh(),
  yig: new Qolip().qosh(ustun(.26, .19, .24, 14), "#b98848", { y: -.7, z: .22 }).qosh(ustun(.23, .2, .02, 14), "#6d4a24", { y: -.575, z: .22 }).qosh(new THREE.TorusGeometry(.23, .02, 6, 16, Math.PI), "#94682f", { y: -.6, z: .22 }).mesh()
};
Object.values(asboblar).forEach(a => { a.visible = false; ongQol.add(a); });

fermer.add(tana, bosh, chapQol, ongQol, chapOyoq, ongOyoq);
fermer.position.set(0, 0, 1.45); sahna.add(fermer);

let TEZLIK = 5, ISH_VAQTI = 1.5;
let yol = [], ish = null;     // yo'l = borish kerak bo'lgan nuqtalar, ish = hozirgi ish

// Ekinni bosmaslik uchun kataklar orasidan yuradi
function yolTop(k) {
  const p = fermer.position, oxir = { x: k.x, z: k.z + 1.45 };
  if (Math.abs(p.z - oxir.z) < .1) return [oxir];
  const yonX = k.x + (p.x > k.x ? 1.45 : -1.45);
  return [{ x: yonX, z: p.z }, { x: yonX, z: oxir.z }, oxir];
}
// Fermerga ish beramiz. Ish tugaganda "tugadi" funksiyasi chaqiriladi.
function fermerBuyruq(katak, turi, tugadi) { yol = yolTop(katak); ish = { katak, turi, tugadi, vaqt: 0, sepildi: 0 }; }

function buril(burchak, dt) {
  const f = Math.atan2(Math.sin(burchak - fermer.rotation.y), Math.cos(burchak - fermer.rotation.y));
  fermer.rotation.y += f * Math.min(1, dt * 12);
}

function fermerYur(dt, vaqt) {
  const p = fermer.position;
  let qolO = 0, qolCh = 0, egil = 0, oy = 0;
  if (yol.length) {                                   // 1) yurish
    const n = yol[0], dx = n.x - p.x, dz = n.z - p.z, d = Math.hypot(dx, dz), q = TEZLIK * dt;
    if (d <= q) { p.x = n.x; p.z = n.z; yol.shift(); }
    else { p.x += dx / d * q; p.z += dz / d * q; buril(Math.atan2(dx, dz), dt); }
    oy = Math.sin(vaqt * 11) * .7; qolO = oy * .8; qolCh = -oy * .8; egil = .07;
    p.y = Math.abs(Math.cos(vaqt * 11)) * .05;
  } else if (ish) {                                    // 2) ishlash
    p.y = 0; buril(Math.PI, dt); ish.vaqt += dt;
    const k = ish.katak, t = ish.vaqt;
    for (const nom in asboblar) asboblar[nom].visible = nom === ish.turi;
    if (ish.turi === "ek") {
      const u = Math.sin(t * 8.4); qolO = qolCh = -.9 - u * .65; egil = .22 - u * .14;
    } else if (ish.turi === "sugor") { qolO = -1.05 + Math.sin(t * 5) * .08; egil = .12; }
    else { qolO = -.7; qolCh = -1 + Math.sin(t * 10) * .5; egil = .5; }
    ish.sepildi += dt;
    if (ish.turi === "sugor" ? ish.sepildi > .04 : ish.sepildi > .36) {
      ish.sepildi = 0;
      if (ish.turi === "sugor") sach(k.x + Math.sin(t * 5) * .5, .95, k.z + .35 - t * .5, "#8fd0f0", 3, .35, -.2);
      else if (ish.turi === "ek") sach(k.x, .2, k.z + .4, "#6b4a2e", 9, .8);
      else sach(k.x, .5, k.z + .3, "#8fc04a", 8, .8);
      tovush(ish.turi);
    }
    if (t > ISH_VAQTI) { const tugadi = ish.tugadi; ish = null; for (const nom in asboblar) asboblar[nom].visible = false; tugadi(); }
  } else {                                             // 3) dam olish: nafas oladi
    p.y = 0; qolO = Math.sin(vaqt * 1.8) * .05; qolCh = -qolO; bosh.rotation.y = Math.sin(vaqt * .6) * .35;
  }
  const s = Math.min(1, dt * 14);
  ongQol.rotation.x += (qolO - ongQol.rotation.x) * s; chapQol.rotation.x += (qolCh - chapQol.rotation.x) * s;
  chapOyoq.rotation.x += (oy - chapOyoq.rotation.x) * s; ongOyoq.rotation.x += (-oy - ongOyoq.rotation.x) * s;
  tana.rotation.x += (egil - tana.rotation.x) * s;
  // tana egilganda bosh va qo'llar ham oldinga suriladi
  const e = tana.rotation.x;
  bosh.position.set(0, 1.66 * Math.cos(e), 1.66 * Math.sin(e) * .9); bosh.rotation.x = e * .6;
  for (const q of [chapQol, ongQol]) { q.position.y = 1.47 * Math.cos(e); q.position.z = 1.47 * Math.sin(e) * .9; }
}
