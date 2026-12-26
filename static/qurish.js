// QURISH: o‘yinchi binolarni yerga xohlagancha o‘zi joylaydi

function shakl(tur) {
  const q = Q();
  const uy = (e, h, b, devorRang, tomRang) => q.qosh(quti(e, h, b), devorRang, { y: h / 2 }).qosh(tom(e + .2, h * .6, b + .2), tomRang, { y: h }).qosh(quti(e * .25, h * .6, .08), "#3d2616", { y: h * .3, z: b / 2 });
  if (tur === "molxona") uy(3.2, 1.8, 2.2, "#8a5a35", "#5b5f63");
  if (tur === "tovuqxona") uy(1.7, 1.1, 1.3, "#c99a5b", "#8c3b2b");
  if (tur === "otxona") {
    q.qosh(quti(3.4, 1.8, .2), "#9a6a3c", { y: .9, z: -.9 }).qosh(quti(3.8, .2, 2.3), "#6e4a2a", { y: 1.9 });
    for (const x of [-1.6, 0, 1.6]) q.qosh(quti(.15, 1.8, .15), "#6b4022", { x, y: .9, z: .9 });
  }
  if (tur === "sori") {
    q.qosh(quti(2.2, .16, 1.8), "#a87b48", { y: .5 }).qosh(quti(1, .1, .7), "#6b4022", { y: .85 }).qosh(ustun(.08, .08, .3), "#6b4022", { y: .7 }).qosh(shar(.13), "#2f7fc1", { y: 1.02 });
    for (const x of [-1, 1]) for (const z of [-.8, .8]) q.qosh(quti(.14, .5, .14), "#6b4022", { x, y: .25, z });
  }
  if (tur === "daraxt") q.qosh(ustun(.12, .2, 1.3), "#6d4a2e", { y: .65 }).qosh(shar(.8), "#4f8a2c", { y: 1.8 });
  if (tur === "gul") for (let i = 0; i < 12; i++) {
    const x = (i % 4 - 1.5) * .3, z = (Math.floor(i / 4) - 1) * .3;
    q.qosh(ustun(.02, .02, .3, 5), "#3f7d2a", { x, y: .15, z }).qosh(shar(.09, 8), ["#ff5a7a", "#ffd23f", "#8a5ad9"][i % 3], { x, y: .34, z });
  }
  if (tur === "devor") q.qosh(quti(2, 1, .35), "#d8c3a0", { y: .5 }).qosh(quti(2.05, .14, .47), "#a8452f", { y: 1.07 });
  if (tur === "chiroq") q.qosh(ustun(.06, .08, 1.8), "#333333", { y: .9 }).qosh(shar(.22), "#ffe27a", { y: 1.9 });
  return q.mesh();
}

let qurTuri = null, qurBurish = 0, qurIzi = "", qurOchiq = false;
const qurilganlar = new THREE.Group(); sahna.add(qurilganlar);
const qurOyna = document.createElement("section"); qurOyna.id = "qurish"; qurOyna.hidden = true; document.body.append(qurOyna);
const qurTugma = document.createElement("button"); qurTugma.innerHTML = "🏗️<small>Qurish</small>"; el("joylar").append(qurTugma);
qurTugma.onclick = () => { qurOchiq = !qurOchiq; qurTuri = null; tanlov = null; qurChiz(); };

function qurChiz() {
  document.body.classList.toggle("qurish", qurOchiq);
  qurOyna.hidden = !qurOchiq; if (!qurOchiq || !holat) return;
  qurOyna.innerHTML = "<b>Tanlang, keyin yerga bosing</b>";
  const tugma = (matn, tur, bos) => {
    const b = document.createElement("button"); b.textContent = matn; if (tur && tur === qurTuri) b.className = "tanlov";
    b.onclick = bos || (() => { qurTuri = tur; tanlov = null; if (tur === "kochir") xabar("✋ Ko‘chiriladigan uyni bosing"); qurChiz(); }); qurOyna.append(b);
  };
  for (const [tur, [nomi, narx]] of Object.entries(holat.qurnarx)) tugma(`${nomi} (${narx})`, tur);
  tugma(`🔄 Burish: ${qurBurish * 90}°`, null, () => { qurBurish = (qurBurish + 1) % 4; qurChiz(); });
  tugma("✋ Ko‘chirish (bepul)", "kochir");
  tugma("❌ Olib tashlash", "buz");
  tugma("✅ Tayyor", null, () => { qurOchiq = false; qurTuri = null; qurChiz(); });
}

