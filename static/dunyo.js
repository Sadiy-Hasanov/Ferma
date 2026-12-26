// DUNYO: osmon, quyosh, yer, uy, daraxtlar, tovuqlar va mashina

// ---------- Yordamchi asboblar ----------
const rang = kod => new THREE.Color(kod).convertSRGBToLinear();
const tasodif = (a, b) => a + Math.random() * (b - a);
const aralash = (a, b, t) => a + (b - a) * t;

// Qolip: ko'p mayda shaklni BITTA narsaga yopishtiradi.
// Shunda kompyuter 100 ta emas, 1 ta narsa chizadi va o'yin tez ishlaydi.
class Qolip {
  constructor() { this.joy = []; this.normal = []; this.boyoq = []; }
  qosh(shakl, kod, o = {}) {
    const g = shakl.index ? shakl.toNonIndexed() : shakl.clone();
    const s = o.s || 1;
    g.applyMatrix4(new THREE.Matrix4().compose(
      new THREE.Vector3(o.x || 0, o.y || 0, o.z || 0),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0, "YXZ")),
      new THREE.Vector3(s * (o.sx || 1), s * (o.sy || 1), s * (o.sz || 1))));
    const c = rang(kod), p = g.attributes.position.array, n = g.attributes.normal.array;
    for (let i = 0; i < p.length; i += 3) {
      this.joy.push(p[i], p[i + 1], p[i + 2]);
      this.normal.push(n[i], n[i + 1], n[i + 2]);
      this.boyoq.push(c.r, c.g, c.b);
    }
    return this;
  }
  mesh(material = BOYOQ) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.joy, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.normal, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.boyoq, 3));
    const m = new THREE.Mesh(g, material);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}
const BOYOQ = new THREE.MeshLambertMaterial({ vertexColors: true });
const quti = (a, b, c) => new THREE.BoxGeometry(a, b, c);
const shar = (r, n = 12) => new THREE.SphereGeometry(r, n, Math.ceil(n * .7));
const ustun = (r1, r2, h, n = 8) => new THREE.CylinderGeometry(r1, r2, h, n);

// Shamol: o'simlikning tepasini tebratadi
const vaqtU = { value: 0 };
function shamolli(material, kuch) {
  material.onBeforeCompile = s => {
    s.uniforms.uVaqt = vaqtU;
    s.uniforms.uKuch = { value: kuch };
    s.vertexShader = "uniform float uVaqt; uniform float uKuch;\n" + s.vertexShader.replace("#include <begin_vertex>", `
      #include <begin_vertex>
      vec4 dj = vec4(position, 1.);
      #ifdef USE_INSTANCING
        dj = instanceMatrix * dj;
      #endif
      dj = modelMatrix * dj;
      transformed.x += (sin(uVaqt * 1.7 + dj.x * .5 + dj.z * .4) + .4 * sin(uVaqt * 4.1 + dj.x * 2.)) * max(position.y, 0.) * uKuch;`);
  };
  return material;
}

// Rasmli yuza (o't, tuproq): kichik nuqtalardan chizamiz
function naqsh(asos, doglar, soni, takror) {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const q = c.getContext("2d");
  q.fillStyle = asos; q.fillRect(0, 0, 512, 512);
  for (let i = 0; i < soni; i++) {
    q.globalAlpha = tasodif(.08, .4);
    q.fillStyle = doglar[i % doglar.length];
    q.fillRect(Math.random() * 512, Math.random() * 512, tasodif(1, 4), tasodif(1, 8));
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(takror, takror);
  t.encoding = THREE.sRGBEncoding; t.anisotropy = 4;
  return t;
}

// ---------- Sahna ----------
const sahna = new THREE.Scene();
const kamera = new THREE.PerspectiveCamera(42, 1, .5, 260);
const chizuvchi = new THREE.WebGLRenderer({ canvas: document.getElementById("sahna"), antialias: true });
chizuvchi.outputEncoding = THREE.sRGBEncoding;
chizuvchi.toneMapping = THREE.ACESFilmicToneMapping;
chizuvchi.shadowMap.enabled = true;
chizuvchi.shadowMap.type = THREE.PCFSoftShadowMap;
sahna.fog = new THREE.Fog(0xffffff, 90, 260);

const quyosh = new THREE.DirectionalLight(0xffffff, 2);
quyosh.castShadow = true;
quyosh.shadow.mapSize.set(2048, 2048);
Object.assign(quyosh.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, near: 1, far: 110 });
quyosh.shadow.bias = -.0006; quyosh.shadow.normalBias = .04;
const osmonNuri = new THREE.HemisphereLight(0xffffff, 0x6b7a3a, .8);
sahna.add(quyosh, quyosh.target, osmonNuri);

