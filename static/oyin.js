// O'YIN: tugmalar, server bilan gaplashish, kamera va asosiy sikl

const el = id => document.getElementById(id);
let holat = null, tanlangan = "sabzi", navbat = [], band = false;

// ---------- Server bilan gaplashish ----------
async function serverga(yol, malumot = {}) {
  if (window.DEMO) return window.DEMO(yol, malumot);
  const j = await fetch("/api/" + yol, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(malumot) });
  return j.json();
}
async function sora(yol, malumot) {
  try {
    const j = await serverga(yol, malumot), eski = holat;
    holat = j;
    j.dala.forEach((m, i) => kataklar[i].yangila(m));
    panelniYangila();
    if (j.xato) xabar(j.xato);
    else if (eski && j.daraja > eski.daraja) {
      const yangi = Object.values(j.ekinlar).find(e => e.daraja === j.daraja);
      xabar(`🎉 ${j.daraja}-daraja!` + (yangi ? ` ${yangi.nomi} ochildi` : "")); tovush("daraja");
    }
    return !j.xato;
  } catch (e) { xabar("Server javob bermayapti. app.py ishlayaptimi?"); return false; }
}

// ---------- Panel ----------
let xabarVaqti;
function xabar(matn) { el("xabar").textContent = matn; el("xabar").classList.add("korin"); clearTimeout(xabarVaqti); xabarVaqti = setTimeout(() => el("xabar").classList.remove("korin"), 3200); }
function panelniYangila() {
  el("tanga").textContent = holat.tanga;
  el("daraja").textContent = holat.daraja + "-daraja";
  el("tajriba").style.width = holat.tajriba % 50 * 2 + "%";
  const soni = Object.entries(holat.ombor).reduce((a, [n, s]) => a + (["qoy","tovuq","jooja","sigir","novvos","buqa","olma_d","anor_d","ishchi","ot","xashak","yer","traktor","shudgor","urug","kombayn"].includes(n) ? 0 : s), 0);
  el("sot").disabled = !soni || !!mashinaIshi;
  el("sot").textContent = soni ? `Sotish (${soni})` : "Sotish";
  if (!el("urug").children.length) for (const nom in holat.ekinlar) {
    const b = document.createElement("button"); b.className = "karta"; b.id = "k-" + nom;
    b.onclick = () => { tanlangan = nom; panelniYangila(); tovush("bos"); };
    el("urug").append(b);
  }
  for (const nom in holat.ekinlar) {
    const e = holat.ekinlar[nom], b = el("k-" + nom), yopiq = e.daraja > holat.daraja;
    b.innerHTML = `<span>${e.belgi}</span><b>${e.nomi}</b>${yopiq ? e.daraja + "-daraja" : e.urug + " tanga"}`;
    b.disabled = yopiq; b.classList.toggle("tanlangan", nom === tanlangan); b.setAttribute("aria-pressed", nom === tanlangan);
  }
}
el("sot").onclick = () => {
  const puli = holat.tanga;
  if (mashinaChaqir(async () => { if (await sora("sot")) { uchir(`+${holat.tanga - puli} tanga`, new THREE.Vector3(10.6, 2.6, 0)); sach(10.6, 1.8, 0, "#ffc928", 40, 1.6); tovush("tanga"); } })) { tovush("mashina"); el("sot").disabled = true; }
};

// ---------- Katakni bosish ----------
function katakBosildi(k) {
  if (navbat.includes(k) || (ish && ish.katak === k)) return;
  if (k.malumot && k.malumot.sugorilgan && !k.tayyor) { xabar("Hali o‘smoqda, biroz kuting 🌱"); return; }
  navbat.push(k); tovush("bos"); if (typeof baliqda !== "undefined" && baliqda) baliqStop = true; keyingiIsh();
}
function keyingiIsh() {
  if (band || !navbat.length) return;
  const k = navbat.shift();
  const turi = !k.malumot ? "ek" : k.tayyor ? "yig" : !k.malumot.sugorilgan ? "sugor" : null;
  if (!turi) return keyingiIsh();
  band = true;
  const ekin = tanlangan;
  fermerBuyruq(k, turi, async () => {
    const hosil = k.malumot && k.malumot.ekin;
    const boldi = await sora(turi, { katak: k.raqam, ekin });
    if (boldi && turi === "yig") { uchir(`+1 ${holat.ekinlar[hosil].belgi}`, new THREE.Vector3(k.x, 1.4, k.z)); sach(k.x, .7, k.z, "#ffd24a", 24, 1.2); tovush("hosil"); }
    band = false; keyingiIsh();
  });
}

