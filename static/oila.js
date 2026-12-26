// OILA: so‘ri, xotin va bolalar, otxona, xashak mashinasi, mol ovozi, kengayadigan devor

// ---------- So‘ri, xontaxta, choy va non ----------
const sori = Q().qosh(quti(3.4, .18, 2.8), "#a87b48", { y: .55 }).qosh(quti(1.5, .1, 1), "#6b4022", { y: .98 })
  .qosh(ustun(.1, .1, .34), "#6b4022", { y: .8 }).qosh(shar(.18), "#2f7fc1", { x: -.25, y: 1.18 }).qosh(ustun(.03, .05, .3), "#2f7fc1", { x: -.45, y: 1.22, rz: 1 })
  .qosh(ustun(.27, .27, .09, 16), "#e0a552", { x: .4, y: 1.08 }).qosh(ustun(.09, .07, .12), "#ffffff", { y: 1.09, z: .35 });
for (const x of [-1.55, 1.55]) for (const z of [-1.25, 1.25]) sori.qosh(quti(.18, .55, .18), "#6b4022", { x, y: .27, z });
for (const x of [-1.1, 1.1]) sori.qosh(quti(.8, .12, 2.2), "#c8503c", { x, y: .7 });
sori.qosh(quti(3.4, .5, .12), "#a87b48", { y: .95, z: 1.34 });
G.sori.add(narsa(sori, 6.6, 0, 12.3));

// ---------- Xotin va bolalar ----------
// Fermerdek odam: tana, bosh, ikki qo‘l va ikki oyoq alohida qimirlaydi
function odam(tur, koylak, ishton, soch, kattalik) {
  const g = new THREE.Group(), teri = "#e8b48c";
  const bolak = (q, x, y) => { const m = q.mesh(); m.position.set(x, y, 0); g.add(m); return m; };
  const tana = Q().qosh(ustun(.24, .3, .62, 16), koylak, { y: 1.1 }).qosh(ustun(.09, .1, .16, 10), teri, { y: 1.47 }).qosh(shar(.25, 14), koylak, { y: 1.36, sy: .5, sx: 1.25 });
  if (tur !== "ogil") tana.qosh(ustun(.27, tur === "ona" ? .46 : .4, tur === "ona" ? .6 : .36, 12), koylak, { y: tur === "ona" ? .52 : .66 });
  else tana.qosh(quti(.54, .14, .33), ishton, { y: .74 });
  bolak(tana, 0, 0);
  const bosh = Q().qosh(shar(.27), teri, { y: 1.7 }).qosh(shar(.285), soch, { y: 1.77, z: -.06 })
    .qosh(shar(.035, 6), "#222222", { x: -.1, y: 1.72, z: .25 }).qosh(shar(.035, 6), "#222222", { x: .1, y: 1.72, z: .25 }).qosh(quti(.12, .03, .03), "#b04a3a", { y: 1.6, z: .26 });
  if (tur === "qiz") for (const x of [-.27, .27]) bosh.qosh(shar(.09, 8), soch, { x, y: 1.55, sy: 2 }).qosh(shar(.06, 6), "#ff5a7a", { x, y: 1.73 });
  if (tur === "ona") bosh.qosh(shar(.2), soch, { y: 1.52, z: -.18, sy: 1.5 });
  bolak(bosh, 0, 0);
  const qollar = [-.37, .37].map(x => bolak(Q().qosh(ustun(.09, .08, .34, 10), koylak, { y: -.15 }).qosh(ustun(.065, .055, .3, 10), teri, { y: -.45 }).qosh(shar(.085, 8), teri, { y: -.63 }), x, 1.38));
  const oyoqlar = [-.15, .15].map(x => bolak(Q().qosh(ustun(.1, .075, .68, 10), tur === "ogil" ? ishton : teri, { y: -.34 }).qosh(shar(.12, 10), "#4a2c1c", { y: -.69, z: .06, sy: .65, sz: 1.5 }), x, .76));
  g.scale.setScalar(kattalik); g.userData = { qollar, oyoqlar, x: 0, z: 0, kut: 0 }; sahna.add(g); return g;
}
const xotin = odam("ona", "#2e8b6d", "", "#f2c84b", 1), bolalar = [odam("ogil", "#3f6fd1", "#34405a", "#3a2416", .68), odam("qiz", "#d9568a", "", "#5a2e14", .62)];
xotin.position.set(4.4, 0, 10.4); bolalar[0].position.set(0, 0, 8); bolalar[1].position.set(2, 0, 9);

