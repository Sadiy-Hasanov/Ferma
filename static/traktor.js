// TRAKTOR: sotib olinadigan dala, haydash, ekish va o‘rim

const BOLAK = i => 20 + i * 3;                       // i-bo‘lak markazi (x)
const UZUN = 8;                                        // dalaning yarim uzunligi
const TRJOY = { x: 15.6, z: -8 }, KOJOY = { x: 15.8, z: -15.5 };   // texnika yo‘ldan chetda turadi
const bolaklar = [0, 1, 2, 3, 4, 5, 6, 7].map(i => {
  const g = new THREE.Group(), tuproq = new THREE.Mesh(quti(2.9, .08, 2 * UZUN), new THREE.MeshLambertMaterial({ color: "#b79a62" }));
  tuproq.position.set(BOLAK(i), .06, -11); g.add(tuproq);
  const egat = Q(), ekin = Q();
  for (let x = -1; x <= 1; x += .5) {
    if (x === 0) continue;            // o‘rtada ariq
    egat.qosh(quti(.18, .08, 2 * UZUN - .2), "#5a3a20", { x, y: .12 });
    for (let z = -UZUN + .4; z <= UZUN - .4; z += .7) ekin.qosh(ustun(.02, .02, .6, 4), "#8fae3a", { x, y: .4, z }).qosh(shar(.09, 5), "#f2c84b", { x, y: .72, z, sy: 1.7 });
  }
  const e = narsa(egat, BOLAK(i), 0, -11), k = narsa(ekin, BOLAK(i), 0, -11);
  sahna.add(g); return { g, tuproq, egat: e, ekin: k };
});
// ---------- Ariqlar: bosh ariqdan har bo‘lakning o‘rtasidagi ariqqa suv boradi ----------
const SUV_BOSHI = 18.1;
const suvMat = new THREE.MeshPhongMaterial({ color: rang("#3fa9e0"), shininess: 120, emissive: rang("#0c3a55") });
function ariqYasa(uzun, eksa) {   // eksa boshidan +yo‘nalishda 1 birlik, keyin cho‘ziladi
  const g = new THREE.Group(), x = eksa === "x";
  const bolak = (eni, baland, siljish, y, mat) => {
    const geo = quti(x ? 1 : eni, baland, x ? eni : 1).translate(x ? .5 : siljish, y, x ? siljish : .5);
    const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; g.add(m); return m;
  };
  const loy = new THREE.MeshLambertMaterial({ color: rang("#6b4a2e") }), nam = new THREE.MeshLambertMaterial({ color: rang("#4a3220") });
  bolak(.36, .04, 0, .11, nam); bolak(.1, .12, -.23, .15, loy); bolak(.1, .12, .23, .15, loy);
  g.userData.suv = bolak(.34, .03, 0, .15, suvMat); sahna.add(g); return g;
}
const boshAriq = ariqYasa(1, "x"), qisqa = ariqYasa(1, "z"), ariqlar = [0, 1, 2, 3, 4, 5, 6, 7].map(i => ariqYasa(1, "z"));
const toson = narsa(Q().qosh(quti(.1, .45, .5), "#8a5a35", {}), SUV_BOSHI, .3, 0);   // suv to‘sig‘i
let suvOchiq = false, suvYol = 0;
function ariqniYangila(dt, n, uz, oqyapti) {
  const bor = n > 0, zBosh = -11 + UZUN * uz + .35, boshUzun = bor ? BOLAK(n - 1) + .2 - 13.6 : 0, boyi = 2 * UZUN * uz + .35;
  suvYol = oqyapti ? Math.min(boshUzun + boyi, suvYol + dt * 9) : Math.max(0, suvYol - dt * 9);
  const qoy = (g, x, z, uzun, suv, eksa) => {
    g.visible = bor; g.position.set(x, 0, z);
    g.children.forEach(m => m.scale[eksa] = uzun);
    const s = Math.min(uzun, Math.max(0, suv)); g.userData.suv.visible = s > .01; g.userData.suv.scale[eksa] = Math.max(.001, s);
  };
  qoy(qisqa, 13.75, Math.min(zBosh, -5.2), Math.abs(zBosh + 5.2), suvYol > 0 ? 20 : 0, "z");          // idishdan bosh ariqqacha
  qisqa.visible = bor && Math.abs(-5.2 - zBosh) > .2;
  qoy(boshAriq, 13.6, zBosh, boshUzun, suvYol, "x");
  ariqlar.forEach((g, i) => {
    // suv shimolga qarab oqadi
    qoy(g, BOLAK(i), zBosh, -boyi, 0, "z");
    g.visible = i < n;
    const s = Math.min(boyi, Math.max(0, suvYol - (BOLAK(i) - 13.6)));
    g.userData.suv.visible = s > .01; g.userData.suv.scale.z = -Math.max(.001, s);
    g.userData.suv.material.side = THREE.DoubleSide;
  });
  toson.visible = bor; toson.position.set(SUV_BOSHI, oqyapti ? .75 : .3, zBosh);
  if (oqyapti && bor && Math.random() < .25) sach(SUV_BOSHI + .15, .3, zBosh, "#8fd0f0", 2, .25);
}

