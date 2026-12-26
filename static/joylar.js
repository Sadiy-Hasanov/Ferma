// JOYLAR: hovuz, tegirmon, ombor, tovuqxona, molxona, qulflar va uyqu

const JOY = {
  maydon:    ["🚜", "Dala",   30.5, -11, 25, 17],
  bog:       ["🍎", "Bog‘",     -12.5, -3, 3, 5],            // belgi, nom, 3D o‘rni (x, z), qulf qutisi (eni, bo‘yi)
  ombor:     ["📦", "Ombor",     4.2, -11.8, 5, 5],
  hovuz:     ["🎣", "Hovuz",     -11, 3, 6.4, 7.6],
  tovuqxona: ["🐔", "Tovuq",     -6.6, 11.6, 3, 4],
  tegirmon:  ["🌀", "Tegirmon",  -11, -8.5, 3.6, 3.6],
  molxona:   ["🐄", "Molxona",   -11, 11.4, 6, 5.4],
  otxona:    ["🐎", "Otxona",    -2, 11.6, 5.2, 4.2]
};

// ---------- Tovuqxona va molxona binolari ----------
const uylar = new Qolip(), molUy = new Qolip();
uylar.qosh(quti(2.8, 1.6, 2.1), "#c99a5b", { x: -6.6, y: .8, z: 12.9 }).qosh(tom(3, 1, 2.3), "#8c3b2b", { x: -6.6, y: 1.6, z: 12.9 })
  .qosh(quti(.7, .9, .08), "#3d2616", { x: -6.6, y: .5, z: 11.83 })
  ;
molUy.qosh(quti(5.8, 2.8, 3), "#8a5a35", { x: -11, y: 1.4, z: 12.4 }).qosh(tom(6, 1.5, 3.3), "#5b5f63", { x: -11, y: 2.8, z: 12.3 })
  .qosh(quti(2, 2, .08), "#3d2616", { x: -11, y: 1, z: 10.87 });
for (let x = -13.6; x <= -8; x += 1.4) molUy.qosh(quti(.12, .8, .12), "#b08a5a", { x, y: .4, z: 8.8 });
molUy.qosh(quti(5.6, .1, .06), "#c29d6c", { x: -10.8, y: .6, z: 8.8 });
G.tovuqxona.add(uylar.mesh()); G.molxona.add(molUy.mesh());

function molYasa(rangi, shox) {
  const q = new Qolip().qosh(quti(.55, .55, 1.05), rangi, { y: .72 }).qosh(quti(.36, .38, .4), rangi, { y: 1.02, z: .65 })
    .qosh(quti(.28, .16, .1), "#e8b4a0", { y: .93, z: .89 });
  for (const x of [-.19, .19]) {
    for (const z of [-.38, .38]) q.qosh(quti(.13, .48, .13), "#3a2a20", { x, y: .24, z });
    q.qosh(new THREE.ConeGeometry(.05, shox, 6), "#efe6d2", { x: x * .8, y: 1.26, z: .62, rz: -x * 3 });
  }
  const m = q.mesh(); G.molxona.add(m); return m;
}
const mollar = [["sigir", "#f2ece0", .14], ["novvos", "#b5743c", .1], ["buqa", "#4a2c1c", .3]]
  .flatMap(([nom, r, shox]) => [0, 1].map(i => ({ nom, i, m: molYasa(r, shox) })));
const jojalar = Array.from({ length: 12 }, (_, i) => {
  const m = new Qolip().qosh(shar(.12), "#ffd93b", { y: .14, sz: 1.2 }).qosh(shar(.085), "#ffe56b", { y: .28, z: .1 })
    .qosh(new THREE.ConeGeometry(.03, .08, 5), "#e8861a", { y: .27, z: .2, rx: Math.PI / 2 }).qosh(shar(.016, 5), "#111111", { x: .05, y: .31, z: .16 }).qosh(shar(.016, 5), "#111111", { x: -.05, y: .31, z: .16 })
    .qosh(quti(.02, .08, .02), "#e8861a", { x: .05, y: .03 }).qosh(quti(.02, .08, .02), "#e8861a", { x: -.05, y: .03 }).mesh();
  m.position.set(-8 + i % 6 * .5, 0, 9.4 + Math.floor(i / 6) * .4); G.tovuqxona.add(m); return m;
});

tovuqlar.forEach(q => G.tovuqxona.add(q.t));

// Qulflangan joy ustida xira quti, har bir joy ustida yorliq
for (const [nom, j] of Object.entries(JOY)) {
  j.parda = new THREE.Mesh(quti(j[4], 6, j[5]), new THREE.MeshBasicMaterial({ color: 0x222833, transparent: true, opacity: .45, depthWrite: false }));
  j.parda.position.set(j[2], 3, j[3]); sahna.add(j.parda);
  j.yorliq = document.createElement("div"); j.yorliq.className = "belgi"; el("belgilar").append(j.yorliq);
  j.tugma = document.createElement("button"); j.tugma.onclick = () => { ochiq = ochiq === nom ? null : nom; oynaniChiz(); }; el("joylar").append(j.tugma);
}

// ---------- Panel ----------
let ochiq = null, olingan = 0;
const qoldi = a => Math.max(0, Math.ceil(a.qoldi - (Date.now() - olingan) / 1000));

async function buyruq(yol, m) { if (await sora(yol, m)) tovush(yol === "sot" ? "tanga" : "hosil"); }

