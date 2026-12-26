// ANIMATSIYA: fermer joyga borib, ishni ko‘rsatib bajaradi

const narsa = (q, x, y, z) => { const m = q.mesh(); m.position.set(x, y, z); sahna.add(m); return m; };
const Q = () => new Qolip();
let poza = "", xona = false;

// ---------- Jihozlar ----------
for (const z of [2.4, 3.8]) narsa(Q().qosh(ustun(.32, .32, .1), "#a87b48", { y: .42 }).qosh(ustun(.08, .14, .42), "#6b4022", { y: .2 }), -8, 0, z);   // stolchalar
const qarmoq = narsa(Q().qosh(ustun(.015, .035, 2.2, 6), "#7a5228", { y: 1.1 }), 0, 0, 0);
qarmoq.rotation.x = 1.1; qarmoq.position.set(0, .95, .35); fermer.add(qarmoq); qarmoq.visible = false;
const ip = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0xffffff }));
ip.visible = ip.frustumCulled = false; sahna.add(ip);
const qalqi = narsa(Q().qosh(shar(.12), "#d22f22"), 0, -5, 0);
const baliqcha = narsa(Q().qosh(shar(.2), "#f08a30", { sx: .5, sz: 1.7 }).qosh(new THREE.ConeGeometry(.18, .25, 4), "#d96a18", { z: -.42, rx: Math.PI / 2 }), 0, -5, 0);
const tosh = narsa(Q().qosh(ustun(.85, .85, .3, 20), "#b9b6ad", { y: .15 }).qosh(quti(1.9, .1, .12), "#6b4022", { y: .7, x: .5 }).qosh(ustun(.07, .07, .8), "#6b4022", { y: .6 }), -11, .25, -5.6);
narsa(Q().qosh(ustun(1.05, 1.1, .25, 20), "#8f8d86", { y: .12 }), -11, 0, -5.6);
const qop = narsa(Q().qosh(shar(.34), "#efe4c6", { y: .34, sy: 1.25 }).qosh(ustun(.09, .14, .2), "#c9b890", { y: .8 }), -9.7, 0, -5.6);
qop.visible = false;
const arava = Q().qosh(quti(1, .2, 1.9), "#c8503c", { y: .45, z: -.35 }).qosh(quti(1, .45, .12), "#c8503c", { y: .7, z: .6 });
for (const x of [-.55, .55]) for (const z of [-1, .35]) arava.qosh(ustun(.27, .27, .16, 14), "#222222", { x, y: .27, z, rz: Math.PI / 2 });
const mashinka = narsa(arava, 7.6, 0, -8);
// ombor eshigi: ichi qorong‘i, ikki tavaqa ochiladi
G.ombor.add(narsa(Q().qosh(quti(1.95, 2.25, .02), "#1c100c"), 4.2, 1.15, -9.42));
const eshik = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(4.2 + s, 0, -9.37); g.add(Q().qosh(quti(1, 2.25, .06), "#7f2a20", { x: -s * .5, y: 1.15 }).qosh(quti(.9, .12, .08), "#f3ead8", { x: -s * .5, y: 1.15 }).mesh()); g.userData.s = s; G.ombor.add(g); return g; });
let eshikOchiq = false;
// uyning ichi: keng xona, ota-ona uchun ikki kishilik divan, bolalar uchun ikki qavatli karavot
const xonaQ = Q().qosh(quti(10, .2, 6), "#a8794a", { y: -.1 }).qosh(quti(10, 3.8, .2), "#f1e4c8", { y: 1.9, z: -3 }).qosh(quti(.2, 3.8, 6), "#e6d5b2", { x: -5, y: 1.9 })
  .qosh(quti(4.6, .03, 3.2), "#b5533f", { x: -.2, y: .01, z: .9 })
  // ikki kishilik divan
  .qosh(quti(2.9, .35, 2.1), "#6d4a8c", { x: -2.2, y: .25 }).qosh(quti(2.7, .2, 1.95), "#f4efe6", { x: -2.2, y: .5 })
  .qosh(quti(2.9, 1, .3), "#5a3b78", { x: -2.2, y: .75, z: -1.2 }).qosh(quti(.3, .8, 2.4), "#5a3b78", { x: -3.8, y: .55, z: -.15 })
  .qosh(quti(.45, .16, .7), "#ffffff", { x: -3.38, y: .68, z: .46 }).qosh(quti(.45, .16, .7), "#ffd9e4", { x: -3.38, y: .68, z: -.52 })
  // chiroq va oyna
  .qosh(quti(1.2, 1, .08), "#26385e", { x: -.2, y: 2.5, z: -2.88 }).qosh(shar(.28), "#ffd86a", { x: 0, y: 1.6, z: -2.4 }).qosh(ustun(.05, .05, 1.5), "#4a2f1c", { x: 0, y: .75, z: -2.4 });
