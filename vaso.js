// Los vasos de Haters en 3D: el de papel para lo caliente y uno transparente para lo frío.
// Vive en el inicio y en el medidor de mal humor.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, V = (a, b) => new THREE.Vector2(a, b), VUELTA = Math.PI * 2;
const LEJOS = 12, VH = 2 * LEJOS * Math.tan(12.5 * Math.PI / 180);

function Vaso(cv) {
  let r; try { r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); } catch { return null; }
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.12;
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(25, 1, .1, 50); cam.position.z = LEJOS;
  sc.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .62;
  const luz = new THREE.DirectionalLight(0xfff3e2, 2.1); luz.position.set(-4, 5, 7); sc.add(luz); const contra = new THREE.DirectionalLight(0xff9a8a, 1.3); contra.position.set(6, 1, -3); sc.add(contra);
  const g = new THREE.Group(), papel = new THREE.Group(), frio = new THREE.Group(); g.add(papel, frio); sc.add(g); frio.visible = false;
  const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy(); return { c, t, x: c.getContext('2d') }; };
  const torno = (en, p, m) => { const q = new THREE.Mesh(new THREE.LatheGeometry(p, 96), m); en.add(q); return q; };
  const est = (x, n, cx, cy, w, col) => { const o = DIBUJOS[n], k = w / o.w; x.save(); x.translate(cx - w / 2, cy - o.h * k / 2); x.scale(k, k); x.fillStyle = col; x.fill(new Path2D(o.d), 'evenodd'); x.restore(); };

  // papel
  const eti = lienzo(2048, 1024), liso = new THREE.MeshStandardMaterial({ color: 0xfbf8f2, roughness: .6, side: THREE.DoubleSide }), neg = new THREE.MeshPhysicalMaterial({ color: 0x17120f, roughness: .34, clearcoat: .5, clearcoatRoughness: .3 });
  torno(papel, [V(.66, -1.32), V(.93, 1.02)], new THREE.MeshStandardMaterial({ map: eti.t, roughness: .62 })).rotation.y = Math.PI;
  torno(papel, [V(0, -1.26), V(.63, -1.26), V(.64, -1.34), V(.67, -1.34), V(.675, -1.29)], liso);
  torno(papel, [V(.9, .96), V(.985, .96), V(1.02, .99), V(1.025, 1.06), V(1, 1.1), V(.965, 1.12), V(.955, 1.2), V(.93, 1.27), V(.9, 1.31), V(.86, 1.33), V(.82, 1.31), V(.8, 1.25), V(.78, 1.23), V(0, 1.23)], neg);
  const boca = new THREE.Mesh(new THREE.CapsuleGeometry(.035, .13, 6, 12), new THREE.MeshBasicMaterial({ color: 0x000000 })); boca.rotation.z = Math.PI / 2; boca.position.set(0, 1.235, .62); papel.add(boca);

  // transparente
  const liq = lienzo(1024, 512), imp = lienzo(2048, 1024), arriba = new THREE.MeshStandardMaterial({ roughness: .25 });
  torno(frio, [V(.6, -1.25), V(.86, .7)], new THREE.MeshStandardMaterial({ map: liq.t, roughness: .3 }));
  const tapa = new THREE.Mesh(new THREE.CircleGeometry(.86, 64), arriba); tapa.rotation.x = -Math.PI / 2; tapa.position.y = .7; frio.add(tapa);
  const hielo = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .12, transparent: true, opacity: .6, clearcoat: 1 }), cubo = new RoundedBoxGeometry(.42, .42, .42, 3, .08), hielos = new THREE.Group();
  [[-.38, .74, .3], [.32, .78, .36], [.02, .72, -.4], [-.45, .7, -.28], [.48, .72, -.2], [-.02, .86, .02]].forEach((p, i) => { const h = new THREE.Mesh(cubo, hielo); h.position.set(...p); h.rotation.set(i * 1.3, i * .8, i * 2.1); h.renderOrder = 1; hielos.add(h); }); frio.add(hielos);
  const helado = new THREE.Mesh(new THREE.SphereGeometry(.62, 48, 32), new THREE.MeshStandardMaterial({ color: 0xf8ecd2, roughness: .75 })); helado.scale.y = .8; helado.position.y = .86; frio.add(helado);
  const sorbete = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2.1, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x17120f, roughness: .45, side: THREE.DoubleSide })); sorbete.position.set(.42, 1.15, -.1); sorbete.rotation.z = -.2; frio.add(sorbete);
  const claro = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .16, roughness: .06, clearcoat: 1, depthWrite: false }); torno(frio, [V(0, -1.33), V(.64, -1.33), V(.665, -1.3), V(.94, 1.04)], claro).renderOrder = 3;
  const borde = new THREE.Mesh(new THREE.TorusGeometry(.95, .032, 16, 96), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .72, roughness: .1, clearcoat: 1 })); borde.rotation.x = Math.PI / 2; borde.position.y = 1.05; borde.renderOrder = 3; frio.add(borde);
  const sello = torno(frio, [V(.668, -1.3), V(.944, 1.04)], new THREE.MeshStandardMaterial({ map: imp.t, transparent: true, roughness: .5, depthWrite: false })); sello.rotation.y = Math.PI; sello.renderOrder = 4;

  let nombre = '', tinta = '#fbf8f2';
  const firmar = (x, col) => { if (!nombre) return; let s = 330; x.font = `${s}px "Reenie Beanie"`; const w = x.measureText(nombre).width; if (w > 640) x.font = `${s = s * 640 / w}px "Reenie Beanie"`; x.fillStyle = col; x.strokeStyle = col; x.lineWidth = 7; x.lineJoin = 'round'; x.textAlign = 'center'; x.save(); x.translate(1024, 830); x.rotate(-.06); x.fillText(nombre, 0, 0); x.strokeText(nombre, 0, 0); x.restore(); };
  function imprimir() {
    const y = nombre ? 400 : 520; let x = eti.x; x.fillStyle = '#fbf8f2'; x.fillRect(0, 0, 2048, 1024); est(x, 'marca', 1024, y, 590, '#6f2129'); for (const c of [0, 2048]) est(x, 'icono', c, 520, 420, '#6f2129'); firmar(x, '#120d0c'); eti.t.needsUpdate = true;
    x = imp.x; x.clearRect(0, 0, 2048, 1024); est(x, 'marca', 1024, y + 60, 590, tinta); for (const c of [0, 2048]) est(x, 'icono', c, 560, 420, tinta); firmar(x, tinta); imp.t.needsUpdate = true;
  }
  function llenar([a, b, extra]) { // a = abajo, b = arriba
    const x = liq.x; x.fillStyle = a; x.fillRect(0, 0, 1024, 512);
    if (b !== a) for (let i = 0; i < 1024; i += 2) { const q = i / 1024 * VUELTA, m = 250 + Math.sin(q * 3) * 46 + Math.sin(q * 7 + 1) * 24, d = x.createLinearGradient(0, m - 110, 0, m + 110); d.addColorStop(0, b); d.addColorStop(1, a); x.fillStyle = d; x.fillRect(i, 0, 2, 512); }
    liq.t.needsUpdate = true; arriba.color.set(b); helado.visible = extra === 'helado'; hielos.visible = !helado.visible;
    const c = new THREE.Color(a).lerp(new THREE.Color(b), .5).convertLinearToSRGB(); tinta = c.r * .3 + c.g * .59 + c.b * .11 > .6 ? '#6f2129' : '#fbf8f2';
  }
  imprimir();
  let W = 0, H = 0;
  return { g, r, sc, giro: 0, salto: 0,
    poner(d) { if (d?.c) llenar(d.c); frio.visible = !!d?.c; papel.visible = !frio.visible; imprimir(); },
    llamar(s) { nombre = s; imprimir(); },
    dibujar() { if (W !== cv.clientWidth || H !== cv.clientHeight) { W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); } r.render(sc, cam); } };
}
// corre fn solo mientras el elemento se ve
const mientras = (e, fn, fuera) => { let ve = false; new IntersectionObserver(x => { const s = x.at(-1).isIntersecting; if (s && !ve) { ve = true; requestAnimationFrame(function l(t) { if (!ve) return; fn(t); if (!quieto) requestAnimationFrame(l); }); } else if (!s) { ve = false; fuera?.(); } }).observe(e); };
const pulso = s => 1 + Math.sin(Math.min(1, s) * Math.PI) * -.16; // se aplasta y vuelve
const poneFuente = document.fonts?.load('100px "Reenie Beanie"', 'Manu').catch(() => 0) ?? Promise.resolve();