// shaffof oyna va protektorli g‘ildirak
const shisha = new THREE.MeshLambertMaterial({ color: "#a9dcef", transparent: true, opacity: .35, depthWrite: false });
function kabina(m, eni, past, baland, z1, z2) {
  const o = new THREE.Mesh(quti(eni, baland - past, z2 - z1), shisha); o.position.set(0, (past + baland) / 2, (z1 + z2) / 2); m.add(o);
}
function gildirakQosh(q, x, r, z, eni, disk) {
  const s = Math.sign(x), rz = Math.PI / 2;
  q.qosh(ustun(r, r, eni, 22), "#1b1b1d", { x, y: r, z, rz }).qosh(ustun(r * .58, r * .58, eni + .03, 18), disk, { x, y: r, z, rz })
    .qosh(ustun(r * .2, r * .2, eni + .12, 10), "#33363a", { x, y: r, z, rz });
  for (let i = 0; i < 6; i++) q.qosh(shar(r * .045, 6), "#33363a", { x: x + s * (eni / 2 + .03), y: r + Math.cos(i * 1.05) * r * .36, z: z + Math.sin(i * 1.05) * r * .36 });
  for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; q.qosh(quti(eni * 1.06, .07, r * .14), "#101012", { x, y: r + Math.cos(a) * r, z: z + Math.sin(a) * r, rx: a }); }
}
const tq = Q(), KOK = "#1668d6", QORA = "#1f2125";
tq.qosh(quti(.75, .34, 2.1), QORA, { y: .65, z: .35 }).qosh(quti(.74, .42, 1.15), KOK, { y: 1.02, z: .98 }).qosh(quti(.66, .12, 1.05), KOK, { y: 1.27, z: .93, rx: .07 })
  .qosh(quti(.62, .44, .06), QORA, { y: 1, z: 1.58 }).qosh(quti(.76, .08, .6), "#e8edf2", { y: 1.05, z: .9 })
  .qosh(quti(.55, .24, .3), QORA, { y: .58, z: 1.68 }).qosh(quti(1.05, .12, 1.15), QORA, { y: .95, z: -.28 })
  .qosh(quti(1.22, .14, 1.3), KOK, { y: 2.62, z: -.2 }).qosh(quti(1.1, .08, 1.15), KOK, { y: 2.72, z: -.2 })
  .qosh(ustun(.08, .09, .16), "#ff9a1f", { x: -.5, y: 2.84, z: -.65 }).qosh(ustun(.06, .06, 1.3), QORA, { x: .48, y: 1.75, z: .45 })
  .qosh(quti(.42, .1, .4), QORA, { y: 1.12, z: -.5 }).qosh(quti(.42, .5, .1), QORA, { y: 1.38, z: -.72 }).qosh(new THREE.TorusGeometry(.17, .03, 6, 16), QORA, { y: 1.5, z: .12, rx: 1 });
