// EKINLAR: 16 ta tuproq katagi va o'simliklarning ko'rinishi

const QADAM = 2.9;                              // kataklar orasidagi masofa
const joyX = i => (i % 4 - 1.5) * QADAM;        // ustun
const joyZ = i => (Math.floor(i / 4) - 1.5) * QADAM; // qator

// Egatli tuproq: yassi yuzani to'lqinsimon ko'taramiz
const egat = new THREE.PlaneGeometry(2.1, 2.1, 42, 24).rotateX(-Math.PI / 2);
{
  const p = egat.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), chet = Math.min(1, (1.05 - Math.max(Math.abs(x), Math.abs(z))) * 6);
    p.setY(i, .03 + chet * (.11 + .09 * Math.cos(x / .6 * Math.PI * 2) + .025 * Math.sin(x * 23 + z * 17) * Math.cos(z * 29)));
  }
  egat.computeVertexNormals();
}
const tuproqNaqsh = naqsh("#8a6242", ["#6e4b30", "#a67c55", "#5a3c26", "#b08a63"], 6000, 1);

// Egilgan barg
function bargYasa(eni, uzun, egilish) {
  const g = new THREE.PlaneGeometry(eni, uzun, 1, 5).translate(0, uzun / 2, 0), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) / uzun;
    p.setXYZ(i, p.getX(i) * (1 - t * t * .95), p.getY(i) - egilish * t * t * uzun * .5, egilish * t * t * uzun * .8);
  }
  g.computeVertexNormals(); return g;
}

// 9 ta ko'chat joyi
function har(ish) { for (const x of [-.6, 0, .6]) for (const z of [-.65, 0, .65]) ish(x + tasodif(-.04, .04), z + tasodif(-.06, .06)); }

// Har bir ekin 2 qismdan iborat: [poya va barg, meva]
const SHAKLLAR = {
  sabzi() {
    const b = new Qolip(), m = new Qolip(), uzun = bargYasa(.07, .5, .7);
    har((x, z) => {
      for (let i = 0; i < 9; i++) b.qosh(uzun, i % 2 ? "#5f9a30" : "#4b8427", { x, z, ry: i * .7, rx: tasodif(.05, .5), s: tasodif(.75, 1.1) });
      m.qosh(new THREE.ConeGeometry(.1, .34, 10), "#ee7a1c", { x, y: -.05, z, rx: Math.PI }).qosh(shar(.1, 10), "#f28a2c", { x, y: .11, z, sy: .45 });
    });
    return [b, m];
  },
  bugdoy() {
    const b = new Qolip(), m = new Qolip(), poya = ustun(.011, .016, .85, 4).translate(0, .42, 0), bg = bargYasa(.045, .4, 1);
    for (let i = 0; i < 90; i++) {
      const x = tasodif(-.85, .85), z = tasodif(-.88, .88), rx = tasodif(-.13, .13), rz = tasodif(-.13, .13), s = tasodif(.85, 1.1);
      b.qosh(poya, "#dcb455", { x, z, rx, rz, s });
      if (i % 2) b.qosh(bg, "#cfae52", { x, y: .15, z, ry: tasodif(0, 6), rx: .3 });
      m.qosh(shar(.045, 6), i % 3 ? "#e8bb4c" : "#d9a63a", { x: x - Math.sin(rz) * .92 * s, y: .92 * s, z: z + Math.sin(rx) * .92 * s, sy: 2.7, rx: rx * 2, rz: rz * 2 });
    }
    return [b, m];
  },
  pomidor() {
    const b = new Qolip(), m = new Qolip(), k = yumaloqBarg(.17);
    har((x, z) => {
      b.qosh(ustun(.018, .022, 1.05, 5), "#b08a5a", { x, y: .52, z });
      for (let i = 0; i < 6; i++) b.qosh(k, ["#3f7a2a", "#4c8a30", "#366c25"][i % 3], { x: x + Math.cos(i * 2.2) * .11, y: .2 + i * .13, z: z + Math.sin(i * 2.2) * .11, ry: i, sy: .75, s: tasodif(.8, 1.05) });
      for (let i = 0; i < 5; i++) m.qosh(shar(.075, 10), i % 2 ? "#dc2f1e" : "#e8452c", { x: x + Math.cos(i * 2.5) * .22, y: .25 + i * .13, z: z + Math.sin(i * 2.5) * .22, sy: .9 });
    });
    return [b, m];
  },
  makka() {
    const b = new Qolip(), m = new Qolip(), bg = bargYasa(.12, .85, 1.1);
    har((x, z) => {
      b.qosh(ustun(.025, .04, 1.6, 6), "#6f9a3a", { x, y: .8, z });
      const a = tasodif(0, 6);
      for (let i = 0; i < 7; i++) b.qosh(bg, i % 2 ? "#5b9230" : "#4a7f28", { x, y: .25 + i * .18, z, ry: a + i * 2.6, rx: .45, s: 1 - i * .06 });
      for (let i = 0; i < 4; i++) b.qosh(ustun(.008, .012, .3, 3), "#d0b060", { x, y: 1.7, z, rz: (i - 1.5) * .25 });
      for (const t of [0, 2.6]) m.qosh(shar(.075, 10), "#f2c22e", { x: x + Math.cos(a + t) * .09, y: .8 + t * .08, z: z + Math.sin(a + t) * .09, sy: 2.3 })
        .qosh(shar(.085, 8), "#7fae48", { x: x + Math.cos(a + t) * .085, y: .7 + t * .08, z: z + Math.sin(a + t) * .085, sy: 1.6 });
    });
    return [b, m];
  }
};
const tayyorShakl = {};   // bir marta yasab, keyin qayta ishlatamiz
function shaklOl(ekin) { return tayyorShakl[ekin] = tayyorShakl[ekin] || SHAKLLAR[ekin]().map(q => q.mesh().geometry); }