// Osmon: pastdan tepaga rangi o'zgaradigan katta shar
const osmon = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false,
  uniforms: { past: { value: new THREE.Color() }, tepa: { value: new THREE.Color() }, yon: { value: new THREE.Vector3() } },
  vertexShader: "varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
  fragmentShader: `varying vec3 v; uniform vec3 past, tepa, yon;
    void main(){ vec3 c = mix(past, tepa, pow(max(v.y,0.),.55));
      float d = max(dot(normalize(v), yon), 0.);
      c += vec3(1.,.8,.5) * (pow(d, 900.)*3. + pow(d, 12.)*.18);
      gl_FragColor = vec4(c, 1.); }`
}));
sahna.add(osmon);

// ---------- Yer ----------
const yer = new THREE.Mesh(new THREE.CircleGeometry(150, 48), new THREE.MeshLambertMaterial({
  map: naqsh("#6f9a3c", ["#86b14a", "#557f2c", "#9bbb58", "#4b7328"], 9000, 40) }));
yer.rotation.x = -Math.PI / 2; yer.receiveShadow = true; sahna.add(yer);

const tuproqRasm = naqsh("#a98355", ["#8f6b42", "#c09a6a", "#7d5c38"], 7000, 1);
function yolak(eni, boyi, x, z) {
  const t = tuproqRasm.clone(); t.needsUpdate = true; t.repeat.set(eni / 4, boyi / 4);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(eni, boyi), new THREE.MeshLambertMaterial({ map: t }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, .02, z); m.receiveShadow = true; sahna.add(m);
}
yolak(12.4, 12.4, 0, 0);     // dala atrofi
yolak(3.6, 200, 10.6, 0);    // katta yo'l
yolak(3, 1.8, 7.6, 0);       // darvozadan yo'lga
yolak(4.6, 17.4, 15.4, -11.4);   // texnika turadigan joy

// Hovuz
const hovuz = new THREE.Mesh(new THREE.CircleGeometry(2.6, 40), new THREE.MeshPhongMaterial({ color: rang("#2f7f9c"), shininess: 140, specular: 0x99bbcc }));
hovuz.rotation.x = -Math.PI / 2; hovuz.position.set(-11, .05, 3); hovuz.scale.set(1, 1.3, 1); hovuz.receiveShadow = true; sahna.add(hovuz);