// (x, z) ga yuradi; yetib borsa true
function yurgiz(o, mx, mz, tezlik, dt, vaqt) {
  // panjara oldida bo‘lsa, avval burchakka boradi
  const n = aylanYol(o.position, { x: mx, z: mz })[0];
  if (n.x !== mx || n.z !== mz) { qadamla(o, n.x, n.z, tezlik, dt, vaqt); return false; }
  return qadamla(o, mx, mz, tezlik, dt, vaqt);
}
function qadamla(o, x, z, tezlik, dt, vaqt) {
  const p = o.position, d = Math.hypot(x - p.x, z - p.z), u = o.userData, yetdi = d < .12;
  if (!yetdi) { const q = Math.min(d, tezlik * dt); p.x += (x - p.x) / d * q; p.z += (z - p.z) / d * q; o.rotation.y = Math.atan2(x - p.x, z - p.z); }
  const t = yetdi ? 0 : Math.sin(vaqt * tezlik * 4) * .7;
  u.oyoqlar[0].rotation.x = t; u.oyoqlar[1].rotation.x = -t; u.qollar[0].rotation.x = -t; u.qollar[1].rotation.x = t;
  p.y = yetdi ? 0 : Math.abs(t) * .08;
  return yetdi;
}
function otqazish(o, x, z, burilish) {
  o.position.set(x, .2, z); o.rotation.y = burilish;
  o.userData.oyoqlar.forEach(m => m.rotation.x = -1.5); o.userData.qollar.forEach(m => m.rotation.x = -.6);
}
const joyTanla = o => { o.userData.x = tasodif(-5.5, 7.5); o.userData.z = tasodif(7.4, 10.3); };
bolalar.forEach(joyTanla); joyTanla(xotin);
// O‘g‘il futbol o‘ynaydi, qiz arg‘amchi sakraydi, keyin har biri o‘z tomonida aylanadi
const [ogil, qiz] = bolalar;
const tupQ = Q().qosh(shar(.22, 16), "#ffffff");
for (const [x, y, z] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) tupQ.qosh(shar(.08, 6), "#222222", { x: x * .17, y: y * .17, z: z * .17 });
const tup_ = narsa(tupQ, -2, .22, 9);
narsa(Q().qosh(quti(.08, 1, .08), "#ffffff", { y: .5, z: -.8 }).qosh(quti(.08, 1, .08), "#ffffff", { y: .5, z: .8 }).qosh(quti(.08, .08, 1.68), "#ffffff", { y: 1 }), -5, 0, 9);   // darvozacha
const arqon = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.55, 0, 0], [-.5, -.7, 0], [0, -1.08, 0], [.5, -.7, 0], [.55, 0, 0]].map(p => new THREE.Vector3(...p))), 24, .025, 6),
  new THREE.MeshLambertMaterial({ color: "#c8322a" }));