// ---------- Kamera: surish = aylantirish, g'ildirak yoki ikki barmoq = yaqinlashtirish ----------
const kam = { burchak: -.55, tik: .58, uzoq: 21 };
const barmoqlar = new Map(); let surildi = 0, oraliq = 0;
const tuval = el("sahna"), nishon = new THREE.Vector3(.4, 0, -.6), nur = new THREE.Raycaster();
const chegara = (a, b, c) => Math.min(c, Math.max(b, a));
let urta = { x: 0, y: 0 };
function sur(dx, dy) {   // ko‘rinishni yon tomonga siljitish
  const k = kam.uzoq * .0022, s = Math.sin(kam.burchak), c = Math.cos(kam.burchak);
  nishon.x = chegara(nishon.x - (dx * c + dy * s) * k, -24, 36); nishon.z = chegara(nishon.z - (-dx * s + dy * c) * k, -24, 24);
}
function kameraniQoy() {
  const d = kam.uzoq * Math.max(1, 1.05 / kamera.aspect);
  kamera.position.set(nishon.x + Math.sin(kam.burchak) * Math.cos(kam.tik) * d, Math.sin(kam.tik) * d, nishon.z + Math.cos(kam.burchak) * Math.cos(kam.tik) * d);
  kamera.lookAt(nishon);
}
tuval.onpointerdown = e => { tuval.setPointerCapture(e.pointerId); if (!barmoqlar.size) surildi = 0; barmoqlar.set(e.pointerId, e); oraliq = 0; ovozniOch(); };
tuval.onpointermove = e => {
  const o = barmoqlar.get(e.pointerId); if (!o) return;
  if (barmoqlar.size === 1 && e.buttons === 2) { sur(e.clientX - o.clientX, e.clientY - o.clientY); surildi = 99; }
  else if (barmoqlar.size === 1) {
    surildi += Math.abs(e.clientX - o.clientX) + Math.abs(e.clientY - o.clientY);
    if (surildi > 8) { kam.burchak -= (e.clientX - o.clientX) * .006; kam.tik = chegara(kam.tik + (e.clientY - o.clientY) * .004, .3, 1.25); }
  }
  barmoqlar.set(e.pointerId, e);
  if (barmoqlar.size === 2) {
    const [a, b] = [...barmoqlar.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const mx = (a.clientX + b.clientX) / 2, my = (a.clientY + b.clientY) / 2;
    if (oraliq) { kam.uzoq = chegara(kam.uzoq * oraliq / d, 10, 58); sur(mx - urta.x, my - urta.y); }
    oraliq = d; urta = { x: mx, y: my }; surildi = 99;
  }
};
tuval.onpointerup = tuval.onpointercancel = e => {
  if (e.type === "pointerup" && surildi <= 8 && holat) {
    nur.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), kamera);
    const t = nur.intersectObjects(kataklar.map(k => k.tuproq))[0];
    if (t) katakBosildi(t.object.userData.katak);
  }
  barmoqlar.delete(e.pointerId); oraliq = 0;
};
tuval.addEventListener("contextmenu", e => e.preventDefault());
tuval.addEventListener("wheel", e => { e.preventDefault(); kam.uzoq = chegara(kam.uzoq * (1 + e.deltaY * .001), 10, 58); }, { passive: false });