// ---------- Binolar, panjara, toshlar (hammasi bitta qolipda) ----------
const bino = new Qolip(), uyQ = new Qolip(), omborQ = new Qolip();
// Ko‘chiriladigan binolar: har biri o‘z guruhida, guruh siljisa hammasi birga siljiydi
const G = {};
for (const nom of ["uy", "ombor", "tovuqxona", "molxona", "otxona", "sori"]) { G[nom] = new THREE.Group(); sahna.add(G[nom]); }
const ox = nom => G[nom].position.x, oz = nom => G[nom].position.z;
const nuqtaJoy = (nom, x, z) => ({ x: x + ox(nom), z: z + oz(nom) });
function tom(eni, balandligi, uzunligi) {
  const s = new THREE.Shape(); s.moveTo(-eni / 2, 0); s.lineTo(eni / 2, 0); s.lineTo(0, balandligi); s.lineTo(-eni / 2, 0);
  return new THREE.ExtrudeGeometry(s, { depth: uzunligi, bevelEnabled: false }).translate(0, 0, -uzunligi / 2);
}
function tomYop(q, x, y, z, eni, h, uzun, kod) {
  // qiya tomni taxtalardan teramiz
  const qiya = Math.hypot(eni / 2, h) + .35, burchak = Math.atan2(h, eni / 2);
  for (const t of [-1, 1]) for (let i = 0; i < 7; i++) {
    const d = (i + .5) / 7 * qiya;
    q.qosh(quti(qiya / 7 + .05, .1, uzun), i % 2 ? kod[0] : kod[1],
      { x: x + t * Math.cos(burchak) * d, y: y + h - Math.sin(burchak) * d + .08, z, rz: -t * (burchak - .06) });
  }
}
// Uy
uyQ.qosh(quti(5, .4, 4.4), "#8d8579", { x: -3, y: .2, z: -11.6 })
  .qosh(quti(4.6, 2.6, 4), "#f1e4c8", { x: -3, y: 1.6, z: -11.6 })
  .qosh(tom(4.6, 1.8, 4), "#e6d5b2", { x: -3, y: 2.9, z: -11.6 })
  .qosh(quti(.95, 1.8, .1), "#6b4022", { x: -3, y: 1.3, z: -9.57 })
  .qosh(quti(1.3, .12, .9), "#9b927f", { x: -3, y: .42, z: -9.1 })
  .qosh(quti(.6, 1.6, .6), "#9a5140", { x: -1.7, y: 4.4, z: -12.4 });
for (const x of [-4.5, -1.5]) uyQ.qosh(quti(1.05, 1.05, .1), "#7a4a28", { x, y: 1.8, z: -9.58 });
tomYop(uyQ, -3, 2.9, -11.6, 4.6, 1.8, 4.9, ["#a8452f", "#94392a"]);
const oyna = new THREE.Mesh(quti(.85, .85, .12), new THREE.MeshLambertMaterial({ color: rang("#8fb9cc"), emissive: 0 }));
for (const x of [-4.5, -1.5]) { const o = oyna.clone(); o.position.set(x, 1.8, -9.56); G.uy.add(o); }
// Ombor
omborQ.qosh(quti(4.4, 3, 4.4), "#a83a2c", { x: 4.2, y: 1.5, z: -11.8 })
  .qosh(tom(4.4, 1.9, 4.4), "#a83a2c", { x: 4.2, y: 3, z: -11.8 })
  .qosh(quti(2, 2.3, .1), "#7f2a20", { x: 4.2, y: 1.15, z: -9.57 });
for (const [x, y, a, b, r] of [[4.2, 2.35, 2.2, .16, 0], [3.15, 1.15, .16, 2.4, 0], [5.25, 1.15, .16, 2.4, 0], [4.2, 1.15, .14, 2.9, .72], [4.2, 1.15, .14, 2.9, -.72]])
  omborQ.qosh(quti(a, b, .08), "#f3ead8", { x, y, z: -9.48, rz: r });
for (let i = -5; i <= 5; i++) omborQ.qosh(quti(.04, 3, .04), "#8a2d22", { x: 4.2 + i * .42, y: 1.5, z: -9.6 });
tomYop(omborQ, 4.2, 3, -11.8, 4.4, 1.9, 5, ["#5b5f63", "#4d5155"]);
// Somon g'aramlari
for (const [x, z, y] of [[7.3, -9.4, .5], [7.4, -10.6, .5], [7.35, -10, 1.4]])
  omborQ.qosh(ustun(.5, .5, 1.1, 16), "#d9b45a", { x, y, z, rz: Math.PI / 2 }).qosh(ustun(.36, .36, 1.12, 16), "#c29a44", { x, y, z, rz: Math.PI / 2 });