arqon.position.y = 1.05; arqon.visible = false; qiz.add(arqon);
const tupTezlik = { x: 0, z: 0 };
const mashgulot = [{ oyin: true, qoldi: 25 }, { oyin: true, qoldi: 32 }];
function qizQollari(a) { qiz.userData.qollar[0].rotation.z = -a; qiz.userData.qollar[1].rotation.z = a; }
function bolalarOyini(dt, vaqt) {
  mashgulot.forEach((m, i) => {
    if ((m.qoldi -= dt) > 0) return;
    m.oyin = !m.oyin; m.qoldi = m.oyin ? tasodif(22, 32) : tasodif(10, 15);
    const u = bolalar[i].userData; u.x = i ? tasodif(1.5, 4.5) : tasodif(-4, 0); u.z = tasodif(7.6, 10.2); u.kut = 0;
  });
  const aylan = (o, x1, x2) => { const u = o.userData; if (yurgiz(o, u.x, u.z, 1, dt, vaqt) && (u.kut -= dt) < 0) { u.x = tasodif(x1, x2); u.z = tasodif(7.6, 10.2); u.kut = tasodif(1, 3); } };
  // futbol
  const t = tup_.position;
  if (mashgulot[0].oyin) {
    if (yurgiz(ogil, t.x, t.z, 2.4, dt, vaqt) || Math.hypot(ogil.position.x - t.x, ogil.position.z - t.z) < .35) {
      if (Math.hypot(tupTezlik.x, tupTezlik.z) < .8) {
        const darvozaga = Math.random() < .6, nx = darvozaga ? -4.9 : tasodif(-2, .5), nz = darvozaga ? tasodif(8.5, 9.5) : tasodif(7.8, 10);
        const d = Math.hypot(nx - t.x, nz - t.z) || 1, k = Math.min(5, d * 1.6 + 1);
        tupTezlik.x = (nx - t.x) / d * k; tupTezlik.z = (nz - t.z) / d * k; ogil.userData.oyoqlar[1].rotation.x = -1.3;
      }
    }
  } else aylan(ogil, -4, 0);
  t.x += tupTezlik.x * dt; t.z += tupTezlik.z * dt;
  if (t.x < -5 || t.x > .8) { tupTezlik.x *= -.6; t.x = Math.min(.8, Math.max(-5, t.x)); }
  if (t.z < 7.5 || t.z > 10.3) { tupTezlik.z *= -.6; t.z = Math.min(10.3, Math.max(7.5, t.z)); }
  const s = Math.max(0, 1 - dt * 1.3); tupTezlik.x *= s; tupTezlik.z *= s;
  tup_.rotation.z -= tupTezlik.x * dt * 4; tup_.rotation.x += tupTezlik.z * dt * 4;
  // arg‘amchi
  if (mashgulot[1].oyin && yurgiz(qiz, 3.2, 8.9, 1.6, dt, vaqt)) {
    const a = vaqt * 7;
    qiz.rotation.y = 0; arqon.visible = true; arqon.rotation.x = a; qizQollari(.9);
    qiz.position.y = Math.pow(Math.max(0, Math.cos(a)), 2) * .34;
    qiz.userData.oyoqlar.forEach(o => o.rotation.x = 0);
  } else { arqon.visible = false; qizQollari(0); if (!mashgulot[1].oyin) aylan(qiz, 1.5, 4.5); }
}
// uxlash: onasi dadasining yonida, bolalar ikki qavatli karavotda
function oilaYotadi(burish) {
  [[xotin, -1.55, 30.82, -.52], [ogil, 3.2, 30.8, -.6], [qiz, 3.15, 32.1, -.6]].forEach(([o, x, y, z]) => {
    o.quaternion.copy(burish); o.position.set(x, y, z); o.visible = true; o.scale.z = o.scale.x * .6;   // ko‘rpa tagida yassiroq
    [...o.userData.oyoqlar, ...o.userData.qollar].forEach(m => m.rotation.set(0, 0, 0));
  });
  arqon.visible = false;
}
function oilaTuradi() {
  [xotin, ogil, qiz].forEach((o, i) => { o.rotation.set(0, 0, 0); o.scale.z = o.scale.x; o.position.set([4.4, -2, 3.2][i], 0, [10.4, 9, 8.9][i]); o.userData.otirdi = false; });
}