// ---------- Dala ustidagi belgilar ----------
const v = new THREE.Vector3();
function ekranda(p) { v.copy(p).project(kamera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }
kataklar.forEach(k => { k.belgi = document.createElement("div"); k.belgi.className = "belgi"; el("belgilar").append(k.belgi); });
function belgilarniYangila() {
  for (const k of kataklar) {
    const m = k.malumot, tur = navbat.includes(k) ? "navbat" : !m ? "" : k.tayyor ? "tayyor" : m.sugorilgan ? "osish" : "suv";
    if (tur !== k.belgiTuri) { k.belgiTuri = tur; k.belgi.innerHTML = { "": "", navbat: "<div>⏳</div>", tayyor: `<div class="tayyor">${m ? holat.ekinlar[m.ekin].belgi : ""}</div>`, osish: '<div class="osish"><i></i></div>', suv: '<div class="suv">💧</div>' }[tur]; }
    if (!tur) continue;
    if (tur === "osish") k.belgi.querySelector("i").style.width = k.osish * 100 + "%";
    const [x, y] = ekranda(new THREE.Vector3(k.x, m && m.ekin === "makka" ? .5 + 1.7 * k.korinish : .5 + k.korinish, k.z));
    k.belgi.style.transform = `translate(${x}px,${y}px)`;
  }
}
function uchir(matn, joy) { const d = document.createElement("div"), [x, y] = ekranda(joy); d.className = "uchuvchi"; d.textContent = matn; d.style.left = chegara(x - 40, 8, innerWidth - 130) + "px"; d.style.top = y + "px"; el("belgilar").append(d); setTimeout(() => d.remove(), 1300); }

// ---------- Ovozlar (fayl kerak emas, brauzer o'zi yasaydi) ----------
let ovoz = null, jim = false;
function ovozniOch() { try { ovoz = ovoz || new (window.AudioContext || window.webkitAudioContext)(); if (ovoz.state === "suspended") ovoz.resume(); } catch (e) { jim = true; } }
function nota(hz, qachon, davom, tur = "sine", kuch = .12, oxirHz = hz) {
  const t = ovoz.currentTime + qachon, o = ovoz.createOscillator(), g = ovoz.createGain();
  o.type = tur; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(oxirHz, t + davom);
  g.gain.setValueAtTime(kuch, t); g.gain.exponentialRampToValueAtTime(.001, t + davom);
  o.connect(g).connect(ovoz.destination); o.start(t); o.stop(t + davom);
}
function tovush(tur) {
  if (jim || !ovoz) return;
  if (tur === "bos") nota(520, 0, .08, "triangle");
  else if (tur === "ek") nota(140, 0, .12, "triangle", .25, 60);
  else if (tur === "sugor") nota(tasodif(900, 1700), 0, .06, "sine", .025, 500);
  else if (tur === "yig") nota(300, 0, .09, "triangle", .1, 520);
  else if (tur === "hosil") [523, 659, 784].forEach((h, i) => nota(h, i * .08, .25));
  else if (tur === "tanga") [988, 1319, 1568].forEach((h, i) => nota(h, i * .09, .3, "triangle"));
  else if (tur === "daraja") [523, 659, 784, 1047].forEach((h, i) => nota(h, i * .13, .4, "triangle"));
  else if (tur === "mashina") nota(70, 0, 2, "sawtooth", .06, 45);
}
el("ovoz").onclick = () => { ovozniOch(); jim = !jim; el("ovoz").textContent = jim ? "🔇" : "🔊"; };

// ---------- Sifat: kompyuter sekin bo'lsa, o'yin o'zini yengillashtiradi ----------
let sifat = 0, kadrSoni = 0, sekundomer = 0;
function olcham() {
  chizuvchi.setPixelRatio(Math.min(devicePixelRatio, [2, 1.25, 1, .7][sifat]));
  chizuvchi.setSize(innerWidth, innerHeight, false);
  kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix();
}
addEventListener("resize", olcham);
function sifatniTekshir(dt) {
  kadrSoni++; sekundomer += dt;
  if (sekundomer < 3) return;
  if (kadrSoni / sekundomer < 28 && sifat < 3) {
    sifat++;
    otlar[0].count = [3200, 1500, 600, 0][sifat]; otlar[1].count = [2200, 1000, 400, 0][sifat];
    if (sifat === 1) { quyosh.shadow.mapSize.set(1024, 1024); if (quyosh.shadow.map) { quyosh.shadow.map.dispose(); quyosh.shadow.map = null; } }
    if (sifat === 2) quyosh.castShadow = false;
    olcham();
  }
  kadrSoni = sekundomer = 0;
}

// ---------- Asosiy sikl: sekundiga 60 marta ishlaydi ----------
let vaqt = 0, oldingi = 0;
function qadam(dt) {
  vaqt += dt;
  dunyoYur(dt, vaqt); fermerYur(dt, vaqt);
  if (holat) { kataklar.forEach(k => k.yur(dt, holat.ekinlar)); el("sot").disabled = !!mashinaIshi || !/\(/.test(el("sot").textContent); }
  kameraniQoy(); kamera.updateMatrixWorld();
  if (holat) belgilarniYangila();
}
function sikl(hozir) {
  requestAnimationFrame(sikl);
  if (window.TOXTA) return;
  const otgan = (hozir - oldingi) / 1000; oldingi = hozir;
  qadam(Math.min(.1, otgan)); if (otgan < 1) sifatniTekshir(otgan);
  chizuvchi.render(sahna, kamera);
}
olcham();
sora("holat").then(b => b && xabar("Urug‘ni tanlang va tuproqni bosing"));
setInterval(() => { if (!document.hidden && !band && !mashinaIshi) sora("holat"); }, 15000);   // server bilan soatni tenglashtiramiz
document.addEventListener("visibilitychange", () => { if (!document.hidden) sora("holat"); });
requestAnimationFrame(sikl);