// Panjara (o'ng tomonda darvoza ochiq)
function panjara(x1, z1, x2, z2) {
  const n = Math.round(Math.hypot(x2 - x1, z2 - z1) / 1.6), a = -Math.atan2(z2 - z1, x2 - x1), L = Math.hypot(x2 - x1, z2 - z1);
  for (let i = 0; i <= n; i++) bino.qosh(quti(.16, 1, .16), "#b08a5a", { x: aralash(x1, x2, i / n), y: .5, z: aralash(z1, z2, i / n), ry: tasodif(-.1, .1) });
  for (const y of [.45, .8]) bino.qosh(quti(L, .1, .06), "#c29d6c", { x: (x1 + x2) / 2, y, z: (z1 + z2) / 2, ry: a });
}
const P = 6.6;
panjara(-P, P, P, P); panjara(-P, -P, -P, P); panjara(P, -P, P, -1.4); panjara(P, 1.4, P, P);
panjara(-P, -P, -4.2, -P); panjara(-1.8, -P, P, -P);
// Hovuz chetidagi toshlar
for (let i = 0; i < 26; i++) {
  const a = i / 26 * Math.PI * 2;
  bino.qosh(new THREE.IcosahedronGeometry(tasodif(.25, .42), 1), ["#8f8d86", "#a5a299", "#77756e"][i % 3],
    { x: -11 + Math.cos(a) * 2.75, y: .08, z: 3 + Math.sin(a) * 3.5, ry: a, sy: .6 });
}
// Shamol tegirmoni minorasi
bino.qosh(ustun(.75, 1.35, 5, 14), "#efe6d2", { x: -11, y: 2.5, z: -8.5 })
  .qosh(new THREE.ConeGeometry(1.05, 1.2, 14), "#8c3b2b", { x: -11, y: 5.6, z: -8.5 })
  .qosh(quti(.7, 1.4, .1), "#6b4022", { x: -11, y: .7, z: -7.18 });
sahna.add(bino.mesh()); G.uy.add(uyQ.mesh()); G.ombor.add(omborQ.mesh());

const parrak = new Qolip().qosh(shar(.22), "#5a3a20");
for (let i = 0; i < 4; i++) {
  const a = i * Math.PI / 2;
  parrak.qosh(quti(.1, 2.7, .08), "#6b4022", { x: -Math.sin(a) * 1.35, y: Math.cos(a) * 1.35, rz: a })
    .qosh(quti(.62, 1.9, .03), "#f7f1e2", { x: -Math.sin(a) * 1.7 + Math.cos(a) * .3, y: Math.cos(a) * 1.7 + Math.sin(a) * .3, rz: a });
}
const tegirmon = parrak.mesh(); tegirmon.position.set(-11, 4.7, -7.45); sahna.add(tegirmon);

// ---------- Daraxtlar va tepaliklar ----------
function yumaloqBarg(r) {
  const g = new THREE.IcosahedronGeometry(r, 3), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .13 * Math.sin(x * 6 + y * 4) * Math.cos(z * 6 - y * 3);
    p.setXYZ(i, x * k, y * k, z * k);
  }
  return g;
}
const daraxtlar = new Qolip(), barg = yumaloqBarg(1);
function daraxt(x, z, s) {
  daraxtlar.qosh(ustun(.14, .28, 2.2, 8), "#6d4a2e", { x, y: 1.1 * s, z, s });
  const r = ["#4f7f2c", "#5c8f34", "#447328", "#6b9a3c"];
  for (let i = 0; i < 6; i++) {
    const a = i * 2.4, d = i ? .75 : 0;
    daraxtlar.qosh(barg, r[(i + Math.floor(Math.abs(x))) % 4], { x: x + Math.cos(a) * d * s, y: (2.6 + (i % 3) * .5) * s, z: z + Math.sin(a) * d * s, s: s * tasodif(.75, 1.05), ry: a });
  }
}
// daraxtlar kam: eng katta hovli va dala ustiga chiqmaydi
for (const [x, z, s] of [[-8, -12.5, 1.2], [-32, -8, 1.3], [-31, 14, 1.2], [-12, -32, 1.4], [10, -31, 1.3], [-6, 32, 1.2], [46, 10, 1.2]]) daraxt(x, z, s);
for (let i = 0; i < 16; i++) {
  const a = i / 16 * 6.28 + tasodif(-.15, .15), d = tasodif(40, 52), x = Math.cos(a) * d;
  const z = Math.sin(a) * d;
  if (Math.abs(x - 10.6) > 5 && !(x > 8 && x < 48 && z > -24 && z < 2)) daraxt(x, z, tasodif(1.2, 1.8));
}
sahna.add(daraxtlar.mesh(shamolli(new THREE.MeshLambertMaterial({ vertexColors: true }), .012)));