// ---------- Otxona, bedovlar, yem ----------
const otx = Q().qosh(quti(5, 2.4, .2), "#9a6a3c", { y: 1.2, z: 1.3 }).qosh(quti(5.4, .2, 2.9), "#6e4a2a", { y: 2.5 });
for (const x of [-2.45, -.8, .8, 2.45]) otx.qosh(quti(.16, 2.4, .16), "#6b4022", { x, y: 1.2, z: -1.1 }).qosh(quti(.1, 1, 2.4), "#b08a5a", { x, y: .5, z: .1 });
G.otxona.add(narsa(otx, -2, 0, 12.6));
const bedovlar = [0, 1, 2].map(i => {
  const q = Q().qosh(quti(.5, .55, 1.15), "#7a4424", { y: .95 }).qosh(quti(.24, .8, .28), "#7a4424", { y: 1.4, z: .6, rx: .5 })
    .qosh(quti(.26, .28, .55), "#8a5030", { y: 1.75, z: .92 }).qosh(quti(.08, .8, .2), "#24140a", { y: 1.55, z: .45, rx: .5 }).qosh(quti(.12, .7, .12), "#24140a", { y: .85, z: -.65, rx: .3 });
  for (const x of [-.17, .17]) for (const z of [-.42, .42]) q.qosh(quti(.12, .7, .12), "#3a2010", { x, y: .35, z });
  const m = narsa(q, -3.6 + i * 1.6, 0, 12.2); m.rotation.y = Math.PI; G.otxona.add(m); return m;
});
for (const [nom, x, z, e] of [["otxona", -2, 10.95, 4.6], ["molxona", -11.2, 10.6, 5.2]]) {
  const oxur = Q().qosh(quti(e, .08, .55), "#6b4022", { x, y: .28, z });
  for (const d of [-.28, .28]) oxur.qosh(quti(e, .24, .07), "#8a5a35", { x, y: .4, z: z + d });
  G[nom].add(narsa(oxur, 0, 0, 0));
}
const yemlar = [[-3.6, 10.95], [-2, 10.95], [-.4, 10.95], [-12.5, 10.6], [-10.8, 10.6], [-9.4, 10.6]].map(([x, z], i) => { const m = narsa(Q().qosh(shar(.34), "#d9b84a", { sx: 1.7, sy: .55, sz: .7 }), x, .42, z); G[i < 3 ? "otxona" : "molxona"].add(m); return m; });

// ---------- Xashak mashinasi (ZIL) ----------
const zilQ = Q().qosh(quti(1.6, 1.3, 1.2), "#3f7d4a", { y: 1.15, z: 1.3 }).qosh(quti(1.4, .5, .06), "#bfe6f5", { y: 1.45, z: 1.92 }).qosh(quti(1.7, .6, 2.2), "#4a5a3a", { y: .8, z: -.5 });
for (const x of [-.85, .85]) for (const z of [-1.1, .1, 1.35]) zilQ.qosh(ustun(.42, .42, .25, 14), "#1d1d1d", { x, y: .42, z, rz: Math.PI / 2 });
const zil = narsa(zilQ, 10.6, 0, 34); zil.visible = false;
const toy = Q(); for (const [x, y] of [[-.4, .2], [.4, .2], [0, .6]]) toy.qosh(quti(.75, .4, .7), "#d9b84a", { x, y });
const uyum = narsa(toy, 7.3, 0, 3.4);
async function zilKeladi() {
  zil.visible = true; zil.rotation.y = Math.PI; tovush("mashina");
  for (let z = 34; z >= 3; z -= .4) { zil.position.z = z; await kutish(30); }
  await kutish(800); sach(8.5, 1, 3.4, "#d9b84a", 30, 1); xabar("🌾 Xashak hovliga tashlandi");
  await kutish(900);
  zil.rotation.y = 0; for (let z = 3; z <= 34; z += .4) { zil.position.z = z; await kutish(30); }
  zil.visible = false;
}

// ---------- Ovozlar: haqiqiy yozuvlar (CC0) ----------
const hayvonlar = {
  ot:    { ovoz: new Audio("static/ovoz/ot.mp3"),    bor: () => holat.ombor.ot, matn: "🐎 I-ha-ha!" },
  sigir: { ovoz: new Audio("static/ovoz/sigir.mp3"), bor: () => holat.ombor.sigir || holat.ombor.novvos || holat.ombor.buqa, matn: "🐄 Mo‘-o‘-o‘!" },
  qoy:   { ovoz: new Audio("static/ovoz/qoy.mp3"),   bor: () => holat.ombor.qoy, matn: "🐑 Ba-a-a!" }
};
function hayvonOvozi(nom) {
  const h = hayvonlar[nom];
  h.keyingi = Date.now() + tasodif(30000, 40000);   // yana 30–40 soniyadan keyin
  xabar(h.matn);
  if (!jim) { h.ovoz.currentTime = 0; h.ovoz.play().catch(() => {}); }
}
Object.values(hayvonlar).forEach((h, i) => h.keyingi = Date.now() + 8000 + i * 9000);
const tun = () => kunVaqti >= .66, abed = () => kunVaqti > .25 && kunVaqti < .45;
setInterval(() => {
  if (!holat || xona || document.hidden) return;
  for (const nom in hayvonlar) if (hayvonlar[nom].bor() && Date.now() >= hayvonlar[nom].keyingi) return hayvonOvozi(nom);
}, 1000);

