/* The film: one ball, one brass rail, one continuous shot.
   Scroll position moves the ball. Each service is a set standing beside the rail. */
(async () => {
const T = THREE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const small = Math.min(innerWidth, innerHeight) < 700;
const lin = h => new T.Color(h).convertSRGBToLinear();
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); /* smooth 0..1, works in either direction */ return x * x * (3 - 2 * x); };
const out = x => 1 - Math.pow(1 - clamp(x), 3);
const back = x => { x = clamp(x) - 1; return 1 + 2.2 * x * x * x + 1.2 * x * x; };
const V = (x, y, z) => new T.Vector3(x, y, z);
const tick = () => new Promise(r => setTimeout(r, 12));

/* ---------- colours of each set ---------- */
const SETS = {
  hero: '#7c1128', software: '#0d4c5e', crm: '#8c1a55', ai: '#eea62a', seo: '#1a5940', ads: '#26357f', video: '#5a0f22',
  posters: '#b5431a', logo: '#f1dfc6', strategy: '#0b4152', p1: '#8c1a55', p2: '#b5431a', p3: '#1a5940', p4: '#26357f',
  faq: '#eea62a', contact: '#7c1128'
};
const DARKINK = { ai: 1, logo: 1, faq: 1 };
const C = { lac: '#a3162f', pea: '#0f6a80', man: '#e3840a', ama: '#b3206b', leaf: '#1f7a55', ind: '#3348ad', pearl: '#fff3e4', ink: '#2b0d12' };

let R;
try { R = new T.WebGLRenderer({ canvas: $('#stage'), antialias: true, powerPreference: 'high-performance' }); }
catch (e) { loader.fail(); return; }
R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.06;
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
let ratio = Math.min(devicePixelRatio || 1, 2, Math.max(1, Math.sqrt(5.5e6 / (innerWidth * innerHeight)))); /* full sharpness, with a ceiling for very large screens */
const scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, .3, 160);
scene.fog = new T.Fog(0x7c1128, 24, 62);
loader.set(.15); await tick();

/* ---------- studio light ---------- */
{
  const s = new T.Scene(), box = new T.BoxGeometry(1, 1, 1);
  const room = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(.16, .13, .12), side: T.BackSide })); room.scale.set(40, 22, 40); s.add(room);
  const lamp = (x, y, z, w, h, d, k, c = [1, .96, .9]) => { const m = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(c[0] * k, c[1] * k, c[2] * k) })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
  lamp(0, 10.5, 0, 18, .2, 10, 5); lamp(-19, 3, 4, .2, 12, 9, 6); lamp(19, 4, -6, .2, 13, 4, 4, [1, .85, .7]);
  lamp(5, 4, 19, 3, 14, .2, 5); lamp(-9, 2, 19, 1.2, 12, .2, 4); lamp(0, 5, -19, 22, 3, .2, 2.2); lamp(0, -10.5, 0, 40, .2, 40, .22);
  const p = new T.PMREMGenerator(R); scene.environment = p.fromScene(s, .02).texture; p.dispose();
}
const key = new T.DirectionalLight(0xfff0dc, 2.05), K = V(-9, 17, 11);
key.castShadow = true; key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
Object.assign(key.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 2, far: 60 }); key.shadow.bias = -.0004; key.shadow.normalBias = .03; key.shadow.radius = 5;
scene.add(key, key.target, new T.HemisphereLight(0xfff4e6, 0x402018, .28));