const tepalik = new Qolip();
for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; tepalik.qosh(shar(1, 24), ["#6d9148", "#7a9c55", "#628742"][i % 3], { x: Math.cos(a) * 105, y: -4, z: Math.sin(a) * 105, sx: tasodif(24, 36), sy: tasodif(9, 20), sz: 24 }); }
const tepa = tepalik.mesh(); tepa.castShadow = false; sahna.add(tepa);

// ---------- O't va gullar ----------
function tup(soni, boy, kod, gul) {
  const q = new Qolip(), uch = new THREE.ConeGeometry(.035, boy, 3).translate(0, boy / 2, 0);
  for (let i = 0; i < soni; i++) q.qosh(uch, kod, { x: tasodif(-.12, .12), z: tasodif(-.12, .12), rx: tasodif(-.35, .35), rz: tasodif(-.35, .35) });
  if (gul) q.qosh(shar(.075, 6), gul, { y: boy + .03, sy: .7 });
  return q.mesh().geometry;
}
const boshJoy = (x, z) => !(x > 12.6 && x < 44 && z > -20.5 && z < -1.5) && !(Math.abs(x) < 6.4 && Math.abs(z) < 6.4) && Math.abs(x - 10.6) > 2 &&
  !(z < -8.6 && z > -14.5 && x > -6 && x < 8.4) && Math.hypot(x + 11, (z - 3) / 1.3) > 3.1 && !(Math.abs(z) < 1 && x > 6 && x < 11) && !(Math.abs(x + 3) < 1 && z < -6 && z > -10);
const otlar = [];
function ekOt(geo, soni) {
  const m = new THREE.InstancedMesh(geo, shamolli(new THREE.MeshLambertMaterial({ vertexColors: true }), .28), soni), o = new THREE.Object3D();
  for (let i = 0; i < soni; i++) {
    let x, z; do { const a = tasodif(0, 6.28), d = 4 + Math.pow(Math.random(), .7) * 24; x = Math.cos(a) * d; z = Math.sin(a) * d; } while (!boshJoy(x, z));
    o.position.set(x, 0, z); o.rotation.y = tasodif(0, 6.28); o.scale.setScalar(tasodif(.6, 1.3)); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
  }
  m.frustumCulled = false; m.receiveShadow = true; sahna.add(m); otlar.push(m);
}
ekOt(tup(6, .34, "#86b04a"), 3200); ekOt(tup(5, .42, "#6c9838"), 2200);
ekOt(tup(3, .36, "#6c9838", "#fff4f0"), 130); ekOt(tup(3, .36, "#6c9838", "#f2b632"), 110); ekOt(tup(3, .36, "#6c9838", "#d8503f"), 90);

// ---------- Bulutlar ----------
const bulutlar = [];
const bulutBoyoq = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x8899aa, emissiveIntensity: .5, fog: false });
for (let i = 0; i < 9; i++) {
  const q = new Qolip();
  for (let j = 0; j < 7; j++) q.qosh(shar(1, 14), "#ffffff", { x: (j - 3) * 2, y: tasodif(-.3, .5), z: tasodif(-1, 1), s: 2.6 - Math.abs(j - 3) * .5, sy: .62 });
  const b = q.mesh(bulutBoyoq); b.castShadow = b.receiveShadow = false;
  b.position.set(tasodif(-110, 110), tasodif(26, 44), tasodif(-120, -55)); b.scale.setScalar(tasodif(.9, 1.7)); sahna.add(b); bulutlar.push(b);
}