for (const x of [-.55, .55]) {
  for (const z of [-.8, .36]) tq.qosh(quti(.07, 1.6, .07), QORA, { x, y: 1.8, z });
  tq.qosh(quti(.2, .14, .04), "#fffbe0", { x: x * .35, y: 1.12, z: 1.62 }).qosh(quti(.16, .08, .06), "#fffbe0", { x: x * .8, y: 2.62, z: .47 })
    .qosh(quti(.24, .05, .4), "#555a60", { x: x * 1.15, y: .55, z: .15 }).qosh(quti(.05, .28, .16), QORA, { x: x * 1.45, y: 1.9, z: .45 });
}
for (const s of [-1, 1]) {
  gildirakQosh(tq, s * .88, .76, -.55, .42, "#d5d9dd"); gildirakQosh(tq, s * .72, .46, 1.15, .28, "#d5d9dd");
  for (const a of [-1.1, -.55, 0, .55, 1.1]) tq.qosh(quti(.46, .09, .5), QORA, { x: s * .86, y: .76 + Math.cos(a) * .88, z: -.55 + Math.sin(a) * .88, rx: a });
  tq.qosh(quti(.34, .07, .5), QORA, { x: s * .7, y: 1.02, z: 1.15 }).qosh(quti(.08, .08, .8), QORA, { x: s * .38, y: .55, z: -1.3 });
}
// orqadagi yer haydagich: rama, tishlar va disklar
tq.qosh(quti(2.3, .12, .14), "#c8322a", { y: .62, z: -1.7 }).qosh(quti(2.3, .12, .14), "#c8322a", { y: .55, z: -2.15 });
for (let i = -3; i <= 3; i++) tq.qosh(quti(.08, .5, .1), "#c8322a", { x: i * .34, y: .4, z: -1.72, rx: .35 }).qosh(new THREE.ConeGeometry(.09, .25, 6), "#8d959c", { x: i * .34, y: .14, z: -1.62, rx: Math.PI })
  .qosh(ustun(.24, .24, .04, 14), "#8d959c", { x: i * .34, y: .24, z: -2.15, rz: Math.PI / 2, ry: .35 });
const traktor = narsa(tq, TRJOY.x, 0, TRJOY.z); kabina(traktor, 1.12, 1.05, 2.55, -.78, .34);
let haydov = false, otilgan = 0;

// ketmon, shlang va kombayn
const ketmon = Q().qosh(ustun(.03, .03, 1.2, 6), "#7a5228", { y: .55 }).qosh(quti(.32, .06, .22), "#777f86", { y: 1.15, z: .08 }).mesh();
ketmon.position.set(0, .9, .45); ketmon.visible = false; fermer.add(ketmon);
narsa(Q().qosh(ustun(.55, .55, 1, 16), "#2f7fc1", { y: .5 }).qosh(ustun(.6, .6, .1, 16), "#1d5a8c", { y: 1.02 }), 13.5, 0, -5);
const kq = Q(), YASHIL = "#a9c927", OQ = "#eef0ec";
kq.qosh(quti(1.25, .4, 2.6), "#3a3d40", { y: .85, z: -.45 }).qosh(quti(1.45, .85, 1.5), YASHIL, { y: 1.45, z: -1 }).qosh(quti(1.35, .35, 1.3), OQ, { y: 2.02, z: -.95 })
  .qosh(quti(1.47, .12, 1.52), "#565a5e", { y: 1.02, z: -1 }).qosh(quti(1.2, .15, 1.15), YASHIL, { y: 1.45, z: .35 })
  .qosh(quti(1.3, .16, 1.25), OQ, { y: 3, z: .35 }).qosh(quti(1.34, .07, 1.29), "#222528", { y: 2.9, z: .35 }).qosh(quti(.4, .1, .4), "#222528", { y: 1.65, z: .15 }).qosh(quti(.4, .5, .1), "#222528", { y: 1.9, z: -.05 });
