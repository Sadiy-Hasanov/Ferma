// YANGILIKLAR: devor va darvoza, uyqu, hosil va tuxum tashish, sotuv, ishchi

// ---------- Fermer yeri: devor va darvoza ----------
const devor = Q();
function devorQoy(x1, z1, x2, z2) {
  const eni = Math.abs(x2 - x1) || .35, boyi = Math.abs(z2 - z1) || .35, x = (x1 + x2) / 2, z = (z1 + z2) / 2;
  devor.qosh(quti(eni, 1, boyi), "#d8c3a0", { x, y: .5, z }).qosh(quti(eni + .12, .14, boyi + .12), "#a8452f", { x, y: 1.07, z });
}
devorQoy(-14, -14, 8.75, -14); devorQoy(-14, 14, 8.75, 14); devorQoy(-14, -14, -14, 14);
devorQoy(8.75, -14, 8.75, -1.4); devorQoy(8.75, 1.4, 8.75, 14);
let devorMesh = narsa(devor, 0, 0, 0);
const darvoza = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(8.75, 0, s * 1.4); g.add(Q().qosh(quti(.16, 1.3, 1.4), "#6b4022", { y: .65, z: -s * .7 }).mesh()); g.userData.s = s; sahna.add(g); return g; });
const qulf = narsa(Q().qosh(quti(.3, .32, .34), "#ffc928", { y: .7 }).qosh(new THREE.TorusGeometry(.13, .035, 6, 14), "#c9ccd0", { y: .88, ry: Math.PI / 2 }), 8.6, 0, 0);
let yopiq = false; qulf.visible = false;
async function darvozagaBor(yop) {
  await bor_("dala");
  await yurib([{ x: 2.9, z: fermer.position.z }, { x: 2.9, z: 0 }, { x: 8, z: 0 }]);
  fermer.rotation.y = Math.PI / 2; poza = "ayl";
  if (yop) { yopiq = true; await kutish(1000); qulf.visible = true; } else { qulf.visible = false; await kutish(600); yopiq = false; await kutish(900); }
  poza = ""; tovush("yig"); xabar(yop ? "🔒 Darvoza qulflandi" : "🔓 Darvoza ochildi");
}

// ---------- Uyqu ----------
el("uxla").onclick = () => sahnaKorsat("dala", async () => {
  uxlayapti = true; const parda = el("parda");
  await darvozagaBor(true);
  turgan = "bog"; await yurib([bekat("uy")]); turgan = "uy";
  parda.classList.add("yopiq"); await kutish(1100);
  const Y = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0), bur = (o, a) => new THREE.Quaternion().setFromAxisAngle(o, a);
  xona = true; poza = "yot"; korpalar.forEach(k => k.visible = true); document.body.classList.add("uyqu");
  const yotish = bur(Y, Math.PI / 2).multiply(bur(X, -Math.PI / 2));   // chalqancha
  fermer.quaternion.copy(yotish); fermer.position.set(-1.5, 30.82, .46);
  oilaYotadi(yotish);
  parda.classList.remove("yopiq"); xabar("😴 Xurr… pish…");
  for (let i = 0; i < 10; i++) { uchir("💤", new THREE.Vector3(-2.8, 31.7, 0)); await kutish(600); }
  parda.classList.add("yopiq"); await kutish(1100);
  await sora("uxla"); xona = false; korpalar.forEach(k => k.visible = false); oilaTuradi(); poza = ""; document.body.classList.remove("uyqu");
  kunVaqti = .02; fermer.rotation.set(0, 0, 0); fermer.position.set(bekat("uy").x, 0, bekat("uy").z);
  parda.classList.remove("yopiq"); xabar("🌅 Xayrli tong!");
  await bor_("dala"); await darvozagaBor(false);
  await yurib([{ x: 2.9, z: 0 }, { x: 2.9, z: 1.45 }, { x: 0, z: 1.45 }]); uxlayapti = false;
});
const eskiPoza = fermerYur;
fermerYur = function (dt, vaqt) {
  eskiPoza(dt, vaqt);
  if (poza !== "yot") return;
  fermer.position.y = 30.82 + Math.sin(vaqt * 2) * .012;   // nafas oladi
  chapOyoq.rotation.x = ongOyoq.rotation.x = 0; chapQol.rotation.x = ongQol.rotation.x = -.1;
};