for (const x of [-3.5, -.9]) for (const z of [-1, .95]) xonaQ.qosh(quti(.14, .2, .14), "#4a2f1c", { x, y: .05, z });
for (const y of [.35, 1.65]) {   // ikki qavat
  xonaQ.qosh(quti(2.2, .18, 1.1), "#3f8a8c", { x: 2.3, y, z: -.6 }).qosh(quti(2.05, .12, .98), "#f4efe6", { x: 2.3, y: y + .13, z: -.6 }).qosh(quti(.4, .13, .65), "#fff3b0", { x: 1.5, y: y + .25, z: -.6 });
}
for (const x of [1.2, 3.4]) for (const z of [-1.17, -.03]) xonaQ.qosh(quti(.12, 2.3, .12), "#8a5a35", { x, y: 1.15, z });
xonaQ.qosh(quti(2.2, .1, .08), "#8a5a35", { x: 2.3, y: 2.05, z: -1.17 });
for (let i = 0; i < 5; i++) xonaQ.qosh(quti(.4, .05, .07), "#c29d6c", { x: 3.05, y: .45 + i * .3, z: .03 });
const xonaMesh = narsa(xonaQ, 0, 30, 0); xonaMesh.visible = false;   // faqat uxlaganda ko‘rinadi
// yupqa, chiroyli ko‘rpalar
function korpaYasa(uzun, eni, rangi, naqshRang) {
  const q = Q().qosh(quti(uzun, .05, eni), rangi, {}).qosh(quti(uzun, .22, .03), rangi, { y: -.11, z: eni / 2 }).qosh(quti(uzun, .22, .03), rangi, { y: -.11, z: -eni / 2 })
    .qosh(quti(.16, .06, eni + .02), "#ffffff", { x: -uzun / 2 + .08, y: .005 });
  for (let x = -uzun / 2 + .35; x < uzun / 2 - .05; x += .3) for (let z = -eni / 2 + .16; z < eni / 2 - .05; z += .3) q.qosh(shar(.05, 6), naqshRang, { x, y: .025, z, sy: .3 });
  return q;
}
const korpalar = [narsa(korpaYasa(1.6, 2.02, "#e8738a", "#fff0b0"), -1.6, 31.02, 0),
  narsa(korpaYasa(1.15, .98, "#6fb7e8", "#ffffff"), 2.75, 30.97, -.6), narsa(korpaYasa(1.1, .98, "#f2a6d0", "#ffffff"), 2.75, 32.27, -.6)];
korpalar.forEach(k => k.visible = false);

// ---------- Bog‘ va har darajada ko‘tariladigan yerlar ----------
function mevali(meva, x, y, z) {
  const q = Q().qosh(ustun(.12, .2, 1.3), "#6d4a2e", { y: .65 }).qosh(shar(.8), "#4f8a2c", { y: 1.8 });
  for (let i = 0; i < 9; i++) q.qosh(shar(.11, 6), meva, { x: Math.cos(i * 2.4) * .75, y: 1.5 + (i % 3) * .3, z: Math.sin(i * 2.4) * .75 });
  return narsa(q, x, y, z);
}
const bog = { olma: mevali("#e02f22", -12.5, 0, -4.5), anor: mevali("#a0153e", -12.5, 0, -1.8) };
// ---------- Tovuqlar: hovlida yurib don cho‘qiydi ----------
const donlar = [];
function don(n) { for (let i = 0; i < n; i++) { const m = narsa(Q().qosh(shar(.05, 5), "#f2c84b"), tasodif(-8, -5), .05, tasodif(9, 10.8)); G.tovuqxona.add(m); donlar.push(m); } }
tovuqlar.forEach(q => q.t.position.set(tasodif(-8, -5), 0, tasodif(9, 10.8)));
tovuqYur = function (q, dt, vaqt) {
  if (q.qolda) return;
  q.kut -= dt;
  const d = Math.hypot(q.nx - q.t.position.x, q.nz - q.t.position.z);
  if (q.yur && d > .1) {
    q.t.position.x += (q.nx - q.t.position.x) / d * dt; q.t.position.z += (q.nz - q.t.position.z) / d * dt;
    q.t.rotation.y = Math.atan2(q.nx - q.t.position.x, q.nz - q.t.position.z); q.bosh.rotation.x = 0;
    q.oyoq.forEach((o, i) => o.rotation.x = Math.sin(vaqt * 14 + i * Math.PI) * .6);
  } else {
    if (q.yur) { q.yur = false; q.kut = tasodif(1, 3); const i = donlar.findIndex(m => m.position.distanceTo(q.t.position) < .2); if (i >= 0) G.tovuqxona.remove(...donlar.splice(i, 1)); }
    q.oyoq.forEach(o => o.rotation.x = 0); q.bosh.rotation.x = Math.abs(Math.sin(vaqt * 6 + q.nz)) * 1.5;
    if (q.kut < 0) { const m = donlar[Math.floor(Math.random() * donlar.length)]; q.yur = true; q.nx = m ? m.position.x : tasodif(-8, -5); q.nz = m ? m.position.z : tasodif(9, 10.8); }
  }
};