// ---------- Tovuqlar ----------
const tovuqlar = [];
for (let i = 0; i < 5; i++) {
  const rangi = ["#f7f2e8", "#a9602e", "#f0e2c4", "#7a4524", "#f7f2e8"][i], t = new THREE.Group();
  const tana = new Qolip().qosh(shar(.24), rangi, { y: .36, sz: 1.3 }).qosh(shar(.15), rangi, { y: .5, z: -.3, sy: 1.2, sz: .6 })
    .qosh(shar(.1, 8), rangi, { x: .2, y: .37, sx: .5, sz: 1.8 }).qosh(shar(.1, 8), rangi, { x: -.2, y: .37, sx: .5, sz: 1.8 }).mesh();
  const bosh = new Qolip().qosh(ustun(.07, .11, .28), rangi, { y: .08 }).qosh(shar(.115), rangi, { y: .24 })
    .qosh(new THREE.ConeGeometry(.04, .12, 6), "#e8a020", { y: .23, z: .15, rx: Math.PI / 2 }).qosh(quti(.03, .1, .14), "#d22f22", { y: .36 }).qosh(shar(.04, 6), "#d22f22", { y: .15, z: .1 })
    .qosh(shar(.018, 6), "#111111", { x: .1, y: .26, z: .05 }).qosh(shar(.018, 6), "#111111", { x: -.1, y: .26, z: .05 }).mesh();
  bosh.position.set(0, .45, .24);
  const oyoq = [-1, 1].map(s => { const o = new Qolip().qosh(ustun(.018, .018, .2, 5), "#e09a20", { y: -.1 }).qosh(quti(.09, .02, .13), "#e09a20", { y: -.2, z: .03 }).mesh(); o.position.set(s * .1, .21, 0); t.add(o); return o; });
  t.add(tana, bosh); t.position.set(tasodif(-7, 2), 0, tasodif(-8.4, -7.4)); sahna.add(t);
  tovuqlar.push({ t, bosh, oyoq, kut: tasodif(0, 3), nx: 0, nz: 0, yur: false });
}
function tovuqYur(q, dt, vaqt) {
  q.kut -= dt;
  if (q.yur) {
    const dx = q.nx - q.t.position.x, dz = q.nz - q.t.position.z, d = Math.hypot(dx, dz);
    if (d < .1) { q.yur = false; q.kut = tasodif(1.5, 5); }
    else { q.t.position.x += dx / d * dt * .7; q.t.position.z += dz / d * dt * .7; q.t.rotation.y = Math.atan2(dx, dz); }
    q.oyoq.forEach((o, i) => o.rotation.x = Math.sin(vaqt * 14 + i * Math.PI) * .6);
    q.bosh.position.z = .24 + Math.sin(vaqt * 14) * .03; q.bosh.rotation.x = 0;
  } else {
    q.oyoq.forEach(o => o.rotation.x = 0);
    q.bosh.rotation.x = Math.max(0, Math.sin(vaqt * 5 + q.nx)) * 1.5;   // don cho'qiydi
    if (q.kut < 0) { q.yur = true; q.nx = tasodif(-7.5, 8); q.nz = tasodif(-8.8, -7.3); }
  }
}

// ---------- Yuk mashinasi ----------
const mashina = new THREE.Group(), gildiraklar = [];
mashina.add(new Qolip().qosh(quti(1.7, .25, 4.2), "#3a3a3a", { y: .6 }).qosh(quti(1.7, 1.3, 1.3), "#2f6fa8", { y: 1.35, z: 1.3 }).qosh(quti(1.7, .7, .8), "#2f6fa8", { y: 1, z: 2.2 })
  .qosh(quti(1.5, .55, .06), "#bfe0ee", { y: 1.65, z: 1.97 }).qosh(quti(1.74, .5, .8), "#bfe0ee", { y: 1.65, z: 1.35 })
  .qosh(quti(1.8, .12, 2.6), "#a8794a", { y: .8, z: -.7 }).qosh(quti(.08, .6, 2.6), "#b98a58", { x: .88, y: 1.1, z: -.7 }).qosh(quti(.08, .6, 2.6), "#b98a58", { x: -.88, y: 1.1, z: -.7 }).qosh(quti(1.8, .6, .08), "#b98a58", { y: 1.1, z: -2 })
  .qosh(shar(.13), "#fff3b0", { x: .6, y: 1, z: 2.6 }).qosh(shar(.13), "#fff3b0", { x: -.6, y: 1, z: 2.6 }).qosh(quti(1.75, .16, .1), "#c9ccd0", { y: .65, z: 2.63 }).mesh());