function oynaniChiz() {
  const o = el("oyna"); o.hidden = !ochiq || !holat; if (o.hidden) return;
  const daraja = holat.joylar[ochiq], ombor = holat.ombor;
  o.innerHTML = `<h2>${JOY[ochiq][0]} ${JOY[ochiq][1]}</h2>`;
  const yoz = t => o.insertAdjacentHTML("beforeend", `<p>${t}</p>`);
  const tugma = (matn, bos, yopiq) => { const b = document.createElement("button"); b.textContent = matn; b.disabled = yopiq; b.onclick = bos; o.append(b); };
  if (holat.daraja < daraja) return yoz(`🔒 ${daraja}-darajada ochiladi. Ekin eking va hosil yig‘ing.`);
  if (ochiq === "ombor") {
    const bor = Object.entries(ombor);
    if (!bor.length) yoz("Ombor bo‘sh. Hosil yig‘ing yoki baliq tuting.");
    for (const [n, s] of bor.filter(x => !x[0].endsWith("_d") && !["ishchi", "xashak", "yer", "traktor", "shudgor", "urug", "kombayn"].includes(x[0]))) { const [nomi, narx, belgi] = holat.mahsulot[n]; tugma(`${belgi} ${nomi} × ${s}: bittasini sotish (+${narx})`, () => buyruq("sot", { mahsulot: n })); }
    return;
  }
  if (ochiq === "tovuqxona") yoz(`🐔 ${ombor.tovuq || 0}  🐥 ${ombor.jooja || 0}  🥚 ${ombor.tuxum || 0}. Har tovuq 1 daqiqada tuxum qo‘yadi, 30 soniyada jo‘ja ochiladi. Sotish omborda.`);
  if (ochiq === "molxona") yoz(`🐄 ${ombor.sigir || 0}  🐂 ${ombor.novvos || 0}  🐃 ${ombor.buqa || 0}  🐑 ${ombor.qoy || 0}  🥛 ${ombor.sut || 0}. Sotish omborda.`);
  for (const [n, a] of Object.entries(holat.amallar)) {
    if (a.joy !== ochiq) continue;
    const s = a.qoldi === null ? null : qoldi(a);
    const matn = s === null ? a.nomi + (a.narx ? ` (${a.narx} tanga)` : "") + (a.toSiq ? `. ${a.toSiq}` : "") : s ? `⏳ ${a.nomi}: ${s} s` : `✅ ${a.nomi}: olish`;
    tugma(matn, () => buyruq("amal", { nom: n }), s === null ? !!a.toSiq : s > 0 && !(n === "baliq" && !baliqda));
  }
}

const eskiPanel = panelniYangila;
panelniYangila = function () {
  eskiPanel(); olingan = Date.now();
  const ombor = holat.ombor;
  for (const [nom, j] of Object.entries(JOY)) {
    const yopiq = holat.daraja < holat.joylar[nom];
    j.parda.visible = yopiq; j.tugma.className = yopiq ? "qulf" : "";
    j.tugma.innerHTML = `${yopiq ? "🔒" : j[0]}<small>${yopiq ? holat.joylar[nom] + "-daraja" : j[1]}</small>`;
    j.yorliq.innerHTML = `<div style="font-size:22px">${yopiq ? "🔒" : j[0]}</div>`;
  }
  tovuqlar.forEach((q, i) => q.t.visible = i < (ombor.tovuq || 0));
  jojalar.forEach((t, i) => t.visible = i < (ombor.jooja || 0));
  mollar.forEach(x => x.m.visible = x.i < (ombor[x.nom] || 0));
  mollar.filter(x => x.m.visible).forEach((x, i) => x.m.position.set(-13 + i * 1.15, 0, 9.8));
  oynaniChiz();
};
setInterval(oynaniChiz, 1000);

// ---------- Uyqu: kechqurun uyga kirib, tongda turamiz ----------
let uxlayapti = false;
const kutish = ms => new Promise(r => setTimeout(r, ms));
el("uxla").onclick = async () => {
  if (band || navbat.length) return xabar("Avval ishni tugating");
  uxlayapti = band = true; ochiq = null; oynaniChiz();
  const z = fermer.position.z;
  yol = [{ x: -2.9, z }, { x: -2.9, z: -5.8 }, { x: -3, z: -6.8 }, { x: -3, z: -9.3 }];
  while (yol.length) await kutish(100);
  fermer.visible = false; el("parda").classList.add("yopiq");
  await kutish(2000);
  await sora("uxla"); kunVaqti = .02; fermer.position.set(0, 0, 1.45); fermer.visible = true;
  el("parda").classList.remove("yopiq"); uxlayapti = band = false;
  xabar("🌅 Xayrli tong! Uyqu paytida ishlar tezlashdi.");
};

const eskiDunyo = dunyoYur;
dunyoYur = function (dt, vaqt) {
  eskiDunyo(dt, vaqt);
  el("uxla").hidden = uxlayapti || kunVaqti < .66;
  for (const j of Object.values(JOY)) {
    const nom = Object.keys(JOY).find(n => JOY[n] === j), sx = G[nom] ? ox(nom) : 0, sz = G[nom] ? oz(nom) : 0;
    j.parda.position.set(j[2] + sx, 3, j[3] + sz);
    const [x, y] = ekranda(new THREE.Vector3(j[2] + sx, 3.6, j[3] + sz));
    j.yorliq.style.transform = `translate(${x}px,${y}px)`;
  }
};