// ---------- Choy ichish ----------
const soriTugma = document.createElement("button"); soriTugma.id = "sori"; document.body.append(soriTugma);
let choyda = false;
soriTugma.onclick = () => sahnaKorsat("dala", async () => {
  await yurib([{ x: 2.9, z: fermer.position.z }, { x: 2.9, z: 0 }]);
  const oldi = nuqtaJoy("sori", 5.6, 9.8), orin = nuqtaJoy("sori", 5.6, 12.3), stol = nuqtaJoy("sori", 6.35, 12.3);
  TEZLIK = 2.4; await yurib([{ x: 8, z: 0 }, oldi]); TEZLIK = 5;
  choyda = true; fermer.position.set(orin.x, 0, orin.z); fermer.rotation.y = Math.PI / 2; poza = "choy";
  xabar("🍵 Dadasi, choy tayyor!");
  for (let i = 0; i < 16; i++) { sach(stol.x, 1.3, stol.z, "#ffffff", 3, .25); if (i % 5 === 0) uchir("🍵", new THREE.Vector3(stol.x - .3, 2.4, stol.z)); await kutish(500); }
  poza = ""; choyda = false; fermer.position.set(oldi.x, 0, oldi.z); xabar("😊 Rahmat! Endi ishga.");
  TEZLIK = 2.4; await yurib([{ x: 8, z: 0 }, { x: 2.9, z: 0 }]); TEZLIK = 5;
  await yurib([{ x: 2.9, z: 1.45 }, { x: 0, z: 1.45 }]);
});
const eskiChoy = fermerYur;
fermerYur = function (dt, vaqt) {
  eskiChoy(dt, vaqt);
  if (poza !== "choy") return;
  fermer.position.y = .5; chapOyoq.rotation.x = ongOyoq.rotation.x = -1.5; chapQol.rotation.x = -.7;
  ongQol.rotation.x = -1.2 - Math.max(0, Math.sin(vaqt * 2)) * .9;
};

// ---------- Ot va sigirga xashak berish ----------
const eskiBuyruq2 = buyruq;
buyruq = async function (yolNomi, m) {
  const nom = yolNomi === "amal" && m.nom;
  if (nom === "xashak") { if (await sora(yolNomi, m)) zilKeladi(); return; }
  if (nom === "ol_ot" || nom === "ol_sigir" || nom === "ol_qoy") { if (await sora(yolNomi, m)) hayvonOvozi(nom.slice(3)); return; }
  if (!((nom === "sut" || nom === "ot_yem") && holat.amallar[nom].qoldi === null)) {
    if (nom !== "ot_yem") return eskiBuyruq2(yolNomi, m);
    return sahnaKorsat("otxona", async () => { if (await amal(nom)) tovush("tanga"); });
  }
  if (holat.amallar[nom].toSiq) return xabar(holat.amallar[nom].toSiq);
  await sahnaKorsat("xashak", async () => {
    orqa.visible = true; await kutish(700);
    await bor_(holat.amallar[nom].joy);
    const ortga = { x: fermer.position.x, z: fermer.position.z }, joy = nom === "sut" ? nuqtaJoy("molxona", -8, 10.6) : nuqtaJoy("otxona", .8, 10.9);
    await yurib([{ x: joy.x, z: ortga.z }, joy]); fermer.rotation.y = -Math.PI / 2; orqa.visible = false; poza = "ayl";
    sach(joy.x - .9, .6, joy.z, "#d9b84a", 25, .8); await kutish(1800); poza = "";
    if (await amal(nom)) hayvonOvozi(nom === "ot_yem" ? "ot" : "sigir");
    await yurib([{ x: joy.x, z: ortga.z }, ortga]);
  });
};