for (const x of [-.6, .6]) {
  for (const z of [-.18, .88]) kq.qosh(quti(.07, 1.4, .07), "#222528", { x, y: 2.2, z });
  kq.qosh(ustun(.07, .08, .14), "#ff9a1f", { x, y: 3.15, z: .85 }).qosh(quti(.06, .34, .18), "#222528", { x: x * 1.35, y: 2.35, z: .95 });
}
for (let i = 0; i < 4; i++) kq.qosh(quti(.35, .05, .18), "#9aa0a6", { x: -.85, y: .45 + i * .3, z: -.05 - i * .07 });
kq.qosh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 2, -1.45], [0, 2.95, -1.55], [0, 3.4, -.9], [0, 3.25, -.25], [.0, 2.95, .05]].map(p => new THREE.Vector3(p[0] + .45, p[1], p[2] - .35))), 24, .15, 8), OQ, {});
for (const s of [-1, 1]) { gildirakQosh(kq, s * .9, .8, .35, .46, "#e8501e"); gildirakQosh(kq, s * .8, .52, -1.4, .32, "#e8501e"); }
// keng o‘rgich: rama va uchli ajratgichlar
kq.qosh(quti(3.5, .22, .22), YASHIL, { y: .45, z: 1.35 }).qosh(quti(3.4, .05, .05), OQ, { y: .85, z: 1.55 });
for (let i = -2; i <= 2; i++) kq.qosh(new THREE.ConeGeometry(.13, .75, 8), YASHIL, { x: i * .86, y: .24, z: 2.25, rx: Math.PI / 2 });
const kombayn = narsa(kq, KOJOY.x, 0, KOJOY.z); kabina(kombayn, 1.2, 1.5, 2.9, -.16, .86);
const disklar = [-1.29, -.43, .43, 1.29].map(x => {
  const d = Q().qosh(ustun(.4, .4, .08, 20), YASHIL, {}).qosh(ustun(.14, .2, .18, 10), OQ, { y: .1 });
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; d.qosh(new THREE.ConeGeometry(.05, .18, 4), "#6f7a1d", { x: Math.sin(a) * .44, z: Math.cos(a) * .44, rx: Math.PI / 2, ry: a }); }
  const m = d.mesh(); m.position.set(x, .3, 1.8); kombayn.add(m); return m;
});
const uzunlik = () => (holat.ombor.yer || 0) < 3 ? .6 : 1;       // kichik dala qisqaroq
let usul = "";

async function traktorIshi(nom, keyin) {
  const n = holat.ombor.yer || 0, qolda = n < 3, orish = nom === "ekish" && holat.amallar.ekish.qoldi !== null;
  const kom = orish && !qolda, shl = nom === "ekish" && !orish;   // shlang: sug‘orish, kombayn: katta dala o‘rimi
  usul = nom; otilgan = 0; haydov = true; tovush("mashina");
  const rangi = { haydash: "#6b4022", urug: "#f2c84b", suv: "#6fc4f5", ekish: "#f2c84b" };
  await yurib([{ x: 2.9, z: fermer.position.z }, { x: 2.9, z: 0 }, { x: 9.4, z: 0 }, { x: 13, z: -4.6 }]);
  // bitta bo‘lak bo‘ylab o‘tish: har qadamda ishni ko‘rsatadi
  const otish = async (turi, piyoda, mashinada) => {
    for (let i = 0; i < n; i++) {
      const a = -11 + UZUN * uzunlik(), b = -11 - UZUN * uzunlik(), boshi = i % 2 ? b : a, oxiri = i % 2 ? a : b;
      await yurib([{ x: BOLAK(i), z: boshi }]);
      for (let q = 1; q <= 5; q++) {
        await yurib([{ x: BOLAK(i), z: boshi + (oxiri - boshi) * q / 5 }]);
        sach(BOLAK(i), .5, fermer.position.z, rangi[turi], mashinada ? 14 : 8, 1);
        if (piyoda) await kutish(500);
      }
      otilgan = i + 1;
    }
  };
  if (kom) {
    await yurib([KOJOY]); usul = "orim"; poza = "haydov"; TEZLIK = 6; await otish("ekish", false, true);
    await keyin(); await yurib([KOJOY]);
  } else if (shl) {                  // ariqning boshiga borib, suvni qo‘yib yuboradi
    const zBosh = -11 + UZUN * uzunlik() + .35;
    await yurib([{ x: 13.2, z: zBosh + 1 }, { x: SUV_BOSHI, z: zBosh + .7 }]);
    fermer.rotation.y = Math.PI; poza = "ayl"; await kutish(900);
    suvOchiq = true; xabar("💧 Suv ariqqa qo‘yib yuborildi"); await keyin();
    await kutish(4500); poza = ""; await yurib([{ x: 13.2, z: zBosh + 1 }, { x: 13, z: -4.6 }]); suvOchiq = false;
  } else if (qolda) {
    poza = "ayl"; ketmon.visible = nom === "haydash"; await otish(nom, true, false); await keyin();
  } else {
    await yurib([TRJOY]); usul = nom === "haydash" ? "haydash" : "urug"; poza = "haydov"; TEZLIK = 8; await otish(nom, false, true);
    await keyin(); await yurib([TRJOY]);
  }
  haydov = false; usul = poza = ""; TEZLIK = 5; otilgan = 0; ketmon.visible = false; fermer.position.y = 0;
  await yurib([{ x: 9.4, z: 0 }, { x: 2.9, z: 0 }, { x: 2.9, z: 1.45 }, { x: 0, z: 1.45 }]);
}
const eskiBuyruq3 = buyruq;
buyruq = async function (yolNomi, m) {
  const nom = yolNomi === "amal" && m.nom;
  if (["ol_yer", "ol_traktor", "ol_kombayn"].includes(nom)) { if (await sora(yolNomi, m)) { tovush("tanga"); xabar(nom === "ol_yer" ? "🟫 Dala kattalashdi!" : "🚜 Texnika sizniki!"); } return; }
  if (!["haydash", "urug", "ekish"].includes(nom)) return eskiBuyruq3(yolNomi, m);
  const a = holat.amallar[nom];
  if (a.qoldi === null && a.toSiq) return xabar(a.toSiq);
  if (a.qoldi !== null && qoldi(a) > 0) return;
  if (nom === "ekish" && a.qoldi !== null && holat.ombor.yer >= 3 && !holat.ombor.kombayn) return xabar("Katta dalaga kombayn kerak");
  await sahnaKorsat("dala", () => traktorIshi(nom, async () => { if (await amal(nom)) tovush("hosil"); }));
};