/* ---------- materials ---------- */
const std = (c, r = .7, m = 0, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: lin(c), roughness: r, metalness: m, envMapIntensity: .42 }, o));
const gloss = (c, r = .32) => new T.MeshPhysicalMaterial({ color: lin(c), roughness: r, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .55 });
const M = {
  brass: std('#e2ab52', .22, 1, { envMapIntensity: 1.35 }), pearl: gloss('#f3e3cf', .2), paper: std('#fff4e6', .6),
  set: std('#7c1128', .62), deep: std('#7c1128', .7), lite: std('#7c1128', .55), ink: std(C.ink, .45),
  lac: gloss(C.lac), pea: gloss(C.pea), man: gloss(C.man), ama: gloss(C.ama), leaf: gloss(C.leaf), ind: gloss(C.ind)
};
/* backdrop: a lit studio sweep in the colour of the current set */
const back3 = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
  depthTest: false, depthWrite: false, uniforms: { c: { value: new T.Color() }, a: { value: 1 }, e: { value: .66 } },
  vertexShader: 'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,1.,1.);}',
  fragmentShader: 'varying vec2 v;uniform vec3 c;uniform float a,e;float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}void main(){vec2 p=vec2(v.x*a,v.y-.18);float d=length(p*vec2(.62,1.));float k=mix(1.+(1.-e)*.45,e,smoothstep(.0,1.55,d));gl_FragColor=vec4(c*k+(h(gl_FragCoord.xy)-.5)/170.,1.);}'
}));
back3.frustumCulled = false; back3.renderOrder = -10; scene.add(back3);
const floor = new T.Mesh(new T.PlaneGeometry(150, 150), new T.ShadowMaterial({ opacity: .42 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

const mesh = (g, m, x = 0, y = 0, z = 0, cast = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; return o; };
const rbox = (w, h, d, r, m, x, y, z) => mesh(new T.RoundedBoxGeometry(w, h, d, 4, r), m, x, y, z);
const cyl = (r, h, m, x, y, z, n = 40) => mesh(new T.CylinderGeometry(r, r, h, n), m, x, y, z);
const tor = (R0, r, m, x, y, z) => mesh(new T.TorusGeometry(R0, r, 18, 90), m, x, y, z);

/* ---------- the path ---------- */
const HX = 282, HZ = -2, HR = 5.2, QX = 446;
const pts = [[-1.5, 8.7, 4.6], [3, 7.7, 5.2], [9, 5.4, 4.4], [15.5, 3.5, 1.8], [22, 3, 0], [30, 3, 0], [38, 3, 0],
  [46, 3.3, 1.6], [54, 3, 1.4], [60, 2.8, 1.4], [67, 2.9, 1.4], [75, 3, 1.5], [82, 2.5, 1.7], [90, 2.4, 1.8], [98, 2.6, 1.5],
  [107, 2.6, .5], [113, 3.1, 0], [119, 5.3, 0], [125, 8, 0], [130, 9.2, 0], [138, 6.9, .6], [146, 3.6, .4], [152, 2.75, 0], [160, 2.75, 0],
  [170, 3.6, 1], [176, 2.8, 1.8], [182, 2.6, 2], [190, 2.9, 1.5], [200, 3, 1.4], [206, 2.4, 2.2], [212, 2.3, 2.2], [220, 2.6, 1.6],
  [230, 3.8, .4], [236, 4.4, 0], [242, 4.4, 0], [248, 4.3, 0], [258, 3.2, 1.6], [268, 2.4, 3], [275, 2.2, HZ + HR]];
for (let i = 0; i <= 36; i++) { const a = i * Math.PI / 6; pts.push([HX + HR * Math.sin(a), 2.3 + 10.4 * i / 36, HZ + HR * Math.cos(a)]); }
pts.push([290, 12.8, 3], [300, 11, 2.4], [312, 6.8, 1.6], [324, 4, 1]);
for (const x of [340, 364, 388, 412]) pts.push([x - 8, 3.1, 1], [x, 2.7, 1.8], [x + 8, 3.1, 1]);
pts.push([431, 2.6, -1]);
for (const [x, y] of [[-3, 3], [-2.3, 5.1], [0, 6.2], [2.5, 5.1], [3.1, 3], [1.7, 1.1], [.2, -.4], [0, -2.6]]) pts.push([QX + x * 1.75, 2.4, -y * 1.75]);
pts.push([QX, 2.3, 10], [452, 2.3, 14.5], [464, 2.3, 13], [476, 2.4, 8], [484, 2.5, 5.6], [491, 2.5, 5]);

const UP = V(0, 1, 0);
const sample = (curve, step, closed) => {
  curve.arcLengthDivisions = 5000; const len = curve.getLength(), n = Math.round(len / step), P = curve.getSpacedPoints(n), S = [], U = [];
  for (let i = 0; i <= n; i++) { const a = P[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = P[closed ? (i + 1) % n : Math.min(n, i + 1)], t = b.clone().sub(a).normalize(), s = t.clone().cross(UP).normalize(); S.push(s); U.push(s.clone().cross(t).normalize()); }
  return { P, S, U, n, len, step: len / n };
};
const at = (c, d, o) => { const f = clamp(d / c.step, 0, c.n - .001), i = f | 0, k = f - i; o.p.lerpVectors(c.P[i], c.P[i + 1], k); o.u.lerpVectors(c.U[i], c.U[i + 1], k); o.s.lerpVectors(c.S[i], c.S[i + 1], k); return o; };
const spot = () => ({ p: V(0, 0, 0), u: V(0, 1, 0), s: V(0, 0, 1) });

/* twin brass tubes, cross wires and posts for any sampled curve */
const GA = .33, RR = .062, BALL = .5, LIFT = Math.sqrt((BALL + RR) ** 2 - GA * GA);
const world = new T.Group(); scene.add(world);
const wires = [], posts = [];
const rail = (c, o = {}) => {
  const N = 8, chunk = 160, every = Math.max(1, Math.round(.22 / c.step));
  for (let a = 0; a < c.n; a += chunk) {
    const b = Math.min(c.n, a + chunk), ids = []; for (let i = a; i < b; i += every) ids.push(i); ids.push(b);
    const pos = [], nor = [], ix = [];
    for (const sd of [-GA, GA]) {
      const base = pos.length / 3;
      ids.forEach((i, r) => { const p = c.P[i], s = c.S[i], u = c.U[i]; for (let j = 0; j < N; j++) { const q = j / N * 6.2832, x = Math.cos(q), y = Math.sin(q), nx = s.x * x + u.x * y, ny = s.y * x + u.y * y, nz = s.z * x + u.z * y; nor.push(nx, ny, nz); pos.push(p.x + s.x * sd + nx * RR, p.y + s.y * sd + ny * RR, p.z + s.z * sd + nz * RR);
        if (r < ids.length - 1) { const e = base + r * N + j, f = base + r * N + (j + 1) % N; ix.push(e, e + N, f, f, e + N, f + N); } } });
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setIndex(ix);
    const m = mesh(g, M.brassD); world.add(m);
  }
  const w = Math.round(.95 / c.step); for (let i = w; i < c.n; i += w) wires.push([c.P[i], c.S[i], c.U[i]]);
  const q = Math.round((o.post || 5.5) / c.step); for (let i = Math.round(q / 2); i < c.n; i += q) if (!o.skip || !o.skip(c.P[i])) posts.push(c.P[i]);
};
M.brassD = M.brass.clone(); M.brassD.side = T.DoubleSide;

const main = sample(new T.CatmullRomCurve3(pts.map(p => V(...p)), false, 'centripetal'), .1);
const near = (x, y, z) => { let b = 0, m = 1e9; main.P.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2; if (d < m) { m = d; b = i; } }); return b * main.step; };
const inHelix = p => Math.abs(p.x - HX) < HR + .4 && p.y > 2.6;
rail(main, { skip: p => inHelix(p) || (p.x > 238 && p.x < 246) || (p.x > 112 && p.x < 129 && p.y > 3) });

/* hero sculpture: closed loops that never stop */
const loops = [
  a => V(8.6 * Math.cos(a) + 5.5, 5.4 + 2.6 * Math.sin(2 * a + .5), 4.4 * Math.sin(a) - 1),
  a => V(6.2 * Math.cos(a) + 6, 5 + 3.1 * Math.cos(3 * a + .4), 6.4 * Math.sin(a) - 2),
  a => V(11 * Math.cos(a) + 6.5, 3.2 + 1.5 * Math.sin(3 * a), 7.4 * Math.sin(a) - 3.4)
].map(f => { const p = []; for (let i = 0; i < 48; i++) p.push(f(i / 48 * Math.PI * 2)); const c = sample(new T.CatmullRomCurve3(p, true, 'centripetal'), .1, true); c.S[c.n] = c.S[0]; c.U[c.n] = c.U[0]; c.top = Math.max(...c.P.map(p => p.y)); rail(c, { post: 7.5 }); return c; });
{
  const m4 = new T.Matrix4(), tg = V(0, 0, 0), W = new T.InstancedMesh(new T.TorusGeometry(GA, .034, 6, 12, Math.PI), M.brass, wires.length);
  wires.forEach(([p, s, u], i) => { tg.crossVectors(u, s); m4.makeBasis(s.clone().negate(), u.clone().negate(), tg.clone().negate()); m4.setPosition(p); W.setMatrixAt(i, m4); });
  W.castShadow = true; W.frustumCulled = false; world.add(W);
  const Q = new T.InstancedMesh(new T.CylinderGeometry(.05, .05, 1, 10), M.brass, posts.length);
  posts.forEach((p, i) => { m4.makeScale(1, p.y - GA, 1); m4.setPosition(p.x, (p.y - GA) / 2, p.z); Q.setMatrixAt(i, m4); });
  Q.castShadow = true; Q.frustumCulled = false; world.add(Q);
  const F = new T.InstancedMesh(new T.CylinderGeometry(.24, .28, .08, 24), M.brass, posts.length);
  posts.forEach((p, i) => { m4.makeTranslation(p.x, .04, p.z); F.setMatrixAt(i, m4); }); F.frustumCulled = false; F.castShadow = true; world.add(F);
}
loader.set(.4); await tick();

/* balls */
const ballGeo = new T.SphereGeometry(BALL, 48, 32), bandGeo = new T.TorusGeometry(BALL * .985, .035, 10, 64);
const ball = new T.Group(); ball.add(mesh(ballGeo, M.pearl), mesh(bandGeo, M.brass)); scene.add(ball);
const rollers = []; [[0, 'pearl'], [0, 'lac'], [0, 'brass'], [1, 'man'], [1, 'pearl'], [1, 'pea'], [2, 'brass'], [2, 'ama'], [2, 'pearl'], [2, 'man']].forEach(([l, m], i) => { const b = mesh(ballGeo, M[m]); world.add(b); rollers.push({ b, c: loops[l], d: loops[l].len * ((i * .37 + .1) % 1) }); });

/* ---------- printed surfaces ---------- */
await Promise.race([Promise.all(['600 40px "Anek Latin"', '400 40px "Anek Latin"', '700 40px "Anek Latin"'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]).catch(() => {});
const F = (w, s) => `${w} ${s}px "Anek Latin","Segoe UI",sans-serif`;
const paint = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.rr = (x, y, a, b, r, col) => { g.fillStyle = col; g.beginPath(); g.roundRect ? g.roundRect(x, y, a, b, r) : g.rect(x, y, a, b); g.fill(); };
  g.tx = (s, x, y, size, col, wt = 600, al = 'left', st = 'semi-expanded') => { g.font = F(wt, size); try { g.fontStretch = st; } catch (e) {} g.textAlign = al; g.fillStyle = col; g.fillText(s, x, y); };
  g.ci = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  f(g, w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; };
const print = (t, o = {}) => new T.MeshStandardMaterial(Object.assign({ map: t, color: new T.Color(.84, .84, .84), roughness: .5, envMapIntensity: .45 }, o));
const face = (w, h, t, x, y, z, o) => mesh(new T.PlaneGeometry(w, h), print(t, o), x, y, z, false);

/* ---------- the sets ---------- */
const ST = {};
const set = (id, x, y, z, o, build) => { const g = new T.Group(); g.position.set(x, 0, z); world.add(g); ST[id] = Object.assign({ id, g, d: near(x, y, z + (o.pz || 0)), f: V(x, y, z + (o.pz || 0)), act: build(g) || (() => {}) }, o); };

/* 1 software: a flower shop's website builds itself, a click on it becomes an order on the owner's phone */
set('software', 31, 3, 0, { pre: -7.5, post: 2.5 }, g => {
  const petal = new T.SphereGeometry(1, 24, 16);
  const flower = (n, r, m, core) => { const o = new T.Group(); for (let i = 0; i < n; i++) { const p = mesh(petal, M[m]), a = i / n * Math.PI * 2; p.scale.set(r * .23, r * .4, r * .09); p.position.set(Math.sin(a) * r * .56, Math.cos(a) * r * .56, r * .06 * (i % 2)); p.rotation.z = -a; o.add(p); } const c = mesh(petal, M[core], 0, 0, r * .1); c.scale.set(r * .25, r * .25, r * .16); o.add(c); return o; };
  /* desk and screen */
  g.add(rbox(13.6, 1.9, 4.6, .18, M.set, 2.5, .95, -4.7), cyl(1.5, .16, M.brass, 1.1, 1.98, -5.3, 70), cyl(.3, 1.5, M.brass, 1.1, 2.6, -5.5));
  const pc = new T.Group(); pc.position.set(1.1, 6.15, -5.2); pc.rotation.y = -.05; g.add(pc);
  const page = paint(1400, 900, (c, w, h) => { c.fillStyle = '#fff1dd'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9b98c'; c.lineWidth = 4; c.setLineDash([14, 12]); const k = w / 8.7, box = (x, y, a, b) => c.strokeRect(w / 2 + (x - a / 2) * k, h / 2 - (y + b / 2) * k, a * k, b * k); box(0, 2.38, 8.2, .52); box(-1.75, .78, 4.7, 2.3); box(2.5, 1.12, 3.2, 1.5); box(1.8, -.05, 1.8, .52); [-2.78, 0, 2.78].forEach(x => box(x, -1.63, 2.6, 1.95)); });
  pc.add(rbox(9.2, 6.1, .4, .16, M.ink, 0, 0, -.22), rbox(9.3, 6.2, .24, .12, M.brass, 0, 0, -.26), face(8.8, 5.68, page, 0, 0, -.012));
  /* page pieces: size, resting place, print, extras */
  const col = { pearl: '#fffaf2', man: '#f2a91f', ama: '#b3206b' }, parts = [];
  const part = (w, h, x, y, m, draw, extra) => { const o = new T.Group(), px = 170; o.add(rbox(w, h, .13, .06, M[m], 0, 0, .065)); if (draw) o.add(face(w - .1, h - .1, paint(Math.round(w * px), Math.round(h * px), (c, W, H) => { c.fillStyle = col[m]; c.fillRect(0, 0, W, H); draw(c, W, H); }), 0, 0, .134)); if (extra) extra(o); pc.add(o); parts.push({ o, x, y }); return o; };
  part(8.2, .52, 0, 2.38, 'pearl', (c, W, H) => { c.ci(44, H / 2, 18, '#b3206b'); c.tx('Malar Flowers', 78, H / 2 + 14, 38, '#2b0d12', 700); ['Bouquets', 'Weddings', 'Visit us'].forEach((s, i) => c.tx(s, W - 560 + i * 190, H / 2 + 11, 29, '#2b0d12', 500)); });
  let big; part(4.7, 2.3, -1.75, .78, 'man', null, o => { big = flower(11, 1.02, 'pearl', 'ama'); big.position.set(-.95, -.02, .24); const b2 = flower(8, .62, 'ama', 'man'); b2.position.set(.75, .42, .2); const b3 = flower(7, .46, 'lac', 'pearl'); b3.position.set(1.65, -.5, .18); o.add(big, b2, b3); o.userData.spin = [big, b2, b3]; });
  part(3.2, 1.5, 2.5, 1.12, 'pearl', (c, W, H) => { c.tx('Fresh flowers,', 22, 92, 70, '#2b0d12', 700); c.tx('at your door', 22, 166, 70, '#2b0d12', 700); c.tx('Order before noon for today', 24, 220, 33, '#2b0d12', 400); });
  const btn = part(1.8, .52, 1.8, -.05, 'ama', (c, W, H) => c.tx('Order now', W / 2, H / 2 + 13, 41, '#fff6ea', 600, 'center'));
  [['Daisy', '$12', 'pearl', 'man'], ['Rose', '$24', 'lac', 'man'], ['Aster', '$18', 'ind', 'man']].forEach(([n, p, a, b], i) => part(2.6, 1.95, (i - 1) * 2.78, -1.63, 'pearl', (c, W, H) => { c.rr(0, 0, W, H * .67, 0, ['#0f6a80', '#f6c9b0', '#f2c76a'][i]); c.tx(n, 18, H - 32, 46, '#2b0d12', 600); c.tx(p, W - 18, H - 32, 46, '#b3206b', 700, 'right'); }, o => { const f = flower(9, .56, a, b); f.position.set(0, .3, .2); o.add(f); o.userData.spin = [f]; }));
  /* pointer */
  const as = new T.Shape(); [[0, 0], [0, -1.5], [.36, -1.17], [.62, -1.76], [.92, -1.63], [.66, -1.05], [1.12, -1.02]].forEach(([x, y], i) => i ? as.lineTo(x, y) : as.moveTo(x, y)); as.closePath();
  const arrow = mesh(new T.ExtrudeGeometry(as, { depth: .1, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 4 }), M.ink), rim = mesh(new T.ExtrudeGeometry(as, { depth: .06, bevelEnabled: true, bevelSize: .12, bevelThickness: .04, bevelSegments: 4 }), M.pearl, 0, 0, -.06), ptrG = new T.Group(); ptrG.add(arrow, rim); ptrG.scale.setScalar(.62); pc.add(ptrG);
  /* the owner's phone */
  const ph = new T.Group(); ph.position.set(7.35, 4.85, -3.6); ph.rotation.set(-.05, -.2, 0); g.add(ph, rbox(2, .3, 1.3, .1, M.brass, 7.35, 2.02, -3.65));
  const app = paint(620, 1240, (c, w, h) => { c.fillStyle = '#fff6ea'; c.fillRect(0, 0, w, h); c.tx('Orders today', 44, 330, 52, '#2b0d12', 500); c.tx('128', 44, 490, 170, '#2b0d12', 700); for (let i = 0; i < 7; i++) { const b = 70 + [40, 90, 60, 130, 110, 170, 200][i]; c.rr(44 + i * 78, 820 - b, 56, b, 12, i == 6 ? '#b3206b' : '#0f6a80'); } [['Asha', 'Packed', '#1f7a55'], ['Daniel', 'On the way', '#0f6a80'], ['Meera', 'Delivered', '#b3206b']].forEach(([a, b, k], i) => { c.ci(78, 918 + i * 100, 32, k); c.tx(a, 132, 932 + i * 100, 42, '#2b0d12'); c.tx(b, w - 44, 932 + i * 100, 36, k, 500, 'right'); }); });
  ph.add(rbox(2.9, 5.6, .34, .17, M.ink), rbox(2.98, 5.68, .22, .11, M.brass), face(2.66, 5.32, app, 0, 0, .176, { roughness: .28 }), rbox(.8, .17, .04, .02, M.ink, 0, 2.44, .182));
  const note = new T.Group(); note.add(rbox(2.95, .82, .14, .07, M.lac, 0, 0, 0), face(2.8, .7, paint(700, 175, (c, w, h) => { c.fillStyle = '#a3162f'; c.fillRect(0, 0, w, h); c.tx('New order', 28, 76, 58, '#fff6ea', 700); c.tx('Rose bouquet, $24', 28, 138, 44, '#fff6ea', 400); }), 0, 0, .074)); ph.add(note);
  return (d, t) => {
    parts.forEach(({ o, x, y }, i) => { const k = ss(-20 + i * 1.35, -13.4 + i * 1.35, d), e = 1 - k, bob = Math.sin(t * 1.1 + i * 1.7) * .07 * e; o.position.set(x * (1 + .2 * e), y * (1 + .16 * e) + bob, .01 + e * (2.1 + (i % 3) * .5)); o.scale.setScalar(Math.max(.001, out(ss(-22 + i * 1.1, -17 + i * 1.1, d)))); (o.userData.spin || []).forEach((f, j) => f.rotation.z = t * (j % 2 ? -.22 : .18) + d * .04); });
    const go = ss(-5, -.6, d), click = Math.exp(-((d - .35) ** 2) / .12); ptrG.position.set(mix(4.1, 2.15, go), mix(2.3, -.06, go) + Math.sin(go * Math.PI) * .35, .34 + .3 * (1 - go) - .12 * click); ptrG.visible = d > -9; ptrG.scale.setScalar(.62 * ss(-9, -6.5, d) + .001); btn.position.z -= .09 * click;
    const n = back(ss(.6, 2.3, d)); note.scale.setScalar(Math.max(.001, n)); note.position.set(0, 1.88, .34); ph.rotation.z = Math.sin(clamp((d - .6) / 1.8) * Math.PI * 6) * .018 * (1 - ss(.6, 2.6, d)); ph.position.y = 4.95;
  };
});
loader.set(.48); await tick();

/* 2 CRM: a contact wheel that the ball spins */
set('crm', 60, 2.8, 0, { pre: -6, post: 5, pz: 1.4 }, g => {
  const names = [['Asha', 'Call back today', '#b3206b'], ['Daniel', 'Quote sent', '#0f6a80'], ['Meera', 'New lead', '#f2a91f'], ['Oliver', 'Visit on Friday', '#3348ad'], ['Farah', 'Paid', '#1f7a55'], ['Kavin', 'Follow up', '#a3162f']];
  const tex = names.map(([n, s, k]) => paint(720, 440, (c, w, h) => { c.fillStyle = '#fff6ea'; c.fillRect(0, 0, w, h); c.rr(0, 0, w, 84, 0, k); c.ci(116, 214, 68, k); c.tx(n[0], 116, 240, 78, k == '#f2a91f' ? '#2b0d12' : '#fff', 600, 'center'); c.tx(n, 216, 206, 72, '#2b0d12'); c.tx(s, 216, 262, 40, '#2b0d12', 400); [0, 1].forEach(i => c.rr(48, 324 + i * 42, i ? 380 : 560, 18, 9, '#ead9c3')); }));
  const cards = [], wheel = new T.Group(), N = 26, w = 4.5, h = 2.75, gg = new T.BoxGeometry(w, h, .035), tab = new T.BoxGeometry(.8, .22, .035);
  for (let i = 0; i < N; i++) { const a = new T.Group(), m = print(tex[i % 6], { side: T.DoubleSide }), o = mesh(gg, M.paper, 0, 1.15 + h / 2, 0), f1 = mesh(new T.PlaneGeometry(w, h), m, 0, 1.15 + h / 2, .019, false), f2 = f1.clone(); f2.position.z = -.019; f2.rotation.y = Math.PI; f2.rotation.z = 0; a.add(o, f1, f2, mesh(tab, M[['ama', 'pea', 'man', 'ind', 'leaf', 'lac'][i % 6]], -1.7 + (i % 5) * .85, 1.15 + h + .1, 0)); a.userData.a = i / N * Math.PI * 2; wheel.add(a); cards.push(a); }
  const ax = cyl(1.12, 4.7, M.brass, 0, 3.7, -3.7); ax.rotation.z = Math.PI / 2; g.add(ax);
  wheel.position.set(0, 3.7, -3.7); g.add(wheel);
  for (const s of [-1, 1]) { const a = cyl(1.5, .22, M.lite, s * 2.6, 3.7, -3.7); a.rotation.z = Math.PI / 2; const l = rbox(.34, 3.9, 1.1, .1, M.lite, s * 2.75, 1.9, -3.7), k = cyl(.42, .5, M.brass, s * 2.9, 3.7, -3.7); k.rotation.z = Math.PI / 2; g.add(a, l, k); }
  g.add(rbox(8.4, .5, 4.4, .16, M.set, 0, .25, -3.7));
  const TP = Math.PI * 2; return d => cards.forEach(a => { let q = (a.userData.a + d * .2 + .05) % TP; if (q < 0) q += TP; if (q > Math.PI) q -= TP; a.rotation.x = q > 0 ? q + 1.15 * ss(0, .2, q) * (1 - q / Math.PI) : q; });
});
loader.set(.54); await tick();

/* 3 AI automation: one enquiry tips the whole line of dominoes */
set('ai', 90, 2.4, 0, { pre: -8, post: 6, pz: 1.8 }, g => {
  const lab = ['Enquiry', 'Reply', 'Reminder', 'Visit', 'Quote', 'Invoice', 'Receipt', 'Report'], N = 15, h = 3.5, gap = 1.42, cols = ['lac', 'paper', 'pea', 'paper', 'ama', 'paper', 'ind', 'paper'];
  const tiles = []; g.add(rbox(N * gap + 3.4, .7, 4.4, .16, M.set, 0, .35, -3.4));
  for (let i = 0; i < N; i++) { const p = new T.Group(), k = i % 8, pale = k % 2, o = rbox(.36, h, 2.6, .1, M[cols[k]], -.18, h / 2, 0);
    const tx = paint(520, 700, (c, w, hh) => { c.fillStyle = pale ? '#fff4e6' : C[cols[k]]; c.fillRect(0, 0, w, hh); const ink = pale ? '#2b0d12' : '#fff6ea'; c.tx(lab[k], w / 2, 190, 104, ink, 600, 'center'); c.strokeStyle = ink; c.lineWidth = 12; c.beginPath(); c.arc(w / 2, 420, 104, 0, 7); c.stroke(); c.beginPath(); c.moveTo(w / 2 - 46, 424); c.lineTo(w / 2 - 10, 460); c.lineTo(w / 2 + 52, 384); c.stroke(); });
    const f = face(2.3, 3.1, tx, -.365, h / 2, 0, { roughness: .4 }); f.rotation.y = -Math.PI / 2; p.add(o, f); p.position.set(-N * gap / 2 + i * gap + .5, .7, -3.4); g.add(p); tiles.push(p); }
  const lean = Math.acos(clamp((gap - .36) / h)), rest = Math.PI / 2 - lean;
  return d => tiles.forEach((p, i) => { const q = ss(i * .62, i * .62 + 2.4, d + 7.4), last = i == N - 1; p.rotation.z = -q * (last ? Math.PI / 2 : Math.PI / 2 - Math.asin(clamp(.36 / gap)) * .98); });
});
loader.set(.6); await tick();

/* 4 SEO: result number ten climbs to number one, through the magnifying glass */
set('seo', 121, 6.2, 0, { pre: -10, post: 8 }, g => {
  const cols = []; for (let i = 0; i < 10; i++) { const n = 10 - i, x = -9.4 + i * 1.95, h = 1.2 + i * .9, o = new T.Group(), top = n == 1;
    const tx = paint(256, 256, (c, w) => { c.clearRect(0, 0, w, w); c.tx('' + n, w / 2, 196, 200, top ? '#2b0d12' : '#fff3e2', 600, 'center'); });
    o.add(rbox(1.75, h, 2.4, .12, top ? M.man : i % 2 ? M.lite : M.set, 0, h / 2, 0)); const f = face(1.3, 1.3, tx, 0, h - .95, 1.212, { transparent: true }); o.add(f); o.position.set(x, 0, -2.9); g.add(o); cols.push([o, h]); }
  const lens = new T.Group(), ring = tor(2.5, .24, M.brass), rim = tor(2.28, .07, M.pearl); lens.add(ring, rim);
  const ha = cyl(.2, 1.3, M.brass, 0, -3.2, 0), hb = cyl(.36, 4.4, M.lac, 0, -5.9, 0); lens.add(ha, hb);
  lens.position.set(8.6, 9.75, 0); lens.rotation.y = Math.PI / 2; lens.rotation.order = 'YXZ'; g.add(lens);
  return (d, t) => { cols.forEach(([o, h], i) => { const k = back(ss(-17 + i * 1.7, -10 + i * 1.75, d)); o.position.y = -(1 - k) * (h + .3); }); lens.rotation.x = 0; lens.rotation.y = Math.PI / 2 + .25 + Math.sin(t * .6) * .05; };
});
loader.set(.66); await tick();

/* 5 Meta ads: the target narrows until only the right people are left */
set('ads', 154, 2.75, 0, { pre: -5.4, post: 2.6 }, g => {
  const rings = [2.55, 2, 1.5, 1.02].map((r, i) => { const o = new T.Group(), a = tor(r, .24, i % 2 ? M.paper : M.lac); o.add(a); o.rotation.y = Math.PI / 2; o.position.set(-4.1 + i * 1.35, 3.21, 0); g.add(o); return o; });
  const feed = paint(640, 2048, (c, w, h) => { c.fillStyle = '#fff6ea'; c.fillRect(0, 0, w, h); const X = 462, sh = p => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); };
    const art = [y => { c.ci(X, y, 132, '#fff6ea'); c.ci(X, y, 104, '#5a2a16'); c.ci(X, y, 84, '#8a4a24'); c.ci(X - 18, y - 12, 34, '#f0d3a4'); c.ci(X + 22, y - 12, 34, '#f0d3a4'); c.fillStyle = '#f0d3a4'; sh([[X - 46, y + 8], [X + 50, y + 8], [X + 2, y + 56]]); },
      y => { c.fillStyle = '#f2a91f'; sh([[X - 60, y - 120], [X - 132, y - 74], [X - 100, y - 14], [X - 72, y - 30], [X - 72, y + 124], [X + 72, y + 124], [X + 72, y - 30], [X + 100, y - 14], [X + 132, y - 74], [X + 60, y - 120]]); c.ci(X, y - 122, 40, '#0f6a80'); c.rr(X - 72, y + 20, 144, 26, 0, '#fff6ea'); },
      y => { c.save(); c.translate(X, y); c.rotate(-.5); c.rr(-118, -13, 236, 26, 8, '#fff6ea'); for (const q of [-1, 1]) { c.rr(q * 92 - 20, -70, 40, 140, 14, '#f2a91f'); c.rr(q * 130 - 13, -48, 26, 96, 10, '#f2a91f'); } c.restore(); }];
    [['#b5431a', 'Corner Cafe', 'New', 'menu', 'Order now'], ['#0f6a80', 'Cotton House', 'Summer', 'sale', 'Shop now'], ['#b3206b', 'Fit Studio', 'Free', 'trial', 'Sign up']].forEach(([k, n, a, b, u], i) => { const y = i * 683; c.ci(62, y + 64, 32, k); c.tx(n, 112, y + 60, 36, '#2b0d12', 600); c.tx('Sponsored', 112, y + 94, 25, '#7a5a50', 400); c.rr(0, y + 120, w, 430, 0, k); art[i](y + 330); c.tx(a, 40, y + 226, 66, '#fff6ea', 700); c.tx(b, 40, y + 296, 66, '#fff6ea', 700); c.rr(40, y + 440, 236, 76, 38, '#fff6ea'); c.tx(u, 158, y + 490, 36, '#2b0d12', 600, 'center'); c.tx(['214 likes', '1,080 likes', '356 likes'][i], 100, y + 624, 32, '#2b0d12', 500); c.fillStyle = '#d3203c'; c.ci(50, y + 604, 13, '#d3203c'); c.ci(72, y + 604, 13, '#d3203c'); c.fillStyle = '#d3203c'; sh([[38, y + 609], [84, y + 609], [61, y + 636]]); }); });
  feed.wrapT = T.RepeatWrapping; feed.repeat.set(1, .62);
  const ph = new T.Group(); ph.add(rbox(4.7, 9.4, .5, .24, M.ink), rbox(4.82, 9.5, .34, .17, M.brass), rbox(1.1, .24, .05, .02, M.ink, 0, 4.2, .262)); const scr = new T.Mesh(new T.PlaneGeometry(4.36, 9.04), new T.MeshStandardMaterial({ map: feed, color: new T.Color(.2, .2, .2), emissive: new T.Color(.78, .78, .78), emissiveMap: feed, roughness: .34, envMapIntensity: .3 })); scr.material.toneMapped = false; scr.position.z = .258; scr.receiveShadow = true; ph.add(scr);
  ph.scale.setScalar(.8); ph.position.set(4.5, 1.45 + 3.8, -2.9); ph.rotation.y = -.24; g.add(ph, rbox(6.4, 1.4, 3.4, .16, M.set, 4.5, .7, -3));
  const hs = new T.Shape(); hs.moveTo(0, -.55); hs.bezierCurveTo(-1.15, .2, -.6, 1, 0, .42); hs.bezierCurveTo(.6, 1, 1.15, .2, 0, -.55); const hg = new T.ExtrudeGeometry(hs, { depth: .22, bevelEnabled: true, bevelSize: .1, bevelThickness: .1, bevelSegments: 5, curveSegments: 20 }); hg.center();
  const hearts = [0, 1, 2, 3, 4, 5, 6].map(i => { const o = mesh(hg, i % 3 ? M.lac : M.pearl); g.add(o); return o; });
  return (d, t) => { feed.offset.y = -(t * .035 + d * .03); rings.forEach((o, i) => { const k = out(ss(-16 + i, -7 + i * 1.6, d)); o.scale.setScalar(mix(2.6, 1, k)); o.rotation.x = (1 - k) * 1.6; }); hearts.forEach((o, i) => { const q = (t * .11 + i / 7) % 1, s = Math.sin(q * Math.PI) ** .5 * (.5 + (i % 3) * .16) * ss(-6, 0, d); o.scale.setScalar(Math.max(.001, s)); o.position.set(4.5 + (i % 2 ? 2.7 : -2.75) + Math.sin(t * .7 + i * 2) * .25, 2.4 + q * 6.6, -2.5 + (i % 3) * .3); o.rotation.y = Math.sin(t + i) * .5; }); };
});
loader.set(.72); await tick();

/* 6 video: the clapper shuts, the film strip runs on */
set('video', 182, 2.6, 0, { pre: -6, post: 5, pz: 2 }, g => {
  const b = new T.Group(), face1 = paint(1200, 740, (c, w, h) => { c.fillStyle = '#2b0d12'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff3e2'; c.lineWidth = 6; for (const y of [210, 430]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } for (const x of [400, 800]) { c.beginPath(); c.moveTo(x, 210); c.lineTo(x, 430); c.stroke(); } c.tx('Your launch film', 44, 140, 96, '#fff3e2'); [['Scene', '4'], ['Take', '1'], ['Roll', '12']].forEach(([a, n], i) => { c.tx(a, 44 + i * 400, 264, 36, '#e3b563', 500); c.tx(n, 44 + i * 400, 400, 130, '#fff3e2'); }); c.tx('Cut for phone, TV and stage', 44, 590, 54, '#fff3e2', 400); });
  const stripe = paint(1200, 120, (c, w, h) => { c.fillStyle = '#fff3e2'; c.fillRect(0, 0, w, h); c.fillStyle = '#2b0d12'; for (let i = -1; i < 9; i++) { c.beginPath(); c.moveTo(i * 150, h); c.lineTo(i * 150 + 75, h); c.lineTo(i * 150 + 145, 0); c.lineTo(i * 150 + 70, 0); c.fill(); } });
  b.add(rbox(8.2, 5.1, .4, .12, M.ink, 0, 0, 0), face(8, 4.93, face1, 0, 0, .206)); const s1 = new T.Group(); s1.add(rbox(8.2, .82, .4, .1, M.ink, 4.1, .41, 0), face(8, .78, stripe, 4.1, .41, .206)); const s2 = s1.clone(); s1.position.set(-4.1, 2.58, 0); s2.position.set(-4.1, 3.42, 0); b.add(s1, s2, (() => { const p = cyl(.3, .6, M.brass, -3.8, 3.4, 0); p.rotation.x = Math.PI / 2; return p; })());
  b.position.set(0, 4.4, -3.4); b.rotation.set(-.05, .12, 0); g.add(b);
  const strip = paint(1024, 256, (c, w, h) => { c.fillStyle = '#e3b563'; c.fillRect(0, 0, w, h); const k = ['#0f6a80', '#b3206b', '#b5431a', '#3348ad']; k.forEach((q, i) => { c.rr(i * 256 + 12, 46, 232, 164, 10, q); c.ci(i * 256 + 60 + i * 44, 150 - Math.sin(i * 1.05) * 54, 26, '#fff6ea'); c.rr(i * 256 + 12, 178, 232, 32, 0, 'rgba(0,0,0,.25)'); }); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 32; i++) { c.rr(i * 32 + 8, 12, 16, 20, 4, '#000'); c.rr(i * 32 + 8, 224, 16, 20, 4, '#000'); } });
  strip.wrapS = T.RepeatWrapping; strip.repeat.set(5, 1);
  const n = 220, gg = new T.PlaneGeometry(1, 1, n, 1), P = gg.attributes.position, curve = new T.CatmullRomCurve3([V(-15, 6.4, -9), V(-10, 8.8, -6), V(-5, 9.6, -6.5), V(2, 9.2, -6), V(7.5, 6, -4.4), V(7.6, 2.4, -1.4), V(11, 1.6, -2.6), V(14, 4.5, -5), V(17, 6.5, -9)]), cp = curve.getSpacedPoints(n), wd = V(0, 0, 0);
  for (let i = 0; i <= n; i++) { const f = i / n, tw = Math.sin(f * 9) * .7; wd.set(0, Math.cos(tw), Math.sin(tw)).multiplyScalar(.95); P.setXYZ(i, cp[i].x + wd.x, cp[i].y + wd.y, cp[i].z + wd.z); P.setXYZ(i + n + 1, cp[i].x - wd.x, cp[i].y - wd.y, cp[i].z - wd.z); } gg.computeVertexNormals();
  g.add(mesh(gg, print(strip, { side: T.DoubleSide, alphaTest: .5, roughness: .28 })));
  return (d, t) => { gg.setDrawRange(0, 6 * Math.round(n * ss(-23, -9, d))); strip.offset.x = -(t * .05 + d * .02); const o = d < -.4 ? .5 * ss(-14, -5, d) : .5 * (1 - ss(-.4, .5, d)); s2.rotation.z = o; b.rotation.z = -.02 + .03 * Math.exp(-Math.max(0, d - .5) * 1.2) * Math.sin(Math.max(0, d - .5) * 9); };
});
loader.set(.78); await tick();

/* 7 posters: they drop and unroll as the ball passes */
set('posters', 212, 2.3, 0, { pre: -7, post: 5, pz: 2.2 }, g => {
  const W = 720, H = 1020, art = [
    c => { c.fillStyle = '#f2a91f'; c.fillRect(0, 0, W, H); for (let i = 7; i > 0; i--) c.ci(W / 2, 590, i * 46, i % 2 ? '#a3162f' : '#fff3e2'); c.tx('Opening', 48, 150, 150, '#2b0d12', 700); c.tx('day', 48, 270, 150, '#2b0d12', 700); c.tx('Sunday, 10 in the morning', 48, 978, 50, '#2b0d12', 500); },
    c => { c.fillStyle = '#0d4c5e'; c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { c.save(); c.translate(W / 2, 560); c.rotate(i / 9 * Math.PI * 2); c.fillStyle = i % 2 ? '#f2a91f' : '#fff3e2'; c.beginPath(); c.ellipse(0, -190, 62, 170, 0, 0, 7); c.fill(); c.restore(); } c.ci(W / 2, 560, 74, '#b3206b'); c.tx('Festival offer', W / 2, 130, 104, '#fff3e2', 700, 'center'); c.tx('Buy two, gift one', W / 2, 960, 60, '#fff3e2', 500, 'center'); },
    c => { c.fillStyle = '#fff3e2'; c.fillRect(0, 0, W, H); c.fillStyle = '#a3162f'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, 560); c.lineTo(W, 300); c.lineTo(W, H); c.fill(); c.tx('Half', 40, 250, 270, '#a3162f', 800); c.tx('price', 40, 700, 250, '#fff3e2', 800); c.tx('This week only', 48, 950, 70, '#fff3e2', 500); },
    c => { c.fillStyle = '#b3206b'; c.fillRect(0, 0, W, H); for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++) { const q = (x + y) % 3; c.fillStyle = ['#f2a91f', '#fff3e2', '#7c1128'][q]; c.beginPath(); c.moveTo(48 + x * 156, 330 + y * 116); c.arc(48 + x * 156, 330 + y * 116, 110, 0, Math.PI / 2); c.fill(); } c.tx('Live music', 48, 140, 118, '#fff3e2', 700); c.tx('Beach road, 7 pm', 48, 230, 62, '#fff3e2', 400); c.tx('Free entry', 48, 970, 62, '#fff3e2', 600); }];
  const w = 3.5, h = 4.96, top = 8.4, bar = cyl(.07, 16.5, M.brass, 2.45, top + .12, -2.6); bar.rotation.z = Math.PI / 2; g.add(bar); for (const x of [-5.7, 10.6]) g.add(cyl(.09, top + .3, M.brass, x, (top + .3) / 2, -2.6), cyl(.5, .1, M.brass, x, .05, -2.6));
  const ps = art.map((f, i) => { const t = paint(W, H, f), o = new T.Group(), m = mesh(new T.PlaneGeometry(w, h), print(t, { side: T.DoubleSide, roughness: .55 }), 0, 0, 0), roll = cyl(1, w + .04, M.paper); roll.rotation.z = Math.PI / 2; const st = cyl(.085, w + .3, M.brass); st.rotation.z = Math.PI / 2; o.add(m, roll, st); o.position.set(-3.3 + i * 3.75, top, -2.6); g.add(o); return { o, m, t, roll, st }; });
  return (d, t) => ps.forEach(({ o, m, t: x, roll, st }, i) => { const k = Math.max(.02, out(ss(-13 + i * 3, -7 + i * 3.1, d))), r = Math.sqrt(1 - k) * .42 + .06; m.scale.y = k; m.position.y = -h * k / 2; x.repeat.y = k; x.offset.y = 1 - k; roll.scale.set(r, 1, r); roll.position.set(0, -h * k, r * .7); st.position.copy(roll.position); st.position.y -= r * .2; o.rotation.x = Math.sin(t * .9 + i) * .018 + (1 - k) * .12; });
});
loader.set(.84); await tick();

/* 8 logo: four pieces meet, and the ball completes the mark */
set('logo', 242, 4.4, 0, { pre: -10, post: 0 }, g => {
  const Y = 4.4 + LIFT, q = [['lac', 0], ['man', 1], ['pea', 2], ['ama', 3]].map(([m, i]) => { const a0 = .045, a1 = Math.PI / 2 - .045, s = new T.Shape(); s.absarc(0, 0, 3.5, a0 * .5, Math.PI / 2 - a0 * .5, false); s.absarc(0, 0, 1.15, a1 - .05, a0 + .05, true); s.closePath();
    const o = mesh(new T.ExtrudeGeometry(s, { depth: .7, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 4, curveSegments: 40 }), M[m]); g.add(o); return o; });
  const far = [[9, 6, 3, 2], [-8, 5, 4, -2.4], [-9, -2.6, 3, 2.6], [8, -2.4, 5, -2]];
  const gl = new T.Group(); for (const r of [1.15, 3.5, 4.6]) gl.add(tor(r, .018, M.brass)); for (const a of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) { const c = cyl(.016, 12, M.brass); c.rotation.z = a; gl.add(c); } gl.position.set(0, Y, -3.3); g.add(gl);
  return d => { q.forEach((o, i) => { const k = 1 - out(ss(-17 + i * 1.2, -5 + i * 1.1, d)), f = far[i]; o.position.set(f[0] * k, Y + f[1] * k, -2.9 + f[2] * k); o.rotation.set(k * f[3], k * f[3] * .8, i * Math.PI / 2 + k * 2); }); gl.rotation.z = (1 - ss(-16, -2, d)) * 1.2; };
});

/* strategy: the spiral that climbs */
{
  const g = new T.Group(); g.position.set(HX, 0, HZ); world.add(g); g.add(cyl(.95, 13.6, M.set, 0, 6.8, 0, 60), cyl(2.6, .5, M.set, 0, .25, 0, 70), cyl(1.25, .3, M.brass, 0, 13.7, 0, 60));
  for (let i = 0; i < 36; i++) { const a = i * Math.PI / 6, l = HR - .95, o = cyl(.045, l, M.brass, Math.sin(a) * (.95 + l / 2), 2.3 + 10.4 * i / 36 - GA, Math.cos(a) * (.95 + l / 2), 8); o.rotation.set(0, 0, 0); o.quaternion.setFromUnitVectors(UP, V(Math.sin(a), 0, Math.cos(a))); g.add(o); }
  const discs = ['man', 'pearl', 'ama', 'pearl'].map((m, i) => { const t = paint(256, 256, c => { c.clearRect(0, 0, 256, 256); c.tx('' + (i + 1), 128, 196, 190, m == 'ama' ? '#fff3e2' : '#2b0d12', 600, 'center'); }), o = new T.Group(), c = cyl(1.2, .34, M[m], 0, 0, 0, 60); c.rotation.x = Math.PI / 2; o.add(c, face(1.7, 1.7, t, 0, 0, .18, { transparent: true })); o.position.set(0, 3.5 + i * 2.75, 1.25); const h = new T.Group(); h.add(o); g.add(h); return h; });
  const d0 = near(HX - 4, 2.25, HZ + HR), d1 = near(HX + 3, 12.75, HZ + HR);
  ST.strategy = { id: 'strategy', g, d0, d1, d: (d0 + d1) / 2, act: (d, t, D) => { const s = clamp((D - d0) / (d1 - d0)) * 3.999; discs.forEach((h, i) => { h.rotation.y = helixAz; const o = h.children[0], k = 1 + .16 * Math.max(0, 1 - Math.abs(s - i - .5) * 1.3); o.scale.setScalar(k); }); } };
}
let helixAz = 0;
loader.set(.9); await tick();

/* projects: real screens as objects, drawn by screens.js; sizes below are in screen pixels */
await Promise.race([Promise.all(['500 30px "Plus Jakarta Sans"', '800 30px "Plus Jakarta Sans"', '400 20px "DM Sans"', '700 20px "DM Sans"'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 3000))]).catch(() => {});
const sharp = (chunk, name) => T.ShaderChunk[chunk].replace(`texture2D( ${name}, vUv )`, `texture2D( ${name}, vUv, -.85 )`); /* picks the crisper copy of the print when it is seen small */
const glow = (t, cut) => { const m = new T.MeshStandardMaterial({ map: t, color: new T.Color(.2, .2, .2), emissive: new T.Color(.78, .78, .78), emissiveMap: t, roughness: .34, envMapIntensity: .3, transparent: !!cut, alphaTest: cut ? .03 : 0 }); m.toneMapped = false; t.anisotropy = R.capabilities.getMaxAnisotropy(); m.onBeforeCompile = p => { p.fragmentShader = p.fragmentShader.replace('#include <map_fragment>', sharp('map_fragment', 'map')).replace('#include <emissivemap_fragment>', sharp('emissivemap_fragment', 'emissiveMap')); }; return m; };
const round = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
const slab = (w, h, d, r, m, z = 0) => { const g = new T.ExtrudeGeometry(round(w, h, r), { depth: d, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 3, curveSegments: 14 }); g.translate(0, 0, z - d / 2); return mesh(g, m); };
/* a screen whose parts can lift off: lifts = [x0, y0, x1, y1, corner, slot colour] */
const device = (name, pw, ph, w, lifts) => {
  const k = w / pw, h = ph * k, g = new T.Group(), q = (small ? 1 : 2) * (pw > 1000 ? .9 : 1), view = (a, b, x, y, z, then) => paint(Math.round((x - a) * z), Math.round((y - b) * z), c => { c.scale(z, z); if (then) then(c); c.translate(-a, -b); SCREENS[name](c); });
  const base = paint(Math.round(pw * q), Math.round(ph * q), c => { c.scale(q, q); SCREENS[name](c); lifts.forEach(([a, b, x, y, r, col]) => c.rr(a, b, x - a, y - b, r, col)); });
  g.add(mesh(new T.PlaneGeometry(w, h), glow(base), 0, 0, 0, false));
  g.userData.parts = lifts.map(([a, b, x, y, r]) => { const pa = x - a, pb = y - b, o = new T.Group(), t = view(a, b, x, y, q * 1.25, c => { c.beginPath(); c.roundRect ? c.roundRect(0, 0, pa, pb, r) : c.rect(0, 0, pa, pb); c.clip(); }); o.add(slab(pa * k - .04, pb * k - .04, .06, Math.max(.02, r * k - .02), M.paper), mesh(new T.PlaneGeometry(pa * k, pb * k), glow(t, 1), 0, 0, .062, false)); o.position.set(((a + x) / 2 - pw / 2) * k, (ph / 2 - (b + y) / 2) * k, 0); o.userData.x = o.position.x; o.userData.y = o.position.y; g.add(o); return o; });
  return Object.assign(g, { w, h, view });
};
const phone = (name, w, lifts) => { const s = device(name, 738, 1600, w, lifts), o = new T.Group(); s.position.z = .19; o.add(slab(w + .3, s.h + .3, .3, .42, M.ink), slab(w + .36, s.h + .36, .16, .45, M.brass), s); const cam3 = cyl(.1, .03, M.ink, 0, s.h / 2 - .22, .2, 24); cam3.rotation.x = Math.PI / 2; o.add(cam3); return Object.assign(o, { parts: s.userData.parts, h: s.h + .3, view: s.view }); };
const mark = (s, col = 'teal') => { /* the Businz B, drawn from its logo */
  const P = (x, y) => [(x - 345) * s, (347 - y) * s], b = new T.Shape(), q = new T.Shape(), B = (h, ...a) => h.bezierCurveTo(...P(a[0], a[1]), ...P(a[2], a[3]), ...P(a[4], a[5]));
  b.moveTo(...P(201, 150)); b.lineTo(...P(432, 150)); B(b, 480, 150, 503, 180, 503, 216); B(b, 503, 272, 478, 318, 447, 349); B(b, 478, 380, 503, 424, 503, 474); B(b, 503, 514, 480, 543, 432, 543); b.lineTo(...P(201, 543)); B(b, 192, 543, 187, 538, 187, 529); b.lineTo(...P(187, 164)); B(b, 187, 155, 192, 150, 201, 150);
  q.moveTo(...P(266, 215)); q.lineTo(...P(414, 215)); B(q, 424, 215, 428, 222, 427, 232); B(q, 420, 300, 352, 316, 352, 350); B(q, 352, 384, 420, 400, 421, 470); B(q, 421, 480, 417, 485, 408, 485); q.lineTo(...P(264, 485)); B(q, 254, 485, 250, 480, 250, 470); B(q, 254, 400, 322, 384, 322, 350); B(q, 322, 316, 258, 300, 252, 232); B(q, 251, 222, 256, 215, 266, 215);
  const o = new T.Group(), e = d => ({ depth: d, bevelEnabled: true, bevelSize: .03, bevelThickness: .04, bevelSegments: 4, curveSegments: 24 }); o.add(mesh(new T.ExtrudeGeometry(b, e(.7)), M[col]), mesh(new T.ExtrudeGeometry(q, e(.8)), M.pearl)); return o;
};
M.teal = gloss('#0a5468', .28);
const plinth = (g, x, w) => g.add(rbox(w, 1, 4.2, .16, M.set, x, .5, -3.9)), dots = (g, a) => a.forEach(([m, x, r, z]) => g.add(mesh(new T.SphereGeometry(r, 40, 28), M[m], x, r, z)));
const wave = (d, i, a = -9, gap = 1.15) => out(ss(a + i * gap, a + 5 + i * gap, d));

/* 1 mobile app: the cards of the home screen rise off the phone */
set('p1', 340, 2.7, 0, { pre: -3, post: 2.6, pz: 1.8 }, g => {
  plinth(g, .4, 9.4); const slot = '#d3e6ec', p = phone('app', 5.05, [[37, 308, 700, 586, 48, slot], [37, 616, 357, 782, 42, slot], [380, 616, 700, 782, 42, slot], [37, 804, 357, 970, 42, slot], [380, 804, 700, 970, 42, slot], [37, 1100, 185, 1253, 38, slot], [208, 1100, 356, 1253, 38, slot], [379, 1100, 527, 1253, 38, slot], [550, 1100, 698, 1253, 38, slot]]);
  p.position.set(.2, p.h / 2 + .04, -3.7); g.add(p); const up = [1.5, .6, .6, .6, .6, .8, .8, .8, .8]; dots(g, [['man', -5.4, .9, -2.2], ['lac', 4.1, .6, -.9], ['pearl', 6.1, .8, -3]]);
  return (d, t) => { p.rotation.set(-.04, mix(1.15, .26, out(ss(-16, -4, d))) + Math.sin(t * .4) * .02, 0); p.parts.forEach((o, i) => { const k = wave(d, i, -9.5, .72); o.position.z = .02 + up[i] * k + Math.sin(t * 1.2 + i * .9) * .03 * k; o.scale.setScalar(1 + (i ? .05 : .2) * k); o.position.y = o.userData.y + (i ? 0 : .22 * k); }); };
});
loader.set(.92); await tick();

/* 2 CRM: the sign-in card and the three modules step forward */
set('p2', 364, 2.7, 0, { pre: -3, post: 2.6, pz: 1.8 }, g => {
  const s = device('crm', 1917, 972, 11.4, [[46, 500, 520, 566, 14, '#0a4c61'], [46, 571, 520, 636, 14, '#0a5066'], [46, 641, 520, 707, 14, '#0a556b'], [1150, 190, 1730, 780, 26, '#e3e9ee']]), o = new T.Group(); s.position.z = .2; o.add(slab(11.75, s.h + .35, .3, .2, M.ink), slab(11.85, s.h + .45, .16, .24, M.brass), s);
  plinth(g, 0, 12.4); o.position.set(0, 5.75, -4.2); g.add(o, cyl(1.5, .14, M.brass, 0, 1.07, -4.3, 70), cyl(.3, 2.2, M.brass, 0, 2.1, -4.5)); dots(g, [['man', 6.9, .9, -2.4], ['pearl', -6.4, .6, -2], ['ama', -5.2, .45, -.9]]);
  return (d, t) => { o.rotation.y = mix(-.95, -.12, out(ss(-15, -3, d))) + Math.sin(t * .4) * .012; s.userData.parts.forEach((q, i) => { const k = wave(d, i, -8, 1.1); q.position.z = .02 + (i == 3 ? 1.5 : .9) * k + Math.sin(t * 1.1 + i) * .03 * k; q.scale.setScalar(1 + (i == 3 ? .16 : .34) * k); if (i < 3) { q.position.x = q.userData.x + .42 * k; q.position.y = q.userData.y + ((1 - i) * .17 - .28) * k; } }); };
});

/* 3 poster: a folded sheet opens as the ball passes */
set('p3', 388, 2.7, 0, { pre: -3, post: 2.6, pz: 1.8 }, g => {
  const W = 1040, H = 1440, art = paint(W, H, c => { c.fillStyle = '#f0a017'; c.fillRect(0, 0, W, H); c.tx('Your whole', 62, 160, 122, '#2b0d12', 800); c.tx('business,', 62, 284, 122, '#2b0d12', 800); c.tx('one sign-in', 62, 408, 122, '#2b0d12', 800);
    const s = 2.35, X = x => 72 + (x - 187) * s, Y = y => 520 + (y - 150) * s, B = (...a) => c.bezierCurveTo(X(a[0]), Y(a[1]), X(a[2]), Y(a[3]), X(a[4]), Y(a[5]));
    c.fillStyle = '#0f7490'; c.beginPath(); c.moveTo(X(187), Y(150)); c.lineTo(X(432), Y(150)); B(480, 150, 503, 180, 503, 216); B(503, 272, 478, 318, 447, 349); B(478, 380, 503, 424, 503, 474); B(503, 514, 480, 560, 432, 560); c.lineTo(X(187), Y(560)); c.fill();
    c.save(); c.beginPath(); c.moveTo(X(252), Y(205)); c.lineTo(X(428), Y(205)); B(424, 300, 356, 316, 356, 350); B(356, 384, 420, 400, 424, 495); c.lineTo(X(248), Y(495)); B(252, 400, 318, 384, 318, 350); B(318, 316, 256, 300, 252, 205); c.fillStyle = '#fff3e2'; c.fill(); c.clip();
    const k = ['#a3162f', '#b3206b', '#2b0d12', '#f2a91f', '#0f7490']; [[292, 232, 22], [340, 228, 19], [386, 236, 23], [318, 268, 17], [360, 272, 18], [338, 302, 12], [337, 334, 9], [338, 362, 9], [337, 392, 9], [276, 474, 21], [318, 476, 20], [360, 474, 21], [400, 476, 19], [298, 440, 17], [339, 440, 19], [380, 441, 17], [338, 412, 10]].forEach(([x, y, r], i) => c.ci(X(x), Y(y), r * s, k[i % 5])); c.restore();
    c.save(); c.translate(W - 70, 1400); c.rotate(-Math.PI / 2); c.tx('Businz', 0, 0, 132, '#2b0d12', 800); c.restore(); });
  const w = 5.1, h = w * H / W, n = 3, ph = h / n, root = new T.Group(); root.position.set(0, 9.75, -3.5); g.add(root); const back1 = M.paper, pans = []; let par = root;
  for (let i = 0; i < n; i++) { const hinge = new T.Group(); if (i) hinge.position.y = -ph; const geo = new T.PlaneGeometry(w, ph), uv = geo.attributes.uv; for (let j = 0; j < uv.count; j++) uv.setY(j, (n - 1 - i + uv.getY(j)) / n); const f = mesh(geo, print(art, { roughness: .6, color: new T.Color(.72, .72, .72) }), 0, -ph / 2, .012), b = mesh(geo, back1, 0, -ph / 2, -.012); b.rotation.y = Math.PI; hinge.add(f, b); par.add(hinge); par = hinge; pans.push(hinge); }
  const bar = cyl(.09, 7.4, M.brass, 0, 9.82, -3.5); bar.rotation.z = Math.PI / 2; g.add(bar); for (const x of [-3.5, 3.5]) g.add(cyl(.1, 9.9, M.brass, x, 4.95, -3.55), cyl(.6, .1, M.brass, x, .05, -3.55)); for (const x of [-1.7, 1.7]) g.add(rbox(.3, .5, .2, .05, M.lac, x, 9.7, -3.44));
  dots(g, [['teal', 5.2, .9, -2.2], ['lac', -5, .6, -1.6], ['pearl', 4.3, .5, -.6]]);
  return (d, t) => { const a = out(ss(-9, -2.2, d)), b = out(ss(-5.5, .8, d)), sw = Math.sin(t * .9) * .015; pans[0].rotation.x = .07 + sw + (1 - a) * .25; pans[1].rotation.x = -.15 - (1 - a) * 2.85; pans[2].rotation.x = .16 + (1 - b) * 2.8; root.rotation.y = .06; };
});
loader.set(.94); await tick();

/* 4 HRMS: the sign-in card lifts, the button is pressed, the logo stands beside it */
set('p4', 412, 2.7, 0, { pre: -3, post: 2.6, pz: 1.8 }, g => {
  plinth(g, 1.2, 12); const p = phone('hrms', 5.05, [[41, 559, 696, 1417, 62, '#cfe6ee']]); const card = p.parts[0], k = 5.05 / 738, btn = new T.Group();
  const bt = p.view(82, 1163, 656, 1270, small ? 1.4 : 2.4, c => { c.beginPath(); c.roundRect ? c.roundRect(0, 0, 574, 107, 28) : c.rect(0, 0, 574, 107); c.clip(); });
  btn.add(slab(574 * k - .03, 107 * k - .03, .08, .13, M.teal), mesh(new T.PlaneGeometry(574 * k, 107 * k), glow(bt, 1), 0, 0, .07, false)); btn.position.set((369 - 368.5) * k, (988 - 1216.5) * k, .1); card.add(btn);
  p.position.set(-.9, p.h / 2 + .04, -3.8); g.add(p); const m = mark(.0122); m.position.set(5.3, 3.5, -3.9); g.add(m); dots(g, [['man', 7.4, .8, -1.8], ['lac', 2.6, .45, -.4], ['pearl', -5.8, .7, -2.2]]);
  return (d, t) => { p.rotation.set(-.04, mix(-1.1, -.24, out(ss(-16, -4, d))) + Math.sin(t * .4) * .02, 0); const q = wave(d, 0, -8), press = Math.exp(-((d + .4) ** 2) / .3); card.position.z = .02 + .8 * q + Math.sin(t) * .03 * q; card.scale.setScalar(1 + .06 * q); btn.position.z = .1 + .42 * wave(d, 1, -7) - .3 * press; m.rotation.y = mix(2.6, -.28, out(ss(-15, -2, d))) + Math.sin(t * .6) * .08; };
});

/* FAQ: seen from above, the rail itself is a question mark */
{
  const g = new T.Group(); g.position.set(QX, 0, 0); world.add(g); g.add(cyl(1.55, .5, M.lac, 0, .25, 9.4, 70), cyl(1.1, .16, M.pearl, 0, .56, 9.4, 70));
  const d0 = near(QX - 7, 2.5, -4), d1 = near(QX, 2.35, 8.6); ST.faq = { id: 'faq', g, d0, d1, d: (d0 + d1) / 2, act() {} };
}
/* contact: the ball rings the bell */
set('contact', 490, 2.5, 5, { pre: -14, post: .6 }, g => {
  const b = new T.Group(); b.add(mesh(new T.SphereGeometry(2.5, 70, 36, 0, Math.PI * 2, 0, Math.PI / 2), M.brassD, 0, .5, 0), tor(2.5, .13, M.brass, 0, .5, 0), cyl(.2, .5, M.brass, 0, 3.15, 0), cyl(.46, .22, M.brass, 0, 3.45, 0)); b.children[1].rotation.x = Math.PI / 2; b.position.set(4.6, .55, 0); g.add(b, cyl(2.9, .55, M.ink, 4.6, .275, 0, 70));
  [['man', .2, -4.8, .8], ['pea', 2.4, -5.6, .6], ['lac', 8.4, 2.4, .9], ['ama', 10.2, .2, .6], ['brass', -2, -3.6, .7], ['pearl', 9.6, -3, .5], ['ind', 6.4, -5, .7]].forEach(([m, x, z, r]) => g.add(mesh(new T.SphereGeometry(r, 44, 30), M[m], x, r, z)));
  let hit = -9; return (d, t) => { if (d > .2 && hit < 0) hit = t; if (d < -1) hit = -9; const q = hit < 0 ? 0 : Math.exp(-(t - hit) * 1.6) * Math.sin((t - hit) * 26); b.rotation.z = q * .05; b.rotation.x = q * .03; b.position.y = .55 + Math.abs(q) * .05; };
});
loader.set(.95); await tick();

/* ---------- camera: one shot, keyed along the rail ---------- */
const keys = []; const K1 = (d, off, look, fov, side, hold = 0, win = 0, f, tf = 1.5) => keys.push({ d, off: V(...off), look: V(...look), fov, side, hold, win, f, tf });
const heroD = 1.2;
K1(heroD, [4.4, -1.4, 21], [5.6, -3.5, -4], 36, 1.15);
K1(15, [-5, 2, 7], [4, 0, -1], 44, .3);
const chase = (d, s = 1) => K1(d, [-6.2, 1.7, 3.4 * s], [5, -.2, 0], 50, 0);
const stn = (id, off, look, fov, side) => K1(ST[id].d, off, look, fov, side, .72, 9, ST[id].f, { ads: 2.05, software: 1.95, seo: 1.75, video: 1.8, posters: 2.2, p1: 1.7, p2: 2.75, p3: 1.7, p4: 2.25, contact: 1.7 }[id]);
stn('software', [-4.2, 2.3, 17], [2.1, 1.75, -2], 36, 1.02); chase(ST.software.d + 14);
stn('crm', [2.5, 2.2, 13.6], [0, 1.5, -2], 36, -1); chase(ST.crm.d + 15);
stn('ai', [-7.5, 5, 13.5], [.4, .2, -2], 38, 1); chase(ST.ai.d + 14);
stn('seo', [2, 1.6, 22.5], [3.6, .7, -2], 38, -1.05); chase(ST.seo.d + 17);
stn('ads', [-5.4, 1.9, 14.8], [1.2, 1.9, -1.6], 38, 1.02); chase(ST.ads.d + 14);
stn('video', [2.5, 1.6, 14.5], [.2, 2.1, -2], 38, -1); chase(ST.video.d + 14);
stn('posters', [-1.6, 1.2, 18], [.9, 2.8, -2], 38, 1); chase(ST.posters.d + 14);
stn('logo', [0, LIFT, 18], [0, LIFT, 0], 36, -1); K1(ST.logo.d + 16, [-5, 4, 9], [4, 0, -1], 46, 0);
const HF = V(HX, 0, HZ);
K1(ST.strategy.d0, [-7, 3.4, 20], [0, 1.4, 0], 38, 1.08, .86, 999, HF); K1(ST.strategy.d1, [8, 2.6, 20], [0, -.4, 0], 38, 1.08, .86, 999, HF);
chase(ST.strategy.d1 + 20);
stn('p1', [2.6, 2.4, 17.2], [.2, 3.2, -2], 38, -1); chase(ST.p1.d + 12);
stn('p2', [-2.6, 2, 14.4], [0, 2.4, -2], 38, 1); chase(ST.p2.d + 12, -1);
stn('p3', [2.6, 1.8, 16], [.3, 3.2, -2], 38, -1); chase(ST.p3.d + 12);
stn('p4', [-2.6, 2.4, 17.2], [1.7, 3.2, -2], 38, 1);
const QF = V(QX + .2, 2.4, 1);
K1(ST.faq.d0, [0, 34, 9], [0, 0, 0], 40, 1, .92, 999, QF); K1(ST.faq.d1, [0, 34, 9], [0, 0, 0], 40, 1, .92, 999, QF);
K1(ST.faq.d1 + 18, [-6, 4, 9], [4, 0, -1], 46, .5);
stn('contact', [-4.5, 3.4, 17.5], [2.6, .6, 0], 38, 1);
keys.sort((a, b) => a.d - b.d);

/* ---------- scroll map ---------- */
let W = 0, H = 0, VH = 0, tall = false, map = [], secs = []; const portrait = matchMedia('(max-width:820px),(max-aspect-ratio:1/1) and (max-width:1200px)'), stage = $('#stage');
const measure = () => {
  /* the canvas is as tall as the screen without the browser's address bar, so it does not jump when the bar slides away */
  const w = innerWidth, h = stage.clientHeight || innerHeight; VH = innerHeight; tall = portrait.matches;
  if (w != W || h != H) { W = w; H = h; R.setPixelRatio(ratio); R.setSize(W, H, false); cam.aspect = W / H; back3.material.uniforms.a.value = W / H; }
  const max = document.documentElement.scrollHeight - VH;
  secs = $$('main>section').map(e => { const s = ST[e.dataset.st], y0 = e.offsetTop, y1 = Math.max(y0, Math.min(max, y0 + e.offsetHeight - VH)), t = e.querySelector('.txt'), free = e.id == 'faq' || e.id == 'contact' ? .43 * VH : Math.max(.2 * VH, VH - 92 - t.offsetHeight - 78); return { e, t, sx: (VH - free - 78 - 8) / VH * 100, up: VH / 2 - 74 - free / 2 + (H - VH) / 2, fit: clamp(.43 * H / free, .66, 1.7), id: e.dataset.st, y0, y1, d0: e.id == 'home' ? heroD : s.d0 != null ? s.d0 : s.d + s.pre, d1: e.id == 'home' ? heroD + 1.2 : s.d0 != null ? s.d1 : s.d + s.post }; });
  map = []; secs.forEach(s => s.id == 'contact' ? map.push([s.y0, s.d0], [mix(s.y0, s.y1, .5), s.d1], [s.y1, s.d1]) : map.push([s.y0, s.d0], [s.y1, s.d1]));
};
const distAt = y => { for (let i = 1; i < map.length; i++) if (y <= map[i][0] || i == map.length - 1) { const [a, p] = map[i - 1], [b, q] = map[i]; return mix(p, q, b > a ? clamp((y - a) / (b - a)) : 1); } return 0; };

/* ---------- every frame ---------- */
const rootS = document.body.style, bar = [$('#top'), $('#bar')], scrim = $('#scrim'), steps = $$('#steps li');
const cNow = new T.Color(SETS.hero), cT = new T.Color(), cB = new T.Color(), white = new T.Color('#fff'), tmp = new T.Color();
const setCol = c => { back3.material.uniforms.c.value.copy(c); scene.fog.color.copy(c).multiplyScalar(1.04); rootS.setProperty('--set', '#' + c.getHexString());
  const l = c.clone().convertSRGBToLinear(), lum = .2126 * l.r + .7152 * l.g + .0722 * l.b; M.set.color.copy(l).multiplyScalar(lum > .3 ? .8 : .72); M.deep.color.copy(l).multiplyScalar(.5); M.lite.color.copy(l).multiplyScalar(lum > .3 ? 1.1 : 1.75); floor.material.color.copy(l).multiplyScalar(.12);
  const dk = lum > .3; back3.material.uniforms.e.value = mix(.62, .86, ss(.15, .7, lum)); bar.forEach(b => b.style.setProperty('--nav', dk ? '#2b0d12' : '#fff3e2')); bar[0].dataset.tone = lum > .7 ? 'main' : dk ? 'amber' : ''; };
const S1 = spot(), S2 = spot(), S3 = spot(), foc = V(0, 0, 0), cp = V(0, 0, 0), lk = V(0, 0, 0), q1 = new T.Quaternion(), o1 = V(0, 0, 0), l1 = V(0, 0, 0), ptr = [0, 0, 0, 0];
addEventListener('pointermove', e => { if (e.pointerType == 'mouse') { ptr[0] = e.clientX / innerWidth - .5; ptr[1] = e.clientY / innerHeight - .5; } }, { passive: true });
let y = scrollY, dPrev = null, time = 0, t0 = null, intro = calm || scrollY > innerHeight ? 9 : -1, go = false, lastCol = '', fall = 0;
const at0 = (D, dt) => {
  /* colour and text */
  let i = 0; while (i < secs.length - 1 && y > secs[i].y1 && y >= secs[i + 1].y0) i++;
  const a = secs[i], b = secs[i + 1]; let f = 0; if (b && y > a.y1) f = clamp((y - a.y1) / Math.max(1, b.y0 - a.y1));
  cT.set(SETS[a.id]); if (b) cT.lerp(cB.set(SETS[b.id]), ss(.43, .57, f));
  cNow.lerp(cT, calm || dt > .4 ? 1 : 1 - Math.exp(-dt * 7)); const h = cNow.getHexString(); if (h != lastCol) { lastCol = h; setCol(cNow); }
  secs.forEach((s, j) => { let o = 0; if (s == a) o = 1 - ss(.1, .4, f); else if (s == b) o = ss(.6, .9, f); if (j == 0 && intro >= 0 && intro < 4) o *= ss(1.9, 3.5, intro); if (calm) o = 1; if (s.o !== o) { s.o = o; s.t.style.opacity = o; s.t.style.pointerEvents = o < .01 ? 'none' : ''; } });
  const cur = f > .5 ? b : a, vis = Math.max(a.o || 0, b ? b.o || 0 : 0), all = tall && (cur.id == 'faq' || cur.id == 'contact'); scrim.className = all ? 'all' : cur.e.classList.contains('r') ? 'r' : ''; if (tall) scrim.style.setProperty('--sx', cur.sx.toFixed(1)); scrim.style.opacity = vis * (!all ? 1 : cur.id == 'faq' ? .84 : .88 * ss(.4, .62, (y - cur.y0) / Math.max(1, cur.y1 - cur.y0)));
  /* ball */
  at(main, D, S1); if (dPrev == null) dPrev = D; ball.position.copy(S1.p).addScaledVector(S1.u, LIFT);
  const r = (D - dPrev) / BALL; dPrev = D; if (r) ball.quaternion.premultiply(q1.setFromAxisAngle(S1.s, -r));
  if (intro >= 0 && intro < 1.4) { const q = intro / .62, yy = q < 1 ? (1 - q * q) * 9 : Math.abs(Math.sin((q - 1) * 4.2)) * .55 * Math.exp(-(q - 1) * 2.6); ball.position.y += yy; }
  /* hero balls */
  if (D < 60) rollers.forEach(o => { at(o.c, o.d, S2); o.d = (o.d + dt * .62 * Math.sqrt(Math.max(.8, 2 * 9 * (o.c.top + .25 - S2.p.y)))) % o.c.len; at(o.c, o.d, S2); o.b.position.copy(S2.p).addScaledVector(S2.u, LIFT); });
  /* sets */
  for (const k in ST) { const s = ST[k], lo = (s.d0 ?? s.d) - 27, hi = (s.d1 ?? s.d) + 27; s.g.visible = D > lo && D < hi; if (s.g.visible) s.act(D - s.d, time, D); }
  /* steps */
  const st = ST.strategy, n = clamp(Math.floor(clamp((D - st.d0) / (st.d1 - st.d0)) * 4), 0, 3); steps.forEach((e, j) => e.classList.toggle('on', j == n));
  /* camera */
  let j = 1; while (j < keys.length - 1 && D > keys[j].d) j++; const p = keys[j - 1], q = keys[j], m = ss(p.d, q.d, D);
  o1.lerpVectors(p.off, q.off, m); l1.lerpVectors(p.look, q.look, m); let fov = mix(p.fov, q.fov, m), side = mix(p.side, q.side, m);
  foc.copy(S1.p); for (const k of [p, q]) if (k.hold) { const same = p.f && p.f === q.f, w = k.hold * (same ? (k == p ? 1 : 0) : 1 - ss(k.win > 99 ? 2 : k.win, k.win > 99 ? 16 : k.win + 9, Math.abs(D - k.d))); l1x.copy(k.f); if (k.f === HF) l1x.y = S1.p.y; foc.lerp(l1x, w); }
  const wide = W / H, fk = b ? ss(.3, .7, f) : 0, fit = mix(a.fit, b ? b.fit : a.fit, fk), up = mix(a.up, b ? b.up : a.up, fk), far = tall ? Math.max(1.5 * fit, mix(p.tf, q.tf, m) * Math.min(1.1, .5 / wide)) : 1 + .42 * ss(1.75, 1.2, wide) + .3 * ss(1200, 900, W);
  cp.copy(o1).multiplyScalar(far).add(foc); lk.copy(l1).add(foc);
  if (intro >= 0 && intro < 5.2) { const z = 1 - ss(0, 5.2, intro); cp.add(l1x.set(-3.5 * z, -3.6 * z, -15.5 * z)); lk.add(l1x.set(-1 * z, 2 * z, 0)); fov = mix(fov, 62, z); side *= 1 - z; }
  if (!calm) { ptr[2] += (ptr[0] - ptr[2]) * Math.min(1, dt * 3); ptr[3] += (ptr[1] - ptr[3]) * Math.min(1, dt * 3); cp.x += ptr[2] * 1.5 + Math.sin(time * .31) * .22; cp.y += -ptr[3] * .9 + Math.sin(time * .23 + 1) * .14; }
  cp.y = Math.max(.7, cp.y); cam.position.copy(cp); cam.lookAt(lk); helixAz = Math.atan2(cp.x - HX, cp.z - HZ) * .8;
  cam.fov = fov; cam.setViewOffset(W, H, tall ? 0 : -side * W * .23, tall ? up : 0, W, H); cam.updateProjectionMatrix();
  scene.fog.near = cp.distanceTo(foc) + 7; scene.fog.far = scene.fog.near + 19;
  key.target.position.copy(foc); key.position.copy(foc).add(K); floor.position.set(foc.x, 0, foc.z);
  R.render(scene, cam);
};
const l1x = V(0, 0, 0);

let slow = 0, eased = !small; const least = Math.min(1, devicePixelRatio || 1);
const frame = now => {
  if (!film.run) return; requestAnimationFrame(frame); if (document.hidden) { t0 = now; return; }
  const raw = t0 == null ? .016 : (now - t0) / 1000, dt = Math.min(.05, raw); t0 = now; if (go) { time += dt; if (intro >= 0) intro += dt; }
  y += (scrollY - y) * (1 - Math.exp(-dt * 6.5)); if (Math.abs(scrollY - y) < .3) y = scrollY;
  at0(distAt(y), go ? dt : 0);
  /* keep it smooth on slower phones by lowering the pixel count */
  if (go && time > 3) { if (raw > .03) slow++; else if (slow > 0) slow -= .5; if (slow > 45 && (eased || ratio > least)) { if (eased) { eased = false; key.shadow.mapSize.set(1024, 1024); key.shadow.map && key.shadow.map.dispose(); key.shadow.map = null; } else ratio = Math.max(least, ratio - .25); slow = 0; R.setPixelRatio(ratio); R.setSize(W, H, false); } }
};
const still = () => { /* reduced motion: one settled picture per section */
  let s = secs[0]; for (const q of secs) if (q.y0 <= scrollY + H * .5) s = q; y = s.y0; intro = 9; time = 3; const D = s.id == 'strategy' ? mix(s.d0, s.d1, clamp((scrollY - s.y0) / Math.max(1, s.y1 - s.y0)))   : s.id == 'logo' || s.id == 'contact' ? s.d1 : mix(s.d0, s.d1, .62); y = Math.min(s.y1, Math.max(s.y0, scrollY)); at0(D, 1); };

window.film = {
  run: true, snap() { y = scrollY; const dt = calm ? 1 : .5; calm ? still() : at0(distAt(y), dt); },
  shot(yy, t = 4) { film.run = false; scrollTo(0, yy); y = yy; time = t; intro = 9; at0(distAt(yy), 1); }, intro(t) { film.run = false; y = 0; time = t; intro = t; at0(distAt(0), .5); }, get secs() { return secs; }, R, scene, cam
};
measure(); new ResizeObserver(measure).observe($('main')); addEventListener('resize', () => { measure(); if (calm) still(); }); document.fonts.ready.then(measure);
/* warm every set once so nothing stutters later */
for (const k in ST) ST[k].g.visible = true; R.compile(scene, cam); loader.set(.98); await tick();
if (calm) { still(); addEventListener('scroll', still, { passive: true }); addEventListener('click', () => setTimeout(still, 30)); loader.finish(() => {}); return; }
if (window.TEST) { loader.finish(() => {}); return; }
requestAnimationFrame(frame);
loader.finish(() => { go = true; if (scrollY < innerHeight) { intro = 0; } });
})().catch(e => { console.error(e); loader.fail(); });