// ---------- Hosilni yelkada omborga tashish ----------
const bogcha = Q();
for (let i = 0; i < 9; i++) bogcha.qosh(ustun(.03, .03, .8, 5), "#d9a520", { x: (i % 3 - 1) * .09, z: (Math.floor(i / 3) - 1) * .09, rz: (i % 3 - 1) * .15 }).qosh(shar(.07, 6), "#f2c84b", { x: (i % 3 - 1) * .15, y: .45, z: (Math.floor(i / 3) - 1) * .09, sy: 1.8 });
const orqa = bogcha.mesh(); orqa.position.set(0, 1.35, -.33); orqa.visible = false; fermer.add(orqa);
const quticha = Q().qosh(quti(.55, .4, .45), "#c79a5e").mesh(); quticha.position.set(0, 1.15, .5); quticha.visible = false; fermer.add(quticha);
async function omborgaKir() {     // eshikni ochib kiradi, joylaydi, chiqadi
  eshikOchiq = true; await kutish(700); await yurib([nuqtaJoy("ombor", 4.2, -10.4)]);
  orqa.visible = quticha.visible = false; tovush("tanga"); await kutish(500);
  await yurib([nuqtaJoy("ombor", 4.2, -8.4)]); eshikOchiq = false;
}
let orqaYuk = 0;
const eskiSora = sora;
sora = async function (yolNomi, m) {
  const ok = await eskiSora(yolNomi, m);
  if (ok && yolNomi === "yig") { orqaYuk++; orqa.visible = true; orqa.scale.setScalar(Math.min(1.5, .7 + orqaYuk * .1)); }
  return ok;
};
setInterval(() => {
  if (orqaYuk && !band && !navbat.length) { orqaYuk = 0; sahnaKorsat("ombor", omborgaKir); }
}, 2500);

// ---------- Tuxum: uyada yig‘iladi, eshik ochib olinadi ----------
G.tovuqxona.add(narsa(Q().qosh(ustun(.55, .45, .18, 14), "#d9b45a", { y: .09 }), -5.2, 0, 11));
const tuxumlar = [0, 1, 2, 3, 4, 5].map(i => narsa(Q().qosh(shar(.11, 8), "#fff6e6", { sy: 1.3 }), -5.2 + Math.cos(i) * .25, .28, 11 + Math.sin(i) * .25));
tuxumlar.forEach(m => G.tovuqxona.add(m));
const katakEshik = new THREE.Group(); katakEshik.position.set(-6.95, 0, 11.78);
katakEshik.add(Q().qosh(quti(.64, .85, .06), "#8a5a35", { x: .32, y: .5 }).mesh()); G.tovuqxona.add(katakEshik);
let katakOchiq = false;
const eskiBuyruq = buyruq;
buyruq = async function (yolNomi, m) {
  const a = yolNomi === "amal" && holat.amallar[m.nom];
  if (a && m.nom === "ol_ishchi") { if (await sora(yolNomi, m)) xabar("👷 Ishchi ishga tushdi"); return; }
  if (!(a && m.nom === "tuxum" && a.qoldi !== null)) return eskiBuyruq(yolNomi, m);
  await sahnaKorsat("tovuqxona", async () => {
    katakOchiq = true; await kutish(800);
    if (await amal("tuxum")) { quticha.visible = true; poza = "kotar"; katakOchiq = false; await kutish(500); await bor_("ombor"); poza = "kotar"; await omborgaKir(); poza = ""; }
    katakOchiq = false;
  });
};