/* ---------- el grande ---------- */
const cv = document.querySelector('#vaso3d'), mundo = document.querySelector('#mundo'), A = Vaso(cv); let cuadro = () => {}, enHumor = false, delInicio = null;
const humor = document.querySelector('#humor'), ranura = document.querySelector('#ranura');
const ponerA = salta => { if (!A) return; A.poner(enHumor ? window.HUMORVASO : delInicio); if (salta) A.salto = 0; };
addEventListener('humor', () => { if (enHumor) ponerA(true); if (quieto) cuadro(0); });
if (!A) cv.remove(); else {
  let vel = 0, a = null, ult = 0, mx = 0, my = 0; A.salto = 9;
  const ag = document.querySelector('#agarre'); ag.addEventListener('pointerdown', e => { a = e.clientX; ag.setPointerCapture(e.pointerId); }); ag.addEventListener('pointermove', e => { if (a === null) return; vel = (e.clientX - a) * .011; A.giro += vel; a = e.clientX; }); for (const k of ['pointerup', 'pointercancel']) ag.addEventListener(k, () => a = null);
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  // gato 3D con la cola en flecha: reemplaza al cursor sobre el vaso: solo con mouse
  const fl = { ver: false, x: 0, y: 0, t: 0, r: 0, g: null };
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const arco = 4.5, R = 1.42, negro = new THREE.MeshPhysicalMaterial({ color: 0x1b1512, roughness: .36, clearcoat: .8, clearcoatRoughness: .25 }), filo = new THREE.MeshBasicMaterial({ color: 0xefe8d8, side: THREE.BackSide, toneMapped: false });
    const crema = new THREE.MeshBasicMaterial({ color: 0xefe8d8, toneMapped: false, side: THREE.DoubleSide }), tinta3 = new THREE.MeshBasicMaterial({ color: 0x120d0c }), nariz = new THREE.MeshStandardMaterial({ color: 0xb8404c, roughness: .4 });
    const cabeza = new THREE.Group(), cola = new THREE.Group(), eje = new THREE.Group(), pieza = (en, geo, m, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); en.add(q); return q; };
    for (const [m, e] of [[negro, 0], [filo, .075]]) { // e = grosor extra: es el borde claro, para que se vea también sobre la tapa y el fondo
      pieza(cabeza, new THREE.SphereGeometry(1, 48, 32), m).scale.set(1.04 + e, .84 + e, .82 + e);
      for (const s of [-1, 1]) { const o = pieza(cabeza, new THREE.ConeGeometry(.47 + e * 1.4, .74 + e * 2.4, 32), m, s * .6, .7, 0); o.rotation.z = s * -.36; o.scale.z = .55; if (!e) { const d = pieza(cabeza, new THREE.ConeGeometry(.29, .46, 32), nariz, s * .6, .7, .17); d.rotation.z = s * -.36; d.scale.z = .5; } }
      pieza(eje, new THREE.TorusGeometry(R, .14 + e, 18, 72, arco), m); pieza(eje, new THREE.SphereGeometry(.14 + e, 20, 14), m, R);
      const a = arco + .16; pieza(eje, new THREE.ConeGeometry(.42 + e * 1.5, .74 + e * 3, 36), m, Math.cos(arco) * R - Math.sin(a) * .3, Math.sin(arco) * R + Math.cos(a) * .3).rotation.z = a;
    }
    for (const s of [-1, 1]) { // ojos con el párpado caído hacia el medio: cara de pocos amigos
      const ojo = new THREE.Shape(); ojo.moveTo(-.25, .13); ojo.lineTo(.25, -.05); ojo.bezierCurveTo(.22, -.27, -.27, -.28, -.25, .13); const o = new THREE.Group(); o.position.set(s * .41, .12, .82); o.rotation.y = s * .42; o.scale.x = -s; cabeza.add(o);
      pieza(o, new THREE.ShapeGeometry(ojo, 20), crema); const p = pieza(o, new THREE.CircleGeometry(.075, 24), tinta3, .02, -.08, .012); p.scale.y = 1.25; p.material.side = THREE.DoubleSide;
      for (const k of [0, 1]) { const b = pieza(cabeza, new THREE.CylinderGeometry(.022, .022, .62, 8), negro, s * 1.08, -.16 - k * .2, .42); b.rotation.z = Math.PI / 2 + s * (k ? .22 : -.06); }
      const boca3 = pieza(cabeza, new THREE.TorusGeometry(.11, .022, 8, 20, Math.PI), crema, s * .11, -.42, .79); boca3.rotation.x = .3;
    }
    pieza(cabeza, new THREE.SphereGeometry(.09, 20, 14), nariz, 0, -.2, .82).scale.set(1.2, .8, .6);
    eje.rotation.x = -Math.PI / 2; cola.position.y = -.5; cola.add(eje); const base = new THREE.Group(); base.rotation.x = .5; base.add(cola); cabeza.position.y = .12; cabeza.rotation.order = 'XYZ'; fl.g = new THREE.Group(); fl.g.add(base, cabeza); fl.g.visible = false; fl.v = cola; fl.c = cabeza; A.sc.add(fl.g);
    const ver = v => { fl.ver = v; ag.classList.toggle('sincursor', v); if (quieto) cuadro(0); }, seguir = e => { if (e.pointerType !== 'mouse') return; fl.x = e.clientX; fl.y = e.clientY; ver(true); };
    ag.addEventListener('pointerenter', seguir); ag.addEventListener('pointermove', seguir); ag.addEventListener('pointerleave', () => ver(false)); addEventListener('scroll', () => { if (fl.ver) ver(false); }, { passive: true });
  }
  const flecha = (W, H, dt) => {
    if (!fl.g) return; fl.t += ((fl.ver ? a === null ? 1 : .8 : 0) - fl.t) * (quieto ? 1 : 1 - Math.exp(-dt * 16)); fl.g.visible = fl.t > .02; if (!fl.g.visible) return;
    const Z = 2.4, k = (LEJOS - Z) / LEJOS * VH / H; fl.g.position.set((fl.x - W / 2) * k, (H / 2 - fl.y) * k, Z); fl.g.scale.setScalar(37 * k * fl.t); // la cabeza mide unos 77 px
    // quieta se hamaca en el ángulo en que mejor se lee; al arrastrar gira con el vaso y después vuelve
    fl.r += vel; if (a === null && Math.abs(vel) < .02) fl.r += (Math.round(fl.r / VUELTA) * VUELTA - fl.r) * Math.min(1, dt * 5);
    const va = quieto ? 0 : Math.sin(ult / 420); fl.v.rotation.y = .42 + fl.r + va * .3; fl.c.rotation.set(.1, fl.r + va * .2, va * .05);
  };
  const mix = (p, q, t) => p + (q - p) * t, suave = t => t * t * (3 - 2 * t);
  cuadro = t => {
    const W = cv.clientWidth, H = cv.clientHeight, b = mundo.getBoundingClientRect(), dt = Math.min(.05, (t - ult) / 1000 || .016); ult = t;
    if (b.bottom <= 0) { cv.style.visibility = 'hidden'; return; } cv.style.visibility = 'visible';
    if (a === null) { A.giro += vel; vel *= .94; if (Math.abs(vel) < .002) A.giro += (Math.round(A.giro / VUELTA) * VUELTA - A.giro) * Math.min(1, dt * 1.6); }
    A.salto += dt * 1.7; const gira = quieto ? 0 : (1 - suave(Math.min(1, A.salto))) * -VUELTA;
    const cel = W <= 760 && W < H, tab = !cel && W < H, s = Math.max(0, -b.top) / H, q = suave(Math.min(1, s)), C = window.CAFE || { p: 0, nivel: 0 }, u = quieto ? 0 : t / 1000;
    const hTop = 92 + .43 * W, hAlto = H - 122 - hTop; // en el celular ocupa lo que queda entre las letras y el botón
    const e0 = cel ? Math.min((hAlto + 12) / H * VH / 2.72, .82 * W / H * VH / 2.05) : tab ? .92 : Math.min(1.04, W / H * .78), ex = cel ? .34 : tab ? .4 : .62; // tamaño
    const hx = .5, hy = cel ? (hTop + hAlto / 2 - 14) / H : .63, fx = cel ? .85 : tab ? .8 : .635, fy = (C.nivel || H * .3) / H; // dónde, en pantalla
    let z = mix(e0, ex, q); const X = mix(hx, fx, q), Y = C.p > 0 ? mix(.38, fy, Math.min(1, C.p * 5)) : mix(hy, .38, q), k = quieto ? 1 : pulso(A.salto);
    // en el medidor el vaso se apoya en su lugar
    const hr = humor.getBoundingClientRect(), w = suave(Math.max(0, Math.min(1, (H - hr.top) / (H * .55)))), rr = ranura.getBoundingClientRect(); if ((w > .3) !== enHumor) { enHumor = !enHumor; ponerA(true); }
    const FX = mix(X, (rr.left + rr.width / 2) / W, w), FY = mix(Y, (rr.top + rr.height * .53) / H, w); z = mix(z, Math.min(rr.height / H * VH / 3.15, rr.width / H * VH / 2.15), w);
    A.g.position.set((FX - .5) * VH * W / H, (.5 - FY) * VH, 0); A.g.scale.set(z * (2 - k), z * k, z * (2 - k));
    A.g.rotation.set(.16 + my * .14 + Math.sin(u * 1.3) * .03 * (1 + q * 3), A.giro + gira + mx * .7 + Math.sin(u * .7) * .22 + q * VUELTA + C.p * mix(7, VUELTA, w), -.1 + mix(0, .34, q * (1 - w)) + Math.sin(u * 1.1) * (.03 + q * .1));
    flecha(W, H, dt); A.dibujar();
  };
  mientras(mundo, cuadro, () => cv.style.visibility = 'hidden');
  if (quieto) addEventListener('scroll', () => cuadro(0), { passive: true }); addEventListener('resize', () => cuadro(ult));
}

/* ---------- el del inicio cambia según lo último que sumaste ---------- */
function vestir(nuevo) {
  const m = window.MIVASO || {};   if (nuevo && m.vaso) { delInicio = m.vaso; if (!enHumor) ponerA(true); } if (!m.vaso) { delInicio = null; if (!enHumor) ponerA(false); } A?.llamar(m.nombre || '');
  if (quieto) requestAnimationFrame(() => { cuadro(0); });
}
addEventListener('mivaso', e => vestir(e.detail)); poneFuente.then(() => vestir(false));