// ---------- Yurish ---------- (dala panjarasini hech qachon kesib o‘tmaydi)
const PCH = 7.8, BURCHAK = [[PCH, -PCH], [PCH, PCH], [-PCH, PCH], [-PCH, -PCH]].map(([x, z]) => ({ x, z }));
// a-b kesma dala kvadratini kesadimi
function kesadi(a, b, r = 6.9) {
  let t0 = 0, t1 = 1;
  for (const k of ["x", "z"]) {
    const d = b[k] - a[k];
    if (Math.abs(d) < 1e-9) { if (Math.abs(a[k]) >= r) return false; continue; }
    let u = (-r - a[k]) / d, v = (r - a[k]) / d; if (u > v) [u, v] = [v, u];
    t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 >= t1) return false;
  }
  return true;
}
// a dan b ga boradigan nuqtalar: kerak bo‘lsa burchaklardan aylanadi
function aylanYol(a, b) {
  const ich = p => Math.abs(p.x) < 6.6 && Math.abs(p.z) < 6.6;
  if (ich(a) || ich(b) || !kesadi(a, b)) return [b];
  const n = [a, ...BURCHAK, b], uz = n.map(() => 1e9), oldin = [], qolgan = new Set(n.keys()); uz[0] = 0;
  while (qolgan.size) {
    const i = [...qolgan].reduce((m, j) => uz[j] < uz[m] ? j : m); qolgan.delete(i);
    for (const j of qolgan) { if (kesadi(n[i], n[j])) continue; const d = uz[i] + Math.hypot(n[i].x - n[j].x, n[i].z - n[j].z); if (d < uz[j]) { uz[j] = d; oldin[j] = i; } }
  }
  const p = []; for (let i = n.length - 1; i > 0 && oldin[i] !== undefined; i = oldin[i]) p.unshift(n[i]);
  return p.length ? p : [b];
}
const BEKAT = { uy: [-3, -8.6], ombor: [4.2, -8.4], hovuz: [-8, 2.4], tegirmon: [-9.7, -5], tovuqxona: [-6.6, 10], molxona: [-10.5, 8.4], bog: [-10.8, -3], otxona: [-2, 9.2], xashak: [7.6, 2.6], dala: [8, 0] };
const bekat = joy => G[joy] ? nuqtaJoy(joy, ...BEKAT[joy]) : { x: BEKAT[joy][0], z: BEKAT[joy][1] };
let turgan = "dala";
async function yurib(nuqtalar) {
  const p = []; let oldingi = { x: fermer.position.x, z: fermer.position.z };
  for (const n of nuqtalar) { p.push(...aylanYol(oldingi, n)); oldingi = n; }
  yol = p; while (yol.length) await kutish(80);
}
async function bor_(joy) {
  if (joy === turgan) return;
  const p = turgan === "dala" ? [{ x: 2.9, z: fermer.position.z }, { x: 2.9, z: 0 }, { x: 8, z: 0 }] : [];
  p.push(bekat(joy)); if (joy === "dala") p.push({ x: 2.9, z: 0 }, { x: 2.9, z: 1.45 }, { x: 0, z: 1.45 });
  turgan = joy; await yurib(p);
}