const eskiHaydov = fermerYur;
fermerYur = function (dt, vaqt) {
  eskiHaydov(dt, vaqt);
  if (poza !== "haydov") return;
  fermer.position.y = .6; chapOyoq.rotation.x = ongOyoq.rotation.x = -1.4; chapQol.rotation.x = ongQol.rotation.x = -1.1;
};
const eskiKamera2 = kameraniQoy;
kameraniQoy = function () {
  if (!haydov) return eskiKamera2();
  const d = Math.max(1, 1.2 / kamera.aspect);
  const oxiri = BOLAK(Math.max(1, holat.ombor.yer || 1) - 1) + 1.5, cx = (13.5 + oxiri) / 2, k = Math.max(1, (oxiri - 13.5) / 14);
  kamera.position.set(cx, 19 * d * k, -11 + 17 * d * k); kamera.lookAt(cx, 0, -10);
};
const eskiDunyo4 = dunyoYur;
dunyoYur = function (dt, vaqt) {
  eskiDunyo4(dt, vaqt);
  const p = fermer.position, traktorda = usul === "haydash" && poza === "haydov" || usul === "urug" && poza === "haydov", kombaynda = usul === "orim";
  traktor.position.set(TRJOY.x, 0, TRJOY.z); kombayn.position.set(KOJOY.x, 0, KOJOY.z); traktor.rotation.y = kombayn.rotation.y = 0;
  if (traktorda || kombaynda) { const t = kombaynda ? kombayn : traktor; t.position.set(p.x, 0, p.z); t.rotation.y = fermer.rotation.y; if (kombaynda) p.y = 1.1; }
  if (kombaynda) disklar.forEach((d, i) => d.rotation.y = vaqt * (i < 2 ? 7 : -7));
  if (ketmon.visible) ketmon.rotation.x = .9 + Math.sin(vaqt * 8) * .7;
  if (!holat) return;
  const a = holat.amallar.ekish, osyapti = a.qoldi !== null, haydalgan = !!holat.ombor.shudgor, sepilgan = !!holat.ombor.urug;
  traktor.visible = !!holat.ombor.traktor; kombayn.visible = !!holat.ombor.kombayn;
  ariqniYangila(dt, holat.ombor.yer || 0, uzunlik(), suvOchiq || osyapti);
  bolaklar.forEach((b, i) => {
    const bor = i < (holat.ombor.yer || 0), otdi = i < otilgan, uz = uzunlik();
    const qora = haydalgan || sepilgan || osyapti || (usul === "haydash" && otdi);
    b.g.visible = bor; b.tuproq.scale.z = b.egat.scale.z = b.ekin.scale.z = uz;
    b.egat.position.z = b.ekin.position.z = b.tuproq.position.z = -11;
    b.egat.visible = bor && qora;
    b.tuproq.material.color.set(!qora ? "#b79a62" : osyapti ? "#6e4628" : "#8a5a35");
    const orildi = usul === "orim" && otdi;
    b.ekin.visible = bor && !orildi && (osyapti || sepilgan || (usul === "urug" && otdi));
    b.ekin.scale.y = osyapti ? Math.max(.2, 1 - qoldi(a) / 45) : .12;
  });
};