for (const x of [-.85, .85]) for (const z of [-1.3, 1.7]) {
  const g = new Qolip().qosh(ustun(.42, .42, .28, 18), "#1d1d1d", { rz: Math.PI / 2 }).qosh(ustun(.2, .2, .3, 6), "#b9bcc0", { rz: Math.PI / 2 }).mesh();
  g.position.set(x, .42, z); mashina.add(g); gildiraklar.push(g);
}
const yuk = new Qolip();
for (let i = 0; i < 6; i++) yuk.qosh(quti(.7, .45, .7), i % 2 ? "#c79a5e" : "#b5874c", { x: i % 2 ? .4 : -.4, y: 1.1, z: -.05 - Math.floor(i / 2) * .78 });
const yukMesh = yuk.mesh(); yukMesh.visible = false; mashina.add(yukMesh);
mashina.position.set(10.6, 0, 80); mashina.rotation.y = Math.PI; mashina.visible = false; sahna.add(mashina);
let mashinaIshi = null;
// Mashinani chaqiradi. U to'xtaganda "yukla" funksiyasi ishlaydi.
function mashinaChaqir(yukla) { if (mashinaIshi) return false; mashinaIshi = { yukla, holat: "kel", kut: 1.6 }; mashina.position.z = 46; mashina.visible = true; yukMesh.visible = false; return true; }
function mashinaYur(dt) {
  const i = mashinaIshi; if (!i) return;
  let tezlik = 0; const z = mashina.position.z;
  if (i.holat === "kel") { tezlik = Math.min(20, .6 + z * 1.6); if (z < .15) i.holat = "tur"; }
  else if (i.holat === "tur") { i.kut -= dt; if (i.kut < .8 && !yukMesh.visible) { yukMesh.visible = true; i.yukla(); } if (i.kut < 0) i.holat = "ket"; }
  else { tezlik = Math.min(20, 1 - z * 1.3); if (z < -60) { mashina.visible = false; mashinaIshi = null; } }
  mashina.position.z -= tezlik * dt;
  mashina.children[0].position.y = Math.sin(performance.now() / 45) * .012;
  gildiraklar.forEach(g => g.rotation.x += tezlik * dt / .42);
}

// ---------- Uchqunlar (suv tomchisi, tuproq, oltin) ----------
const N = 260, zarra = [], zJoy = new Float32Array(N * 3).fill(-99), zRang = new Float32Array(N * 3);
const zGeo = new THREE.BufferGeometry();
zGeo.setAttribute("position", new THREE.BufferAttribute(zJoy, 3)); zGeo.setAttribute("color", new THREE.BufferAttribute(zRang, 3));
const nuqta = document.createElement("canvas"); nuqta.width = nuqta.height = 32;
{ const q = nuqta.getContext("2d"); q.fillStyle = "#fff"; q.beginPath(); q.arc(16, 16, 14, 0, 7); q.fill(); }
const zarralar = new THREE.Points(zGeo, new THREE.PointsMaterial({ size: .13, vertexColors: true, map: new THREE.CanvasTexture(nuqta), alphaTest: .5 }));
zarralar.frustumCulled = false; sahna.add(zarralar);
let zKey = 0;
function sach(x, y, z, kod, soni, kuch, tepaga = 1) {
  const c = rang(kod);
  for (let i = 0; i < soni; i++) {
    const k = zKey++ % N;
    zarra[k] = { vx: tasodif(-kuch, kuch), vy: tasodif(.3, 1) * tepaga * kuch * 2, vz: tasodif(-kuch, kuch), umr: tasodif(.5, 1) };
    zJoy.set([x + tasodif(-.15, .15), y, z + tasodif(-.15, .15)], k * 3); zRang.set([c.r, c.g, c.b], k * 3);
  }
  zGeo.attributes.color.needsUpdate = true;
}