// ---------- Sahnalar ----------
const amal = nom => sora("amal", { nom });
let baliqda = false, baliqStop = false;
const toxtatTugma = document.createElement("button"); toxtatTugma.id = "toxtat"; toxtatTugma.hidden = true;
toxtatTugma.textContent = "⛔ Baliq ovlashni to‘xtatish"; document.body.append(toxtatTugma);
toxtatTugma.onclick = () => { baliqStop = true; toxtatTugma.hidden = true; xabar("🎣 Baliq ovi tugadi"); };
async function baliqKut(ms) { for (const oxiri = Date.now() + ms; Date.now() < oxiri && !baliqStop;) await kutish(100); }
async function baliqOvi() {
  baliqda = true; baliqStop = false; toxtatTugma.hidden = false;
  fermer.position.set(-8, 0, 2.4); fermer.rotation.y = -Math.PI / 2; poza = "otir"; qarmoq.visible = ip.visible = true;
  try {
    while (!baliqStop) {
      if (holat.amallar.baliq.qoldi === null && !await amal("baliq")) break;
      for (let t = 0; t <= 1 && !baliqStop; t += .05) { qalqi.position.set(-8.6 - t * 1.8, .1 + Math.sin(t * Math.PI) * 2, 2.4); await kutish(30); }
      sach(-10.4, .1, 2.4, "#8fd0f0", 20, .8); xabar("🎣 Baliq kutyapmiz…");
      await baliqKut(holat.amallar.baliq.qoldi * 1000 + 500);
      if (baliqStop || !await amal("baliq")) break;
      for (let t = 0; t <= 1; t += .04) { baliqcha.position.set(-10.4 + t * 2.2, .2 + Math.sin(t * Math.PI) * 2.5, 2.4); baliqcha.rotation.z = t * 9; qalqi.position.copy(baliqcha.position); await kutish(35); }
      tovush("hosil"); xabar("🐟 Baliq tutildi!"); await baliqKut(900);
      baliqcha.position.y = -5;
    }
  } finally {
    qalqi.position.y = baliqcha.position.y = -5; qarmoq.visible = ip.visible = false; poza = "";
    baliqda = false; toxtatTugma.hidden = true;
  }
}
async function tegirmonIshi() {
  if (!holat.amallar.un.qoldi && holat.amallar.un.qoldi !== 0 && !await amal("un")) return;
  const tugash = Date.now() + holat.amallar.un.qoldi * 1000 + 500;
  qop.visible = true; qop.position.set(-9.7, 0, -5.6);
  for (let a = 0; Date.now() < tugash; a += .08) {
    fermer.position.set(-11 + Math.cos(a) * 1.45, 0, -5.6 - Math.sin(a) * 1.45); fermer.rotation.y = a + Math.PI; poza = "ayl";
    tosh.rotation.y = a; qop.scale.setScalar(Math.min(1, .3 + a / 7)); sach(-10, .7, -5.6, "#fffaf0", 1, .3); await kutish(40);
  }
  poza = ""; if (!await amal("un")) return;
  xabar("🛍️ Un qoplandi, omborga olib boramiz");
  await yurib([{ x: -9.7, z: -5 }]);
  poza = "otir"; qop.scale.setScalar(.8); turgan = "arava";
  const yukla = setInterval(() => qop.position.set(fermer.position.x - Math.sin(fermer.rotation.y), .55, fermer.position.z - Math.cos(fermer.rotation.y)), 16);
  eshikOchiq = false; await yurib([nuqtaJoy("ombor", 4.2, -7.6)]);
  eshikOchiq = true; await kutish(900); await yurib([nuqtaJoy("ombor", 4.2, -10.4)]);
  clearInterval(yukla); qop.visible = false; tovush("tanga"); await kutish(600);
  poza = "orqaga"; await yurib([nuqtaJoy("ombor", 4.2, -7.6)]); eshikOchiq = false; poza = ""; turgan = "ombor";
}
async function tovuqUshla() {
  const q = tovuqlar.find(t => t.t.visible); if (!q) return xabar("Avval tovuq sotib oling");
  q.qolda = true; poza = "kotar"; fermer.rotation.y = 0;
  for (let t = 0; t < 80; t++) { q.t.position.set(fermer.position.x - ox("tovuqxona"), 1.05 + Math.abs(Math.sin(t / 5)) * .15, fermer.position.z + .5 - oz("tovuqxona")); q.t.rotation.y = Math.sin(t / 7); fermer.position.y = Math.abs(Math.sin(t / 5)) * .12; if (t % 20 === 0) sach(fermer.position.x, 1.7, fermer.position.z + .5, "#ff6b8a", 6, .4); await kutish(50); }
  fermer.position.y = 0; q.t.position.y = 0; q.qolda = q.yur = false; poza = "";
}
async function sahnaKorsat(joy, ish) {
  if (baliqda) {                       // boshqa ish bosildi: baliq ovini to‘xtatib, o‘shanga boradi
    if (baliqStop) return;
    baliqStop = true; while (band) await kutish(100);
  }
  if (band || navbat.length) return xabar("Fermer band, biroz kuting");
  band = true; ochiq = null; oynaniChiz();
  try { await bor_(joy); await ish(); await bor_("dala"); } finally { band = false; poza = ""; keyingiIsh(); }
}
buyruq = async function (yolNomi, m) {
  if (yolNomi !== "amal") { if (await sora(yolNomi, m)) tovush("tanga"); return; }
  const nom = m.nom, joy = holat.amallar[nom].joy;
  if (nom === "baliq" && baliqda) return xabar("🎣 Baliq ovlayapti. To‘xtatish tugmasini bosing");
  await sahnaKorsat(joy, async () => {
    if (nom === "baliq") return baliqOvi();
    if (nom === "un") return tegirmonIshi();
    if (nom === "tuxum" && holat.amallar.tuxum.qoldi === null) don(30);
    poza = "ayl"; fermer.rotation.y = joy === "bog" ? Math.PI / 2 : 0;
    for (let i = 0; i < 12; i++) { sach(fermer.position.x, .8, fermer.position.z + .5, nom === "sut" ? "#ffffff" : "#f2c84b", 4, .7); await kutish(150); }
    poza = ""; if (await amal(nom)) tovush("hosil");
  });
};
const eskiOyna = oynaniChiz;
oynaniChiz = function () {
  eskiOyna();
  if (ochiq === "tovuqxona" && holat.daraja >= holat.joylar.tovuqxona) {
    const b = document.createElement("button"); b.textContent = "🤗 Tovuqni qo‘lga olish"; b.onclick = () => sahnaKorsat("tovuqxona", tovuqUshla); el("oyna").append(b);
  }
};