const quruq = rang("#ffffff"), hol = rang("#8f7f78"), yashil = new THREE.Color(.45, 1, .38), oq = new THREE.Color(1, 1, 1);

class Katak {
  constructor(raqam) {
    this.raqam = raqam; this.x = joyX(raqam); this.z = joyZ(raqam);
    this.malumot = null; this.osish = 0; this.korinish = 0;
    this.tuproq = new THREE.Mesh(egat, new THREE.MeshLambertMaterial({ map: tuproqNaqsh }));
    this.tuproq.position.set(this.x, 0, this.z); this.tuproq.receiveShadow = true; this.tuproq.userData.katak = this;
    sahna.add(this.tuproq);
  }
  // Serverdan kelgan ma'lumotni qabul qilish
  yangila(m) {
    const eski = this.malumot && this.malumot.ekin, yangi = m && m.ekin;
    this.malumot = m; this.osish = m ? m.osish : 0;
    if (eski === yangi) return;
    if (this.osimlik) { sahna.remove(this.osimlik); this.osimlik = null; }
    if (yangi) {
      const mat = () => shamolli(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), .045);
      const [b, me] = shaklOl(yangi);
      this.poya = new THREE.Mesh(b, mat()); this.meva = new THREE.Mesh(me, mat());
      this.osimlik = new THREE.Group(); this.osimlik.add(this.poya, this.meva);
      this.osimlik.children.forEach(c => c.castShadow = c.receiveShadow = true);
      this.osimlik.position.set(this.x, .17, this.z); this.korinish = 0; sahna.add(this.osimlik);
    }
  }
  get tayyor() { return !!this.malumot && this.osish >= 1; }
  yur(dt, ekinlar) {
    const m = this.malumot;
    if (m && m.sugorilgan) this.osish = Math.min(1, this.osish + dt / ekinlar[m.ekin].vaqt);
    this.tuproq.material.color.lerp(m && m.sugorilgan ? hol : quruq, Math.min(1, dt * 2));
    if (!this.osimlik) return;
    this.korinish += ((m.sugorilgan ? .16 + .84 * this.osish : .1) - this.korinish) * Math.min(1, dt * 4);
    const k = this.korinish;
    this.poya.scale.set(.35 + .65 * k, k, .35 + .65 * k);
    const pish = Math.max(0, (this.osish - .55) / .45);       // meva oxirida chiqadi
    this.meva.visible = pish > .01;
    this.meva.scale.set(.35 + .65 * k, k, .35 + .65 * k);
    this.meva.material.color.copy(yashil).lerp(oq, pish);     // yashildan pishgan rangga
    if (m.ekin === "bugdoy") this.poya.material.color.copy(yashil).lerp(oq, pish);
  }
}
const kataklar = Array.from({ length: 16 }, (_, i) => new Katak(i));