// ---------- Kun va tun ----------
const KUN = 360;             // bir kun necha soniya davom etadi
const osmonRanglari = [      // [balandlik, past rang, tepa rang, quyosh rangi, quyosh kuchi, osmon nuri]
  [-.35, "#26385e", "#0c1738", "#8fa8e0", .55, .42],
  [.02, "#f0a070", "#4a6699", "#ffb27a", 1.0, .5],
  [.3, "#d5e6ee", "#5a9fd8", "#ffe6c0", 1.6, .66],
  [1, "#d3e8f2", "#3f8bd0", "#fff4e0", 1.85, .74]].map(q => q.map(v => typeof v === "string" ? rang(v) : v));
let kunVaqti = .16;          // 0 = tong, 0.35 = kech, keyin tun
function osmonniYangila(dt) {
  kunVaqti = (kunVaqti + dt / KUN) % 1;
  // kunning 70 foizi kunduz, 30 foizi tun
  const a = kunVaqti < .7 ? kunVaqti / .7 * Math.PI : Math.PI + (kunVaqti - .7) / .3 * Math.PI;
  const b = Math.sin(a);
  let i = 0; while (i < 2 && b > osmonRanglari[i + 1][0]) i++;
  const p = osmonRanglari[i], q = osmonRanglari[i + 1], t = Math.min(1, Math.max(0, (b - p[0]) / (q[0] - p[0]))), u = osmon.material.uniforms;
  u.past.value.copy(p[1]).lerp(q[1], t); u.tepa.value.copy(p[2]).lerp(q[2], t);
  quyosh.color.copy(p[3]).lerp(q[3], t); quyosh.intensity = aralash(p[4], q[4], t); osmonNuri.intensity = aralash(p[5], q[5], t);
  sahna.fog.color.copy(u.past.value); osmonNuri.color.copy(u.tepa.value).lerp(new THREE.Color(1, 1, 1), .5);
  u.yon.value.set(-Math.cos(a) * .8, b, -.35).normalize();
  const tunmi = b < 0;       // tunda oy tepada turadi
  quyosh.position.set(-Math.cos(a) * 26, tunmi ? 26 : Math.max(b, .16) * 32, tunmi ? 8 : 12);
  const chiroq = Math.min(1, Math.max(0, (.18 - b) * 5));
  oyna.material.emissive.setRGB(1 * chiroq, .6 * chiroq, .18 * chiroq);
  bulutBoyoq.emissiveIntensity = aralash(.08, .55, Math.max(0, b)); return tunmi;
}

function dunyoYur(dt, vaqt) {
  vaqtU.value = vaqt;
  osmonniYangila(dt);
  tegirmon.rotation.z -= dt * .7;
  hovuz.position.y = .05 + Math.sin(vaqt) * .012;
  for (const b of bulutlar) { b.position.x += dt * .8; if (b.position.x > 125) b.position.x = -125; }
  for (const t of tovuqlar) tovuqYur(t, dt, vaqt);
  mashinaYur(dt);
  for (let k = 0; k < N; k++) {
    const z = zarra[k]; if (!z) continue;
    z.umr -= dt; z.vy -= 7 * dt;
    zJoy[k * 3] += z.vx * dt; zJoy[k * 3 + 1] += z.vy * dt; zJoy[k * 3 + 2] += z.vz * dt;
    if (z.umr < 0 || zJoy[k * 3 + 1] < 0) { zJoy[k * 3 + 1] = -99; zarra[k] = null; }
  }
  zGeo.attributes.position.needsUpdate = true;
}