// ---------- Har kadrda ----------
const eskiFermer = fermerYur;
fermerYur = function (dt, vaqt) {
  eskiFermer(dt, vaqt);
  if (!poza) return;
  const otir = poza === "otir" || poza === "orqaga";
  if (otir) { chapOyoq.rotation.x = ongOyoq.rotation.x = -1.5; fermer.position.y = -.25; chapQol.rotation.x = ongQol.rotation.x = -1; }
  else if (poza === "kotar") chapQol.rotation.x = ongQol.rotation.x = -1.4;
  else if (poza === "ayl") { chapQol.rotation.x = ongQol.rotation.x = -1.2 + Math.sin(vaqt * 8) * .3; chapOyoq.rotation.x = Math.sin(vaqt * 8) * .4; ongOyoq.rotation.x = -chapOyoq.rotation.x; }
  if (poza === "orqaga" && yol.length) fermer.rotation.y = 0;
};
const eskiKamera = kameraniQoy;
kameraniQoy = function () {
  if (!xona) return eskiKamera();
  const d = Math.max(1, 1.45 / kamera.aspect);
  kamera.position.set(.8 * d, 30 + 4.2 * d, 7.2 * d); kamera.lookAt(-.3, 30.8, -.3);
};
const eskiSahna = dunyoYur;
dunyoYur = function (dt, vaqt) {
  eskiSahna(dt, vaqt);
  el("belgilar").classList.toggle("xona", xona); xonaMesh.visible = xona;
  mashinka.position.set(7.6 + ox("ombor"), 0, -8 + oz("ombor")); mashinka.rotation.y = -Math.PI / 2;
  if (turgan === "arava") { mashinka.position.set(fermer.position.x, 0, fermer.position.z); mashinka.rotation.y = fermer.rotation.y; }
  eshik.forEach(g => g.rotation.y += (g.userData.s * (eshikOchiq ? 1.8 : 0) - g.rotation.y) * Math.min(1, dt * 5));
  if (ip.visible) ip.geometry.setFromPoints([new THREE.Vector3(-9.95, 1.7, 2.4), qalqi.position]);
  if (holat) {
    for (const n in bog) bog[n].visible = !!holat.ombor[n + "_d"];
  }
};