const BINO_MARKAZ = { uy: [-3, -11.6], ombor: [4.2, -11.8], tovuqxona: [-6.6, 11.5], molxona: [-11, 11], otxona: [-2, 12], sori: [6.6, 12.3] };
let tanlov = null;                       // ko‘chirish uchun tanlangan narsa
const belgiHalqa = new THREE.Mesh(new THREE.RingGeometry(2.6, 3, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd23f }));
belgiHalqa.visible = false; sahna.add(belgiHalqa);
async function kochirBosildi(p) {
  if (band || navbat.length) return xabar("Fermer ishini tugatsin, keyin ko‘chiring");
  if (tanlov) {
    const x = Math.round(p.x * 2) / 2, z = Math.round(p.z * 2) / 2;
    if (await sora("kochir", { ...tanlov, x, z })) { tovush("hosil"); xabar("✅ Ko‘chirildi"); tanlov = null; }
    return;
  }
  const hit = nur.intersectObjects([...Object.values(G), ...qurilganlar.children], true).find(h => h.object.visible);
  if (!hit) return xabar("Uy yoki qurilgan narsani bosing");
  let o = hit.object; while (o.parent !== sahna && o.parent !== qurilganlar) o = o.parent;
  const nom = Object.keys(G).find(n => G[n] === o);
  tanlov = nom ? { nom } : { i: qurilganlar.children.indexOf(o) };
  xabar("📍 Endi yangi joyni bosing");
}
// uydan dala eshigigacha yo‘lak: uy ko‘chsa, yo‘l ham uzayadi
const yolakGuruh = new THREE.Group(); sahna.add(yolakGuruh);
const yolakMat = new THREE.MeshLambertMaterial({ map: tuproqRasm });
function uyYolagi() {
  yolakGuruh.children.forEach(m => m.geometry.dispose()); yolakGuruh.clear();
  const eshikOldi = nuqtaJoy("uy", -3, -9.1), bosh = { x: -3, z: -6.2 };
  const tashqi = eshikOldi.z > -6.9 ? { x: -3, z: -7.8 } : bosh;   // uy yon yoki pastda bo‘lsa, aylanib boradi
  const nuqtalar = [bosh, tashqi, ...aylanYol(tashqi, eshikOldi)];
  for (let i = 1; i < nuqtalar.length; i++) {
    const a = nuqtalar[i - 1], b = nuqtalar[i], uz = Math.hypot(b.x - a.x, b.z - a.z); if (uz < .1) continue;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, uz + 1.4).rotateX(-Math.PI / 2), yolakMat);
    m.position.set((a.x + b.x) / 2, .025 + i * .002, (a.z + b.z) / 2); m.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); m.receiveShadow = true; yolakGuruh.add(m);
  }
}
uyYolagi();
const eskiDunyo6 = dunyoYur;
dunyoYur = function (dt, vaqt) {
  eskiDunyo6(dt, vaqt);
  belgiHalqa.visible = !!tanlov && qurOchiq;
  if (!belgiHalqa.visible) return;
  if (tanlov.nom) belgiHalqa.position.set(BINO_MARKAZ[tanlov.nom][0] + ox(tanlov.nom), .1, BINO_MARKAZ[tanlov.nom][1] + oz(tanlov.nom));
  else { const n = holat.qurilma[tanlov.i]; belgiHalqa.position.set(n.x, .1, n.z); }
};

const aslBosish = tuval.onpointerup;
tuval.onpointerup = async e => {
  const bosildi = qurOchiq && qurTuri && surildi <= 8 && holat && e.type === "pointerup";
  if (bosildi) surildi = 100;            // dala bosilmasin
  aslBosish(e);
  if (!bosildi) return;
  nur.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), kamera);
  const p = nur.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3());
  if (qurTuri === "kochir") return kochirBosildi(p || new THREE.Vector3());
  if (!p) return;
  const x = Math.round(p.x * 2) / 2, z = Math.round(p.z * 2) / 2;
  if (qurTuri !== "buz") { if (await sora("qur", { tur: qurTuri, x, z, b: qurBurish })) tovush("tanga"); return; }
  let eng = -1, masofa = 2;
  holat.qurilma.forEach((n, i) => { const d = Math.hypot(n.x - p.x, n.z - p.z); if (d < masofa) { masofa = d; eng = i; } });
  if (eng >= 0) await sora("buz", { i: eng });
};

const eskiPanel5 = panelniYangila;
panelniYangila = function () {
  eskiPanel5();
  let siljidi = false;
  for (const nom in G) {
    const [x, z] = (holat.joylashuv || {})[nom] || [0, 0];
    if (ox(nom) !== x || oz(nom) !== z) { G[nom].position.set(x, 0, z); siljidi = true; }
  }
  if (siljidi) uyYolagi();
  const izi = JSON.stringify(holat.qurilma || []);
  if (izi === qurIzi) return;
  qurIzi = izi; qurilganlar.clear();
  for (const n of holat.qurilma) { const m = shakl(n.tur); m.position.set(n.x, 0, n.z); m.rotation.y = n.b * Math.PI / 2; qurilganlar.add(m); }
};
sora("holat");