// ---------- Har kadrda ----------
let devorDarajasi = 0;
const eskiDunyo3 = dunyoYur;
dunyoYur = function (dt, vaqt) {
  eskiDunyo3(dt, vaqt);
  const [sx, sy] = ekranda(new THREE.Vector3(6.6 + ox("sori"), 2.6, 12.3 + oz("sori")));
  soriTugma.style.transform = `translate(${sx - 30}px,${sy}px)`;
  soriTugma.textContent = abed() ? "🍵 Abed!" : "🍵"; soriTugma.classList.toggle("abed", abed());
  // oila: abedda so‘riga keladi, boshqa payt yurib o‘ynaydi, kechqurun uyga kiradi
  const yigil = abed() || choyda;
  xotin.visible = bolalar[0].visible = bolalar[1].visible = !tun() || xona;
  tup_.visible = !tun();
  if (xona) {}                       // uyda uxlashyapti
  else if (yigil) {
    arqon.visible = false; qizQollari(0);
    if (xotin.userData.otirdi || yurgiz(xotin, 7.4 + ox("sori"), 10.6 + oz("sori"), 2.5, dt, vaqt)) {
      xotin.userData.otirdi = true; otqazish(xotin, 7.7 + ox("sori"), 12.3 + oz("sori"), -Math.PI / 2);
      if (choyda) xotin.userData.qollar[1].rotation.x = -1.3 + Math.sin(vaqt * 3) * .3;   // choy quyadi
    }
    bolalar.forEach((o, i) => { if (o.userData.otirdi || yurgiz(o, 6 + i * .8 + ox("sori"), 10.6 + oz("sori"), 3, dt, vaqt)) { o.userData.otirdi = true; otqazish(o, 6 + i * .8 + ox("sori"), 13.1 + oz("sori"), Math.PI); } });
  } else {
    [xotin, ...bolalar].forEach(o => { if (o.userData.otirdi) { o.userData.otirdi = false; o.position.set(o.position.x, 0, o.position.z - 1.7); joyTanla(o); } });
    // xotin sekin yuradi, ba'zan to‘xtab turadi
    const u = xotin.userData;
    if (yurgiz(xotin, u.x, u.z, 1.1, dt, vaqt) && (u.kut -= dt) < 0) { joyTanla(xotin); u.kut = tasodif(2, 5); }
    bolalarOyini(dt, vaqt);
  }
  if (!holat) return;
  // tovuq va mollar kechqurun ichkariga kiradi
  tovuqlar.forEach((q, i) => {
    if (!tun()) q.ichkarida = false;
    else if (!q.ichkarida) { q.yur = true; q.kut = 1; q.nx = -6.6; q.nz = 11.7; q.ichkarida = Math.hypot(q.t.position.x + 6.6, q.t.position.z - 11.7) < .2; }
    q.t.visible = i < (holat.ombor.tovuq || 0) && !q.ichkarida;
  });
  mollar.forEach(x => { x.m.visible = !tun() && x.i < (holat.ombor[x.nom] || 0); x.m.rotation.x = Math.max(0, Math.sin(vaqt * 1.5 + x.i * 2)) * .14; });
  bedovlar.forEach((m, i) => { m.visible = i < (holat.ombor.ot || 0); m.rotation.x = -Math.max(0, Math.sin(vaqt * 1.3 + i * 2)) * .1; });
  yemlar.forEach((m, i) => m.visible = !tun() && !!holat.ombor[i < 3 ? "ot" : "sigir"]);
  uyum.visible = !!holat.ombor.xashak && !zil.visible;
  // daraja oshgan sari hovli kengayadi
  if (devorDarajasi !== holat.daraja) {
    devorDarajasi = holat.daraja;
    const [g, n, j] = holat.hovli, d = Q();
    for (const [x1, z1, x2, z2] of [[g, n, 8.75, n], [g, j, 8.75, j], [g, n, g, j], [8.75, n, 8.75, -1.4], [8.75, 1.4, 8.75, j]]) {
      const e = Math.abs(x2 - x1) || .35, b = Math.abs(z2 - z1) || .35, x = (x1 + x2) / 2, z = (z1 + z2) / 2;
      d.qosh(quti(e, 1, b), "#d8c3a0", { x, y: .5, z }).qosh(quti(e + .12, .14, b + .12), "#a8452f", { x, y: 1.07, z });
    }
    sahna.remove(devorMesh); devorMesh = narsa(d, 0, 0, 0);
  }
};