// ---------- Sotuv: mashinaga birma-bir olib chiqib beradi ----------
el("sot").onclick = () => {
  if (yopiq) return xabar("Darvoza yopiq");
  sahnaKorsat("ombor", async () => {
    const soni = Object.entries(holat.ombor).reduce((s, [n, k]) => s + (["qoy","tovuq","jooja", "sigir", "novvos", "buqa", "olma_d", "anor_d", "ishchi","ot","xashak","yer","traktor","shudgor","urug","kombayn"].includes(n) ? 0 : k), 0);
    if (!soni || !mashinaChaqir(() => {})) return;
    mashinaIshi.kut = 1e6; tovush("mashina"); TEZLIK = 8;
    while (mashina.position.z > .2) await kutish(100);
    for (let i = 0; i < Math.min(soni, 6); i++) {       // ko‘pi bilan 6 qatnov
      eshikOchiq = true; await yurib([nuqtaJoy("ombor", 4.2, -10.4)]); quticha.visible = true; poza = "kotar";
      await yurib([nuqtaJoy("ombor", 4.2, -8), { x: 8, z: 0 }, { x: 9.4, z: 0 }]);
      quticha.visible = false; yukMesh.visible = true; tovush("yig"); poza = "";
      await yurib([{ x: 8, z: 0 }, nuqtaJoy("ombor", 4.2, -8.4)]);
    }
    eshikOchiq = false; TEZLIK = 5;
    const puli = holat.tanga;
    if (await sora("sot")) { xabar(`💰 +${holat.tanga - puli} tanga`); tovush("tanga"); }
    mashinaIshi.kut = .7;
  });
};

// ---------- Ishchi: ekinni sug‘oradi va yig‘adi ----------
const ishchi = fermer.clone(); ishchi.position.set(-5.8, 0, 0); ishchi.visible = false; sahna.add(ishchi);
let ishchiYol = [], ishchiIshi = null;
const eskiOyna2 = oynaniChiz;
oynaniChiz = function () {
  eskiOyna2();
  if (ochiq !== "ombor" || !holat) return;
  const a = holat.amallar.ol_ishchi, b = document.createElement("button");
  b.textContent = holat.ombor.ishchi ? "👷 Ishchi ishlayapti" : `👷 ${a.nomi} (${a.narx} tanga)`; b.disabled = !!a.toSiq;
  b.onclick = () => buyruq("amal", { nom: "ol_ishchi" }); el("oyna").append(b);
};
const eskiDunyo2 = dunyoYur;
dunyoYur = function (dt, vaqt) {
  eskiDunyo2(dt, vaqt);
  darvoza.forEach(g => g.rotation.y += ((yopiq ? 0 : g.userData.s * 1.6) - g.rotation.y) * Math.min(1, dt * 4));
  katakEshik.rotation.y += ((katakOchiq ? -1.8 : 0) - katakEshik.rotation.y) * Math.min(1, dt * 5);
  if (!holat) return;
  const t = holat.amallar.tuxum;
  tuxumlar.forEach((m, i) => m.visible = t.qoldi !== null && qoldi(t) === 0 && i < (holat.ombor.tovuq || 0));
  ishchi.visible = !!holat.ombor.ishchi;
  if (!ishchi.visible || uxlayapti) return;
  const p = ishchi.position;
  if (ishchiYol.length) {
    const n = ishchiYol[0], dx = n.x - p.x, dz = n.z - p.z, d = Math.hypot(dx, dz), q = 3 * dt;
    if (d <= q) { p.set(n.x, 0, n.z); ishchiYol.shift(); } else { p.x += dx / d * q; p.z += dz / d * q; ishchi.rotation.y = Math.atan2(dx, dz); }
    ishchi.children[4].rotation.x = Math.sin(vaqt * 10) * .6; ishchi.children[5].rotation.x = -ishchi.children[4].rotation.x;
  } else if (ishchiIshi) {
    const { k, turi } = ishchiIshi; ishchiIshi.vaqt += dt; ishchi.rotation.y = Math.PI;
    ishchi.children[3].rotation.x = -1 + Math.sin(vaqt * 9) * .4;
    if (ishchiIshi.vaqt > 2) { ishchiIshi = null; eskiSora(turi, { katak: k.raqam }); }
  } else {
    const k = kataklar.find(k => k.malumot && !navbat.includes(k) && !(ish && ish.katak === k) && (k.tayyor || !k.malumot.sugorilgan));
    if (!k) return;
    ishchiIshi = { k, turi: k.tayyor ? "yig" : "sugor", vaqt: 0 };
    ishchiYol = [{ x: -5.8, z: p.z }, { x: -5.8, z: k.z + 1.45 }, { x: k.x, z: k.z + 1.45 }];
  }
};
