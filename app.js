{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const NS = 'http://www.w3.org/2000/svg', sv = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
const plata = n => '$' + n.toLocaleString('es-AR'), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }, leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

/* ---------- dibujos de la marca ---------- */
const trazo = (n, c) => sv('path', { d: DIBUJOS[n].d, 'fill-rule': 'evenodd', fill: 'currentColor', class: c || '' });
const dibujo = (n, sil) => { const o = DIBUJOS[n], s = sv('svg', { viewBox: `0 0 ${o.w} ${o.h}`, 'aria-hidden': 'true' }); if (sil) s.append(trazo(sil, 'sil')); s.append(trazo(n, 'tra')); return s; };
const ponerDibujos = r => r.querySelectorAll('[data-dib]').forEach(e => e.childElementCount || e.append(dibujo(e.dataset.dib, e.dataset.sil)));
ponerDibujos(document);
const letra = (n, x, y, i, tilde) => { const g = sv('g', { transform: `translate(${x} ${y})` }), l = sv('g', { class: 'letra', style: `--i:${i}` }), p = trazo(n); p.setAttribute('fill', 'inherit'); l.append(p); if (tilde) l.append(sv('path', { d: 'M92-20C70-34 104-104 136-116C172-128 194-92 170-66C148-42 112-10 92-20Z' })); g.append(l); return g; };
const lienzoLetras = (c, x, y, w, h) => { const s = sv('svg', { viewBox: `${x} ${y} ${w} ${h}`, class: c, 'aria-hidden': 'true' }); return s; };
{ // HATERS con el encastre original del flyer
  const uno = lienzoLetras('uno', 40, 24, 1112, 482);
  [...'HATERS'].forEach((c, i) => uno.append(letra(c, DIBUJOS[c].x, DIBUJOS[c].y, i)));
  $('h1').append(uno);
}
$$('[data-palabra]').forEach(e => { const s = sv('svg', { 'aria-hidden': 'true' }); let x = 0; const tx = e.dataset.palabra, t = tx.includes('Á'); [...tx].forEach((c, i) => { const n = c === 'Á' ? 'A' : c === 'R' ? 'R2' : c, o = DIBUJOS[n], k = 460 / o.h; const g = letra(n, 0, 0, i, c === 'Á'); g.setAttribute('transform', `translate(${x} 0) scale(${k})`); s.append(g); x += o.w * k - 4; }); s.setAttribute('viewBox', `0 ${t ? -125 : 0} ${x} ${t ? 585 : 460}`); e.append(s); e.classList.add('espera'); });
const ve = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('espera'); e.target.classList.add('vista'); ve.unobserve(e.target); } }), { threshold: .3 });
$$('.palabra').forEach(e => ve.observe(e));

/* ---------- fotos: ninguna se anima hasta estar cargada, así no aparecen de golpe ---------- */
const cargada = i => new Promise(ok => { const fin = () => Promise.race([i.decode ? i.decode().catch(() => 0) : 0, new Promise(r => setTimeout(r, 400))]).then(ok); if (i.complete) fin(); else { i.addEventListener('load', fin, { once: true }); i.addEventListener('error', ok, { once: true }); } });
const esperarFoto = i => { if (i.complete && i.naturalWidth) return; i.classList.add('cargando'); cargada(i).then(() => i.classList.remove('cargando')); };
$$('.cae').forEach(b => { b.classList.add('cargando'); cargada(b.querySelector('img')).then(() => b.classList.remove('cargando')); });
// con la portada ya lista, trae el resto para que esté antes de que llegues
addEventListener('load', () => setTimeout(() => { new Set(CARTA.flatMap(c => c.items).flatMap(i => [i.foto && 'r-' + i.foto, i.mini && 'm-' + i.mini]).filter(Boolean)).forEach(f => { new Image().src = `img/${f}.webp`; }); $$('img[loading=lazy]').forEach(i => i.loading = 'eager'); }, 1200));
{ // el vaso 3D es lo más pesado: se arma recién cuando ya se ven las letras y el botón
  let fue = false; const traer = () => { if (fue) return; fue = true; import('./vaso.js').then(() => { const v = $('#vaso3d'); if (v && !quieto) v.animate([{ transform: 'translateY(70vh)' }, { transform: 'none' }], { duration: 750, easing: 'cubic-bezier(.23,1,.32,1)' }); }).catch(() => {}); };
  if (quieto) traer(); else { $('.entrada p').addEventListener('animationend', traer, { once: true }); setTimeout(traer, 3500); }
}

/* ---------- horario ---------- */
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const ahora = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])); return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: +p.hour * 60 + +p.minute, f: i => new Date(Date.UTC(p.year, p.month - 1, +p.day + i)).toISOString().slice(0, 10) }; };
const proximo = () => { const { d, m, f } = ahora(); for (let i = 0; i < 14; i++) { const k = (d + i) % 7, h = FERIADOS.includes(f(i)) ? null : HORARIOS[k]; if (h && (i || m < h[1] - 10)) return { i, h, desde: i ? h[0] : Math.max(h[0], m), dia: i === 0 ? 'hoy' : i === 1 ? 'mañana' : 'el ' + DIAS[k], abierto: !i && m >= h[0] }; } };
let frase = '', hablando = false; const modo = () => $('#modo :checked').value;
// el QR de cada mesa abre la página con ?mesa=5: arranca en la carta y el pedido va a esa mesa
let mesa = 0; const enMesa = () => mesa && modo() === 'aca';
const sentar = n => { n = Math.round(+n); if (!(n > 0 && n < 100)) return; mesa = n; const r = $('#modo [value=aca]'); r.checked = true; r.nextElementSibling.lastChild.textContent = `Mesa ${n}`; const p = $('#enmesa'); p.textContent = `Estás en la mesa ${n}. Pedí y te lo llevamos.`; p.hidden = false; };
const ponerMesa = () => { $('#cuando').closest('label').hidden = !!enMesa(); }; { const q = new URLSearchParams(location.search); sentar(q.get('mesa')); const va = mesa || q.has('pedir') ? '#carta' : location.hash === '#tarjeta' && '#tarjeta'; if (va) { let toco = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(e => addEventListener(e, () => { toco = true; }, { once: true, passive: true })); const ir = () => toco || $(va).scrollIntoView({ behavior: 'instant' }); addEventListener('load', () => { ir(); [300, 900, 1800].forEach(m => setTimeout(ir, m)); }); } }
function horario() {
  const p = proximo(); $$('[data-estado]').forEach(e => e.textContent = p.abierto ? `Abierto ahora, hasta las ${hm(p.h[1])}` : `Cerrado. Abrimos ${p.dia} a las ${hm(p.h[0])}`);
  frase = p.abierto ? 'hoy hay café' : `${p.dia} hay café`; if (!hablando) $('#subtitulo').textContent = p.abierto ? 'hay café' : frase; // como los subtítulos de sus reels
  const s = $('#cuando'), v = s.value; s.textContent = ''; const op = [];
  if (p.abierto) op.push('Lo antes posible'); for (let t = Math.ceil((p.desde + (p.abierto ? 15 : 0)) / 15) * 15; t <= p.h[1] - 10; t += 15) op.push(`${p.dia[0].toUpperCase() + p.dia.slice(1)} ${hm(t)}`);
  if (p.abierto && modo() === 'aca') op[0] = 'Ya estoy en el local';
  op.forEach(o => { const x = new Option(o, o), h = o.match(/(\d+):(\d+)$/); x.dataset.t = h ? Date.parse(`${ahora().f(p.i)}T${h[1].padStart(2, '0')}:${h[2]}:00-03:00`) : ''; s.append(x); }); if (op.includes(v)) s.value = v;
}

/* ---------- carta ---------- */
const TODO = [...CARTA.flatMap(c => c.items), ...TIENDA], porNombre = n => TODO.find(i => i.n === n);
let pedido = leer('haters-pedido', []).filter(l => { const i = porNombre(l.n); return i && !i.agotado; }), uid = 0;
{ const u = leer('haters-ultimo', null); if (u && Date.now() - u.t > 72e5 && JSON.stringify(u.l) === JSON.stringify(pedido)) pedido = []; } // ya lo mandó hace rato: arranca vacío
const opciones = ops => { const f = el('div', 'ops'), k = 'op' + uid++; f.setAttribute('role', 'radiogroup'); f.setAttribute('aria-label', 'Elegí'); ops.forEach((o, i) => { const l = el('label'), r = el('input'); r.type = 'radio'; r.name = k; r.value = o; r.checked = !i; l.append(r, el('span', '', o)); f.append(l); }); return f; };
// café hasta la mitad del botón, con el texto repetido en claro adentro
const listo = (b, t) => { if (!b.dataset.antes) { b.dataset.antes = b.textContent; b.style.minWidth = b.offsetWidth + 'px'; } b.textContent = t; b.classList.add('listo'); clearTimeout(b.reloj); b.reloj = setTimeout(() => { b.textContent = b.dataset.antes; delete b.dataset.antes; b.classList.remove('listo'); }, 1100); };
const boton = (it, caja, corto) => { if (it.agotado) return el('span', 'no', 'Agotado'); const b = el('button', 'sumar', corto ? '+' : 'Sumar'); b.type = 'button'; b.setAttribute('aria-label', 'Sumar ' + it.n); b.onclick = () => { sumar(it, [...caja.querySelectorAll('.ops :checked')].map(o => o.value).join(', ') || undefined, caja.querySelector('img,.prenda,.mini svg') || b); listo(b, corto ? '✓' : 'Sumado'); }; return b; };
// lo que va en la lista: su foto, o la bebida dibujada con lo que lleva, o el gato si todavía no hay foto
const onda = (y, a) => `M-4 ${y}Q12 ${y - a} 28 ${y}T60 ${y}T92 ${y}T124 ${y}V130H-4Z`;
const mini = it => {
  const c = el('span', 'mini'); if (it.mini) { const g = el('img'); g.src = `img/m-${it.mini}.webp`; g.alt = ''; g.width = g.height = 440; esperarFoto(g); c.append(g); c.classList.add('real'); return c; }
  const t = TAZAS[it.n], f = VASOS[it.n] || FRIOS[it.n], k = 'mi' + uid++, s = sv('svg', { viewBox: '0 0 120 120', 'aria-hidden': 'true' }), P = (d, fill, a = {}) => { const p = sv('path', { d, fill, ...a }); s.append(p); return p; }, cp = sv('clipPath', { id: k }), B = { stroke: '#6f2129', 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
  if (t) { // taza cortada al medio
    const [al, caf, lec, esp] = t, h = 66 * al, y = 96 - h, d = `M22 ${y}H86V${96 - 22}Q86 96 64 96H44Q22 96 22 ${96 - 22}Z`; cp.append(sv('path', { d })); s.append(cp); P(`M86 ${y + 9}H92Q106 ${y + 9} 106 ${y + h * .42}Q106 ${y + h * .7} 86 ${y + h * .7}`, 'none', B); P(d, '#faefd9');
    const g = sv('g', { 'clip-path': `url(#${k})` }), H = h - 9; let Y = 96; [[caf, '#3a1c10'], [lec, '#c08a5c'], [esp, '#fff8ea']].forEach(([q, col]) => { if (!q) return; Y -= H * q; g.prepend(sv('path', { d: onda(Y, 5), fill: col })); }); s.append(g); P(d, 'none', B); P('M14 105H94', 'none', B);
  } else if (f) { // vaso con hielo
    const col = Array.isArray(f) ? f : Object.values(f)[0], d = 'M30 14H90L82 98Q81 106 73 106H47Q39 106 38 98Z', gr = sv('linearGradient', { id: k + 'g', x1: 0, y1: 1, x2: 0, y2: 0 }); [[.2, col[0]], [.75, col[1]]].forEach(([o, x]) => gr.append(sv('stop', { offset: o, 'stop-color': x }))); cp.append(sv('path', { d })); s.append(cp, gr); P(d, '#fff8ea');
    const g = sv('g', { 'clip-path': `url(#${k})` }); g.append(sv('path', { d: onda(30, 5), fill: `url(#${k}g)` })); [[44, 27, 14], [66, 34, -12]].forEach(([x, y, r]) => g.append(sv('rect', { x, y, width: 17, height: 17, rx: 4, fill: '#ffffff', opacity: .5, transform: `rotate(${r} ${x + 8} ${y + 8})` }))); if (col[2]) g.append(sv('circle', { cx: 60, cy: 26, r: 17, fill: '#fff3d6' })); s.append(g); P(d, 'none', B);
  } else if (COMIDA(it.n)) COMIDA(it.n).forEach(([d, r, w, col]) => P(d, r, w ? { ...B, 'stroke-width': w, ...(col && { stroke: col }) } : {}));
  else { c.classList.add('sinfoto'); c.append(dibujo('gato')); return c; }
  c.append(s); return c;
};
function mostrar(id, anima) {
  const c = CARTA.find(x => x.id === id), p = $('#panel'), F = el('div', 'fotos'), L = el('div', 'filas'); p.textContent = '';
  $$('.rubros button').forEach(b => { const s = b.dataset.id === id; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; if (s) p.setAttribute('aria-labelledby', b.id); });
  const sin = c.items.filter(i => i.agotado && !i.foto), muchos = sin.length > 3, S = el('div', 'filas'); // agotados: van al final con su foto; si son más de tres, detrás de un botón
  [...c.items].sort((a, b) => !!a.agotado - !!b.agotado).forEach(it => {
    if (it.foto) { const a = el('article', it.agotado ? 'plato agotado' : 'plato'), im = el('div', 'im'), g = el('img'), pie = el('div', 'pie'); g.src = `img/r-${it.foto}.webp`; g.alt = it.n; esperarFoto(g); im.append(g); a.append(im, el('h3', '', it.n)); if (it.d) a.append(el('p', 'd', it.d)); if (!it.agotado) [it.op, it.op2].forEach(o => o && a.append(opciones(o))); pie.append(el('span', 'precio', plata(it.p)), boton(it, a)); a.append(pie); F.append(a); }
    else { const a = el('article', it.agotado ? 'fila agotado' : 'fila'); a.append(mini(it), el('h3', '', it.n)); if (!it.agotado) a.append(el('span', 'precio', plata(it.p))); a.append(boton(it, a, 1)); if (it.d) a.append(el('p', 'd', it.d)); if (!it.agotado) [it.op, it.op2].forEach(o => o && a.append(opciones(o))); (it.agotado && muchos ? S : L).append(a); }
  }); p.append(F, L); p.classList.toggle('cambio', !!anima); [...F.children, ...L.children].forEach((a, i) => a.style.setProperty('--i', i));
  if (muchos) { const b = el('button', 'verno'), t = v => { S.hidden = !v; b.setAttribute('aria-expanded', v); b.textContent = v ? 'Ocultar los agotados' : `Ver ${sin.length} agotados`; }; b.type = 'button'; b.onclick = () => t(S.hidden); t(false); p.append(b, S); }
}
CARTA.forEach(c => { const b = el('button', '', c.nombre); b.type = 'button'; b.id = 'r-' + c.id; b.dataset.id = c.id; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'panel'); b.onclick = e => { mostrar(c.id, e.detail > 0); b.scrollIntoView({ block: 'nearest', inline: 'center' }); const p = $('#panel').getBoundingClientRect().top; if (innerWidth <= 760 && p < 0) scrollBy({ top: p - 84, behavior: 'instant' }); }; $('.rubros').append(b); });
$('.rubros').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const b = $$('.rubros button'), n = b[(b.indexOf(document.activeElement) + d + b.length) % b.length]; n.focus(); n.click(); });
mostrar('combos');

/* al tocar una foto se abre en grande; se cierra tocando en cualquier lado */
const VF = el('dialog'); VF.id = 'verfoto'; VF.onclick = () => VF.close(); document.body.append(VF);
$('#panel').addEventListener('click', e => { const f = e.target.closest('.mini.real')?.closest('.fila'); if (!f) return; const g = el('img'), n = f.querySelector('h3').textContent, x = el('button', '', 'Cerrar'); g.src = f.querySelector('.mini img').src; g.alt = n; g.width = g.height = 440; x.type = 'button'; const p = el('div'); p.append(el('h3', '', n), x); VF.setAttribute('aria-label', n); VF.replaceChildren(g, p); $('#lupa')?.classList.remove('si'); VF.showModal(); });
/* con mouse, la foto grande aparece al lado del cursor sin tocar nada */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const l = el('div'), g = el('img'); l.id = 'lupa'; l.setAttribute('aria-hidden', 'true'); g.alt = ''; l.append(g); document.body.append(l); let x = 0, y = 0, X = 0, Y = 0, si = false;
  const sigue = () => { X += (x - X) * (quieto ? 1 : .2); Y += (y - Y) * (quieto ? 1 : .2); l.style.translate = `${X.toFixed(1)}px ${Y.toFixed(1)}px`; if (si) requestAnimationFrame(sigue); };
  document.addEventListener('pointermove', e => {
    const f = e.pointerType === 'mouse' && !e.target.closest?.('.sumar,.ops') && e.target.closest?.('.fila'), im = f && f.querySelector('.mini.real img'); if (!im) { si = false; l.classList.remove('si'); return; }
    x = Math.min(innerWidth - 262, e.clientX + 26); y = e.clientY + 280 > innerHeight ? e.clientY - 262 : e.clientY + 24; if (g.src !== im.src) g.src = im.src; if (!si) { si = true; X = x; Y = y; l.classList.add('si'); sigue(); }
  }, { passive: true });
  const fuera = () => { si = false; l.classList.remove('si'); }; addEventListener('scroll', fuera, { passive: true }); document.documentElement.addEventListener('pointerleave', fuera);
}

/* ---------- tarjeta de sellos: en la demo queda guardada solo en este aparato ---------- */
let sumarSello = () => {}, sacarTarjeta = () => {}, miTarjeta = () => null;
const cifras = x => String(x || '').replace(/\D/g, ''), telOk = x => { const n = cifras(x).length; return n >= 8 && n <= 15; };
{
  let t = leer('haters-tarjeta', null); const lis = Array.from({ length: SELLOS }, (_, i) => { const l = el('li', i === SELLOS - 1 ? 'gratis' : ''); l.append(dibujo('vaso', 'vasoS')); if (i === SELLOS - 1) l.append(el('b', '', 'Gratis')); $('#sellos').append(l); return l; });
  const ver = nuevo => {
    const n = t?.s || 0, f = SELLOS - n; lis.forEach((l, i) => { l.classList.toggle('va', i < n); l.classList.toggle('recien', !!nuevo && i === n - 1); }); $('#sellos').setAttribute('aria-label', `${n} de ${SELLOS} sellos`);
    $('#sacar').hidden = !!t; $('#tengo').hidden = !t; $('#t-de').textContent = t ? t.n : ''; if (!t) return;
    $('.van').textContent = !f ? 'Tenés un café gratis. Pedilo en la caja.' : n ? `${n === 1 ? 'Va 1 sello' : `Van ${n} sellos`}. ${f === 1 ? 'Te falta uno.' : `Te faltan ${f}.`}` : `Listo, ${t.n}. Tu próxima compra suma el primero.`; $('#sellar').textContent = f ? 'Sumar un sello' : 'Usar el café gratis';
  };
  const poner = v => { t = v; guardar('haters-tarjeta', t); };
  sumarSello = () => { if (!t || t.s >= SELLOS) return; poner({ ...t, s: t.s + 1 }); ver(true); };
  miTarjeta = () => t; sacarTarjeta = (n, tel) => { if (t || !n || !telOk(tel)) return; poner({ n: n.slice(0, 20), tel: cifras(tel), s: 0 }); ver(); };
  $('#sacar').onsubmit = e => { e.preventDefault(); const n = $('#t-nombre').value.trim(), tel = $('#t-tel').value.replace(/\D/g, ''), er = $('#sacar .error'); if (!n) { er.textContent = 'Falta tu nombre.'; return $('#t-nombre').focus(); } if (tel.length < 8) { er.textContent = 'Revisá el número, parece que le faltan dígitos.'; return $('#t-tel').focus(); } er.textContent = ''; poner({ n, tel, s: 0 }); ver(); misDatos(); $('#sellar').focus({ preventScroll: true }); };
  $('#sacar').noValidate = true; $('#sellar').onclick = () => { if (t.s >= SELLOS) { poner({ ...t, s: 0 }); ver(); } else sumarSello(); }; $('#soltar').onclick = () => { poner(null); ver(); $('#t-nombre').focus({ preventScroll: true }); };
  ver();
}

/* ---------- el local: quiénes son, fotos y mapa ---------- */
{
  $('#bio').textContent = LOCAL.bio; const c = $('.afiches');
  LOCAL.fotos.forEach(([f, alt]) => { const l = el('li'), a = el('a'), g = el('img'); a.href = 'https://www.instagram.com/haters.coffee/'; a.target = '_blank'; a.rel = 'noopener'; g.src = `img/ig-${f}.webp`; g.alt = alt; g.loading = 'lazy'; g.width = 560; g.height = 700; a.append(g); l.append(a); c.append(l); });
  const M = MAPA, s = sv('svg', { viewBox: '-330 -215 660 400', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' }), v = (d, c) => s.append(sv('path', { d, class: c })); v(M.plz, 'plaza'); v(M.pe, 'senda'); v(M.ca, 'via'); v(M.av, 'via av');
  M.n.forEach(n => { const t = sv('text', { transform: `translate(${n.x} ${n.y}) rotate(${n.a})`, class: n.k > 2 ? 'gr' : '', dy: '.32em' }); t.textContent = n.t; s.append(t); });
  const p = sv('g', { class: 'aca' }), gl = dibujo('gato'), o = DIBUJOS.gato; p.append(sv('path', { d: 'M0 0L-17 -26H17Z' }), sv('rect', { x: -48, y: -112, width: 96, height: 90, rx: 24 })); gl.setAttribute('x', -36); gl.setAttribute('y', -112 + 45 - 36 * o.h / o.w); gl.setAttribute('width', 72); gl.setAttribute('height', 72 * o.h / o.w); p.append(gl); s.append(p); $('.mapa').append(s, el('small', '', '© colaboradores de OpenStreetMap'));
}

/* ---------- tienda: cada producto se dibuja con el arte de la marca ---------- */
{
  const arte = (n, x, y, w, c) => { const o = DIBUJOS[n], p = trazo(n); p.setAttribute('transform', `translate(${x} ${y}) scale(${w / o.w})`); p.setAttribute('fill', c); return p; };
  const f = (d, fill, borde) => sv('path', { d, fill, ...(borde ? { stroke: borde, 'stroke-width': 9, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } : {}) });
  const B = '#6f2129', O = '#571920', C = '#efe8d8', K = '#faefd9', S = '#dccfb4', N = '#120d0c', A = '#eef23c';
  const PRENDAS = {
    bolsa: () => [f('M78 62H322L338 410Q338 428 320 428H80Q62 428 62 410Z', C), f('M290 62H322L338 410Q338 428 320 428H296Z', S), f('M78 20H322V74H78Z', S), f('M64 52H336V78H64Z', A), arte('marca', 92, 128, 182, B), f('M92 238H274V390H92Z', B), arte('gato', 112, 250, 142, C)],
    remera: () => [f('M138 40L38 92Q26 99 30 113L58 190Q63 203 76 198L104 187V396Q104 412 120 412H280Q296 412 296 396V187L324 198Q337 203 342 190L370 113Q374 99 362 92L262 40Q200 92 138 40Z', B), f('M138 40Q200 92 262 40L248 33Q200 70 152 33Z', O), f('M109 190V232M291 190V232', 'none', O), arte('marca', 134, 150, 132, C)],
    taza: () => [f('M292 156H322Q366 156 366 212Q366 286 286 288', 'none', B), f('M52 104H300V336Q300 386 250 386H102Q52 386 52 336Z', K, B), f('M52 104H300V132H52Z', B), arte('gato', 84, 168, 184, B)],
    tote: () => [f('M138 150V88Q138 34 200 34Q262 34 262 88V150', 'none', B), f('M66 138H334L350 402Q350 418 334 418H66Q50 418 50 402Z', K, B), arte('manu', 122, 168, 166, B)]
  };
  TIENDA.forEach((it, i) => {
    const a = el('article', i ? 'cosa' : 'cosa grande'), im = el('div', 'im'), t = el('div', 'txt'), pie = el('div', 'pie'), s = sv('svg', { viewBox: '0 0 400 440', class: 'prenda', 'aria-hidden': 'true' });
    s.append(...PRENDAS[it.dib]()); im.append(s); t.append(el('h3', '', it.n)); if (it.d) t.append(el('p', 'd', it.d)); if (it.op && !it.agotado) t.append(opciones(it.op)); pie.append(el('span', 'precio', plata(it.p)), boton(it, a)); t.append(pie); a.append(im, t); $('.estante').append(a);
  });
}

/* ---------- pedido ---------- */
// qué vaso le toca a cada bebida: null si no va en vaso, {} de papel, {c} transparente
const vasoDe = ({ n, op = '' }) => { const f = FRIOS[n]; if (f) { const c = Array.isArray(f) ? f : f[Object.keys(f).find(k => op.split(', ').includes(k))]; return c ? { c } : {}; } return ['cafe', 'combos'].some(id => CARTA.find(c => c.id === id).items.some(i => i.n === n)) ? {} : null; };
let ultima = null, recien = null;
function miVaso(nuevo = false) {
  const esta = ultima && pedido.some(l => l.n === ultima.n && l.op === ultima.op) && vasoDe(ultima), l = esta ? ultima : pedido.findLast(vasoDe), vaso = l ? vasoDe(l) : null;
  window.MIVASO = { vaso, nombre: $('#nombre').value.trim().split(/\s+/)[0].slice(0, 12) }; dispatchEvent(new CustomEvent('mivaso', { detail: nuevo }));
}
function sumar(it, op, desde) {
  const l = pedido.find(x => x.n === it.n && x.op === op); l ? l.c++ : pedido.push(recien = { n: it.n, op, c: 1 }); ultima = { n: it.n, op }; pintar(); recien = null; volar(desde); miVaso(!!vasoDe(ultima));
}
function volar(desde) {
  const des = [...$$('.mio,#barra')].find(b => b.offsetParent !== null || getComputedStyle(b).display !== 'none'); if (!des) return; const b = des.querySelector('b'); 
  const fin = () => { b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); }; if (quieto || !desde) return fin();
  const a = desde.getBoundingClientRect(), z = b.getBoundingClientRect(), propio = desde.tagName !== 'BUTTON', v = propio ? desde.cloneNode(true) : dibujo('vaso', 'vasoS'); v.removeAttribute('class'); v.classList.add('vuela'); if (!propio) { v.style.width = '54px'; v.style.color = '#6f2129'; v.firstChild.style.fill = '#efe8d8'; } document.body.append(v);
  const x = a.left + a.width / 2 - 55, y = a.top + a.height / 2 - 40, X = z.left - 30, Y = z.top - 20;
  v.animate([{ transform: `translate(${x}px,${y}px) scale(1.5)` }, { transform: `translate(${(x + X) / 2}px,${Math.min(y, Y) - 90}px) scale(1.1) rotate(160deg)`, offset: .5 }, { transform: `translate(${X}px,${Y}px) scale(.2) rotate(360deg)` }], { duration: 650, easing: 'cubic-bezier(.4,0,.5,1)' }).onfinish = () => { v.remove(); fin(); }; setTimeout(() => v.remove(), 1500);
}
function pintar() {
  const n = pedido.reduce((a, l) => a + l.c, 0), t = pedido.reduce((a, l) => a + l.c * porNombre(l.n).p, 0), u = $('#lista'); u.textContent = '';
  pedido.forEach(l => { const li = el('li', l === recien ? 'nuevo' : ''), a = el('div', '', l.n), q = el('div', 'cant'); if (l.op) a.append(el('small', '', l.op)); const b = (s, d, t) => { const x = el('button', '', s); x.type = 'button'; x.setAttribute('aria-label', `${t} ${l.n}`); x.onclick = () => { l.c += d; pedido = pedido.filter(p => p.c > 0); pintar(); }; return x; }; q.append(b('−', -1, 'Quitar uno de'), el('b', '', l.c), b('+', 1, 'Sumar uno de')); li.append(a, el('span', '', plata(l.c * porNombre(l.n).p)), q); u.append(li); });
  $$('[data-cuenta]').forEach(e => e.textContent = n); $$('[data-total]').forEach(e => e.textContent = plata(t)); $('#total').textContent = plata(t);
  $('#pedido').classList.toggle('lleno', n > 0); if (n) { $('#pedido').classList.remove('salio'); $('#enviado').hidden = true; } document.body.classList.toggle('hay', n > 0); $('#barra span').textContent = n ? 'Ver pedido' : 'Armar pedido'; $$('[data-pedir]').forEach(e => e.textContent = n ? 'Mi pedido' : 'Armar pedido'); guardar('haters-pedido', pedido); enlace(); miVaso(); acompanar(); siempre();
}
// si pidió solo bebida, algo dulce; si pidió solo comida, una bebida; si ya tiene las dos, nada
const rubroDe = n => CARTA.find(c => c.items.some(i => i.n === n))?.id; // lo de la tienda no tiene rubro
function acompanar() {
  const caja = $('#acompana'), rub = pedido.map(l => rubroDe(l.n)), combo = rub.includes('combos'), bebe = combo || rub.some(r => ['cafe', 'frio', 'sin'].includes(r)), come = combo || rub.some(r => ['dulce', 'salado'].includes(r));
  const s = bebe !== come && ACOMPANAR[bebe ? 'dulce' : 'bebida'].find(([n]) => { const i = porNombre(n); return i && !i.agotado; }), k = s ? s[0] : ''; if (caja.dataset.k === k) return; caja.dataset.k = k; caja.hidden = !s; caja.textContent = ''; if (!s) return;
  const it = porNombre(s[0]), op = s[1] || undefined, im = el('img'), t = el('div'), b = el('button', 'sumar', 'Sumar'); im.src = `img/r-${s[2]}.webp`; im.alt = ''; b.type = 'button'; b.setAttribute('aria-label', 'Sumar ' + it.n);
  b.onclick = () => { sumar(it, op, im); $('#lista li:last-child .cant button:last-child')?.focus({ preventScroll: true }); };
  t.append(el('b', '', it.n), el('span', '', (op ? op + ', ' : '') + plata(it.p))); caja.append(el('p', '', '¿Algo para acompañar?'), im, t, b);
}
/* lo de siempre: el último pedido que mandó desde este aparato */
function siempre() {
  const u = leer('haters-ultimo', null), caja = $('#siempre'), hay = (Array.isArray(u?.l) ? u.l : []).filter(l => { const i = porNombre(l.n); return i && !i.agotado && l.c > 0; }); caja.hidden = !hay.length || pedido.length > 0; if (caja.hidden) return;
  const falta = u.l.filter(l => !hay.includes(l)).map(l => l.n);
  $('#siempre p').textContent = hay.map(l => `${l.c} ${l.n}${l.op ? ` (${l.op})` : ''}`).join(', ') + (falta.length ? `. Hoy no hay ${falta.join(', ')}.` : ''); $('#siempre b').textContent = plata(hay.reduce((a, l) => a + l.c * porNombre(l.n).p, 0));
  $('#siempre .boton').onclick = () => { pedido = hay.map(l => ({ n: l.n, op: l.op, c: l.c })); ultima = null; pintar(); miVaso(true); abrir(); };
}
const misDatos = () => { const t = miTarjeta(); if (!t) return; if (!$('#nombre').value) $('#nombre').value = t.n; if (!$('#tel').value) { $('#tel').value = t.tel; $('#tel').dispatchEvent(new Event('change')); } enlace(); };
function enlace() {
  const t = pedido.reduce((a, l) => a + l.c * porNombre(l.n).p, 0), nom = $('#nombre').value.trim(), nota = $('#nota').value.trim().replace(/[\s.,]*\n\s*/g, '. ');
  const aca = modo() === 'aca', tx = [`Hola Haters, quiero pedir ${enMesa() ? `para la mesa ${mesa}` : aca ? 'para comer ahí' : 'para retirar'}:`, '', ...pedido.map(l => `${l.c} x ${l.n}${l.op ? ` (${l.op})` : ''}: ${plata(l.c * porNombre(l.n).p)}`), '', `Total: ${plata(t)}`, enMesa() ? `Mesa: ${mesa}` : `${aca ? 'Llego' : 'Retiro'}: ${$('#cuando').value}`, ...(nom ? [`Nombre: ${nom}`] : []), ...(telOk($('#tel').value) ? [`Teléfono: ${$('#tel').value.trim()}`] : []), ...(nota ? [`Aclaración: ${nota}`] : [])].join('\n');
  $('#mandar').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(tx)}`;
}
/* si la página está conectada con el panel, el pedido entra directo a Pedidos; si no, sale por WhatsApp */
let conectada = null;
const conectar = f => { conectada = f; $('#mandar').textContent = 'Enviar pedido'; $('#mandar').removeAttribute('target'); $('#como').textContent = 'Le llega directo al café.'; };
// sin nombre y teléfono no sale: es lo que lo carga como cliente y le suma el sello
const falta = () => { const n = $('#nombre'), t = $('#tel'), tx = !n.value.trim() ? 'Falta tu nombre, así te llamamos cuando esté.' : telOk(t.value) ? '' : t.value.trim() ? 'Revisá tu teléfono, parece que le faltan dígitos.' : 'Falta tu teléfono, así sumás el sello.'; if (!tx) return false; $('#como').textContent = tx; $('#como').classList.add('mal'); (n.value.trim() ? t : n).focus(); return true; };
const mandarAlPanel = async () => {
  const nom = $('#nombre').value.trim(), b = $('#mandar'); if (falta()) return; const tel = $('#tel').value.trim(); if (b.dataset.va || !pedido.length) return; b.dataset.va = 1; b.textContent = 'Enviando';
  const aca = modo() === 'aca', x = $('#cuando').selectedOptions[0], p = { id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nom, tel, nota: $('#nota').value.trim().replace(/[\s.,]*\n\s*/g, '. '), modo: modo(), ...(enMesa() ? { mesa } : {}), t: Date.now(), para: (!enMesa() && +x.dataset.t) || Date.now() + 15 * 60000, l: pedido.map(l => ({ n: l.n, op: l.op || '', c: l.c })) };
  let ok = true; try { await conectada(p); } catch { ok = false; } delete b.dataset.va; b.textContent = 'Enviar pedido'; if (!ok) { $('#como').textContent = 'No salió. Probá de nuevo.'; return; }
  guardar('haters-ultimo', { l: pedido, t: Date.now() }); sacarTarjeta(nom, tel); sumarSello(); pedido = []; $('#nota').value = ''; $('#como').textContent = 'Le llega directo al café.'; pintar();
  $('#enviado h4').textContent = `Listo, ${nom}`; $('#enviado p').textContent = enMesa() ? `Tu pedido ya le llegó al café. Te lo llevamos a la mesa ${mesa}.` : aca ? 'Tu pedido ya le llegó al café. Te llamamos por tu nombre.' : `Tu pedido ya le llegó al café. Pasá a buscarlo ${x.dataset.t ? x.value.toLowerCase().replace(/ (\d)/, ' a las $1') : 'en un rato'}.`; $('#pedido').classList.add('salio'); $('#enviado').hidden = false; $('#enviado').focus({ preventScroll: true }); $('#pedido').scrollTop = 0;
};
(async () => {
  const c = window.claude; if (!c?.use) { if (parent !== self && new URLSearchParams(location.search).has('panel')) conectar(async p => parent.postMessage({ tipo: 'pedidos', l: [p] }, location.origin)); return; } const [emb, db, user] = await Promise.all(['embed', 'db', 'user'].map(n => c.use(n).catch(() => null)));
  const puede = !!(db && await user?.canEdit?.()); let enPanel = false;
  const enviar = async p => { if (enPanel) emb.emit({ tipo: 'pedidos', l: [p] }); if (puede) { const g = db.doc('pedidos/' + p.id).set(p); enPanel ? g.catch(() => 0) : await g; } };
  if (puede) conectar(enviar);
  // adentro del panel, le pasa también los que entraron desde otro aparato
  const ver = d => { if (enPanel || !d?.panel) return; enPanel = true; conectar(enviar); if (puede) db.collection('pedidos').orderBy('t', 'desc').limit(40).onSnapshot(s => { const l = s.docs.map(x => x.data()); if (l.length) emb.emit({ tipo: 'pedidos', l }); }, () => 0); };
  if (emb) { emb.onInput?.(ver); ver(await emb.input?.()); }
})();
$('#mandar').addEventListener('click', e => { if (conectada) { e.preventDefault(); return mandarAlPanel(); } if (falta()) return e.preventDefault(); guardar('haters-ultimo', { l: pedido, t: Date.now() }); sacarTarjeta($('#nombre').value.trim(), $('#tel').value); sumarSello(); }); horario();
ponerMesa(); $('#modo').addEventListener('change', () => { ponerMesa(); $('#t-cuando').textContent = modo() === 'aca' ? '¿Cuándo venís?' : '¿Cuándo pasás?'; horario(); enlace(); }); setInterval(horario, 60000); $('#tel').addEventListener('change', e => { let d = cifras(e.target.value); if (d.length > 10) d = d.replace(/^549?/, ''); if (d.length === 8) d = '11' + d; if (d.length === 10 && d.startsWith('11')) e.target.value = `11 ${d.slice(2, 6)}-${d.slice(6)}`; enlace(); }); $('#datos').addEventListener('input', e => { if ($('#como').classList.contains('mal')) { $('#como').classList.remove('mal'); $('#como').textContent = conectada ? 'Le llega directo al café.' : 'Se abre WhatsApp con el pedido escrito. El café te confirma por ahí.'; } enlace(); if (e.target.id === 'nombre') miVaso(); }); $('#datos').addEventListener('submit', e => e.preventDefault()); misDatos(); pintar();
$$('[data-suma]').forEach(b => b.onclick = () => { const it = porNombre(b.dataset.suma); if (!it.agotado) sumar(it, it.op?.[0], b.querySelector('img')); });
let volver; const chico = () => innerWidth <= 1000;
const abrir = () => { if (!pedido.length) return $('#carta').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }); if (!chico()) return $('#carta .rubros').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'start' }); volver = document.activeElement; document.documentElement.classList.add('abierto'); document.body.classList.add('abierto'); $('.cerrar').focus(); }, cerrar = () => { document.documentElement.classList.remove('abierto'); document.body.classList.remove('abierto'); volver?.focus({ preventScroll: true }); };
$$('[data-abrir]').forEach(b => b.onclick = abrir); $('.cerrar').onclick = cerrar; $('#velo').onclick = cerrar; addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('abierto')) cerrar(); });

/* ---------- el café que se vacía ---------- */
const caf = $('#cafe'), arr = $('.arriba'), ah = $('.ahora'), fijo = $('.fijo'); window.CAFE = { p: 0, nivel: 0 };
function bajar(t) {
  document.body.classList.toggle('bajo', $('#humor').getBoundingClientRect().top < innerHeight * .4);
  const rc = $('#carta').getBoundingClientRect(); document.body.classList.toggle('encarta', rc.top < 90 && rc.bottom > 90); document.body.classList.toggle('armando', rc.top < innerHeight * .6 && rc.bottom > innerHeight * .5 || $('footer').getBoundingClientRect().top < innerHeight - 90); // el logo taparía categorías y precios
  const r = caf.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return;
  const p = Math.max(0, Math.min(1, -r.top / (r.height - fijo.offsetHeight))), nivel = Math.max(0, Math.min(1, p / .72)), H = fijo.offsetHeight, y0 = -30 + nivel * (H + 90); CAFE.p = p; CAFE.nivel = p <= 0 ? 0 : y0;
  if (p <= 0) arr.style.clipPath = 'none'; else { let d = ''; const am = quieto ? 0 : 20 * Math.min(1, p * 12); for (let i = 0; i <= 36; i++) { const x = i / 36; d += `${(x * 100).toFixed(1)}% ${(y0 + Math.sin(x * 9 + t / 520) * am + Math.sin(x * 17 - t / 370) * am * .45).toFixed(1)}px,`; } arr.style.clipPath = `polygon(${d}100% 100%,0 100%)`; }
  const k = Math.max(0, Math.min(1, (p - .76) / .16)); ah.style.visibility = k > 0 ? 'visible' : 'hidden'; ah.style.setProperty('--k', k * 125 + '%');
}
let visto = false; new IntersectionObserver(e => { visto = e[0].isIntersecting; if (visto) requestAnimationFrame(ola); }).observe(caf);
const ola = t => { if (!visto) return; bajar(t); if (!quieto) requestAnimationFrame(ola); }; addEventListener('scroll', () => bajar(performance.now()), { passive: true }); addEventListener('resize', () => bajar(0));

/* ---------- medidor de mal humor ---------- */
{
  const sub = DIBUJOS.gato.d.match(/M[^M]+/g), g = sv('svg', { viewBox: '0 0 750 676', 'aria-hidden': 'true' }), P = (d, a) => { const p = sv('path', { d, ...a }); g.append(p); return p; }, L = { fill: 'none', stroke: 'currentColor', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  P(sub.filter((_, i) => i < 3 || i > 10).join(''), { fill: 'currentColor', 'fill-rule': 'evenodd' }); // el gato sin ojos ni boca
  P('M396 281Q418 268 442 272Q432 288 414 303Q404 294 396 281Z', { fill: 'currentColor' });
  const ojos = [1, -1].map(() => P('', { fill: 'currentColor', stroke: 'currentColor', 'stroke-width': 7, 'stroke-linejoin': 'round' })), brillo = [1, -1].map(() => P('', { fill: 'none', stroke: 'var(--bordo)', 'stroke-width': 9, 'stroke-linecap': 'round' })), cejas = [1, -1].map(() => P('', { ...L, 'stroke-width': 17 })), boca = P('', { ...L, 'stroke-width': 13 });
  $('#gatito').append(g);
  // por nivel: párpado de arriba, de abajo, comisura de afuera, de adentro, brillo, ceja afuera, ceja adentro, opacidad de ceja, boca (+ sonríe)
  const C = [[-64, -36, 12, 12, 0, 172, 172, 0, 1], [-52, 46, 0, 0, 1, 178, 178, 0, .6], [-27, 27, 0, 4, 1, 190, 194, 0, .15], [-14, 32, -6, 8, 1, 190, 206, 1, -.45], [-2, 40, -20, 16, 1, 166, 218, 1, -1]];
  const r = $('#odio'); let x = 0, va = false, nivel = -1, item = null, op;
  const cara = v => {
    const i = Math.min(3, Math.floor(v)), k = v - i, [u, d, af, ad, br, ca, ci, co, m] = C[i].map((a, j) => a + (C[i + 1][j] - a) * k);
    [[324, 243, 1], [498, 238, -1]].forEach(([X, Y, s], n) => { ojos[n].setAttribute('d', `M${X - 46 * s} ${Y + af}Q${X} ${Y + u} ${X + 46 * s} ${Y + ad}Q${X} ${Y + d} ${X - 46 * s} ${Y + af}Z`); brillo[n].setAttribute('d', `M${X - 12} ${Y + (u + d) / 4 + (af + ad) / 4}h14`); brillo[n].style.opacity = br; cejas[n].setAttribute('d', `M${X - 52 * s} ${ca}L${X + 44 * s} ${ci}`); cejas[n].style.opacity = co; });
    const y = 324 - m * 9, c = 324 + m * 20; boca.setAttribute('d', `M370 ${y}Q392 ${c} 413 ${312 + m * 3}Q434 ${c} 458 ${y}`);
  };
  const elegir = () => {
    const n = Math.round(+r.value), h = HUMOR[n]; r.style.setProperty('--v', r.value / 4); r.setAttribute('aria-valuetext', h.t); $('#humor').classList.toggle('furia', n === 4); if (n === nivel) return; nivel = n; const rb = $('#recetar'); clearTimeout(rb.reloj); delete rb.dataset.antes; rb.classList.remove('listo');
    const b = h.b.find(([q]) => !porNombre(q).agotado) || h.b[0]; item = porNombre(b[0]); op = b[1];
    $('#grado').textContent = h.t; $('#toca').textContent = `${item.n}${op ? ' de ' + op.split(',')[0].toLowerCase() : ''}. ${h.por}`; $('#recetar').textContent = `Sumar por ${plata(item.p)}`; $('#recetar').disabled = !!item.agotado;
    window.HUMORVASO = vasoDe({ n: item.n, op }) || {}; dispatchEvent(new Event('humor'));
  };
  const mover = () => { x += (+r.value - x) * .2; if (quieto || Math.abs(r.value - x) < .01) { x = +r.value; va = false; } cara(x); if (va) requestAnimationFrame(mover); };
  r.addEventListener('input', () => { elegir(); if (!va) { va = true; mover(); } });
  r.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) return; e.preventDefault(); r.value = Math.max(0, Math.min(4, Math.round(+r.value) + d)); r.dispatchEvent(new Event('input')); });
  $('#recetar').onclick = () => { sumar(item, op, $('#recetar')); listo($('#recetar'), 'Sumado a tu pedido'); }; x = +r.value; cara(x); elegir();
}


/* ---------- el afiche grande del local: Manu y el gato entran cuando se ve ---------- */
{
  $('.elgato svg').prepend(sv('path', { class: 'lleno', d: 'M227 49L303 143Q400 112 500 125L625 49L642 192L655 281L678 415L727 593L700 672H190L165 571L183 415L156 281L210 170Z' }));
  const o = quieto || !('IntersectionObserver' in window) ? null : new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ya'); o.unobserve(e.target); } }), { threshold: .45 });
  $$('.retrato,.dichos').forEach(r => o ? o.observe(r) : r.classList.add('ya'));
}
/* ---------- el local: franja de cuadros que ondula ---------- */
{
  const caja = $('#adentro'), franja = $('.franja'), tela = franja.querySelector('path'); let C, u, mx = -9, my = -9, px = -9, py = -9, ve = false; const n = v => v.toFixed(1);
  const medir = () => { const W = caja.clientWidth; C = W <= 760 ? 8 : 20; u = W / C; franja.style.height = 2 * u + 'px'; franja.setAttribute('viewBox', `0 0 ${W} ${2 * u}`); };
  const punto = (i, j, t) => { let x = i + Math.sin(j * 1.4 + i * .7 + t / 1900) * .1, y = j + Math.sin(i * .9 - j * .6 + t / 1500) * .13; const dx = x - px, dy = y - py, q = Math.hypot(dx, dy) || 1, f = Math.exp(-q * q / 2.5) * .3; x += dx / q * f; y += dy / q * f; return [x * u, j ? y * u : -2]; };
  const pintar = t => { let d = ''; for (let j = 0; j < 2; j++) for (let i = -1; i <= C; i++) if (!((i + j) & 1)) [punto(i, j, t), punto(i + 1, j, t), punto(i + 1, j + 1, t), punto(i, j + 1, t)].forEach((p, k) => d += `${k ? 'L' : 'M'}${n(p[0])} ${n(p[1])}${k > 2 ? 'Z' : ''}`); tela.setAttribute('d', d); };
  const cuadro = t => { if (!ve) return; px += (mx - px) * .08; py += (my - py) * .08; pintar(t); requestAnimationFrame(cuadro); };
  medir(); pintar(0); addEventListener('resize', () => { medir(); pintar(performance.now()); });
  if (!quieto) {
    new IntersectionObserver(([e]) => { const antes = ve; ve = e.isIntersecting; if (ve && !antes) requestAnimationFrame(cuadro); }).observe(franja);
    caja.addEventListener('pointermove', e => { const r = franja.getBoundingClientRect(); mx = (e.clientX - r.left) / u; my = (e.clientY - r.top) / u; if (px === -9) { px = mx; py = my; } }, { passive: true });
  }
}

/* menú */
const nav = $$('header nav a'), esp = new IntersectionObserver(es => es.forEach(e => { const a = nav.find(l => l.hash === '#' + e.target.id); if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }), { rootMargin: '-45% 0px -54% 0px' }); nav.forEach(a => esp.observe($(a.hash)));
/* ---------- menú del celular ---------- */
{
  const d = $('#menu'), fuera = () => d.close();
  $('.abremenu').onclick = () => d.showModal(); $('.cierramenu').onclick = fuera; d.querySelectorAll('a').forEach(a => a.onclick = fuera);
}

/* ---------- el pie: seis letras con resorte y un solo café que las recorre a todas ---------- */
{
  // la columna de la carta abre directo esa categoría
  CARTA.forEach(c => { const l = el('li'), a = el('a', '', c.nombre); a.href = '#carta'; a.onclick = () => mostrar(c.id); l.append(a); $('#pierubros').append(l); });
  const caja = $('.pienombre'), pie = $('footer'), s = caja.querySelector('.palabra svg'), pega = caja.querySelector('.put'), ALTO = 460, MITAD = .5, defs = sv('defs'), gotas = sv('g'); s.append(defs); let X = 0;
  // cada valor animado es un resorte: posición, velocidad, rigidez y freno
  const resorte = (fuerza, freno) => ({ p: 0, v: 0, meta: 0, paso(dt) { this.v += ((this.meta - this.p) * fuerza - this.v * freno) * dt; this.p += this.v * dt; } });
  const ls = [...s.querySelectorAll('.letra')].map((l, i) => {
    const c = 'HATERS'[i], o = DIBUJOS[c === 'R' ? 'R2' : c], k = ALTO / o.h, x0 = X, d = o.d; X += o.w * k - 4;
    const cp = sv('clipPath', { id: 'copa' + i }), canto = sv('g'), cara = sv('g'), dentro = sv('g', { 'clip-path': `url(#copa${i})` });
    cp.append(sv('path', { d, 'clip-rule': 'evenodd' })); defs.append(cp);
    canto.append(sv('path', { d, class: 'canto', 'fill-rule': 'evenodd' }));
    const atras = sv('path', { class: 'atras' }), cafe = sv('path', { class: 'cafe' }), espuma = sv('path', { class: 'espuma' });
    dentro.append(atras, cafe, espuma, sv('path', { d, class: 'borde' })); cara.append(...l.childNodes, dentro); l.append(canto, cara);
    return { o, k, x0, cx: x0 + o.w * k / 2, canto, cara, atras, cafe, espuma, y: resorte(170, 13), x: resorte(150, 13), giro: resorte(165, 13), estira: resorte(230, 14) };
  });
  s.append(gotas);
  // el café: columnas de agua unidas entre sí, así un golpe en la H llega hasta la S
  const N = 44, ANCHO = X + 80, dx = ANCHO / (N - 1), h = new Float64Array(N), hv = new Float64Array(N), columna = x => (x + 40) / dx;
  const golpe = (x, fuerza, radio = 3) => { const c = columna(x); for (let i = Math.max(0, Math.ceil(c - radio)); i <= Math.min(N - 1, c + radio); i++) hv[i] += fuerza * (1 + Math.cos((i - c) / radio * Math.PI)) / 2; };
  const agua = dt => { for (let i = 0; i < N; i++) { const a = h[i ? i - 1 : 0], b = h[i < N - 1 ? i + 1 : i]; hv[i] += ((a + b - 2 * h[i]) * 780 - h[i] * 62 - hv[i] * 2.3) * dt; } for (let i = 0; i < N; i++) h[i] += hv[i] * dt; };
  const altura = x => { const c = Math.max(0, Math.min(N - 1.001, columna(x))), i = c | 0; return h[i] + (h[i + 1] - h[i]) * (c - i); };

  let nivel = 0, meta = MITAD, t = 0, mx = 0, cerca = 0, vel = 0, ultimo = null, fiesta = false, tocado = 0, proximo = 1e9; const pl = resorte(200, 12), gs = [];
  const salpica = (x, y, n) => { for (let i = 0; i < n; i++) { const r = 5 + Math.random() * 8, e = sv('ellipse', { rx: r, ry: r * .72, class: 'gota' + i % 3 }), a = Math.PI * (.2 + Math.random() * .6), f = 260 + Math.random() * 320; gotas.append(e); gs.push({ e, x: x + (Math.random() - .5) * 50, y, vx: Math.cos(a) * f, vy: -Math.sin(a) * f - 110, vida: 1, dura: .65 + Math.random() * .4 }); } };
  const luego = (f, ms) => setTimeout(f, ms);
  const festejo = () => { // se llenó: saltan todas en fila y el café vuelve a la mitad
    if (fiesta) return; fiesta = true; meta = 1.1;
    ls.forEach((l, i) => luego(() => { l.y.v -= 760; l.giro.v += (i % 2 ? 1 : -1) * 140; l.estira.v += 2.6; golpe(l.cx, -620, 4); salpica(l.cx, 110, 6); }, i * 65)); luego(() => pl.v -= 420, 380);
    luego(() => { meta = MITAD; fiesta = false; golpe(X / 2, 420, 8); }, 1350);
  };
  const salto = i => {
    const l = ls[i]; l.y.v -= 660; l.giro.v += (i % 2 ? 1 : -1) * 115 + (Math.random() - .5) * 60; l.estira.v += 2.3; golpe(l.cx, -760, 4); salpica(l.cx, 130, 9); if (i > 3) pl.v -= 260;
    ls.forEach((m, j) => { const d = Math.abs(j - i); if (d) luego(() => { m.y.v -= 350 / (d + .5); m.giro.v += Math.sign(j - i) * 58 / d; }, d * 48); });
    if (!fiesta) { tocado = t; meta = Math.min(1.1, meta + .13); if (meta >= .99) luego(festejo, 160); }
  };
  const paso = dt => {
    t += dt; if (!fiesta && meta > MITAD && t - tocado > 4) meta = Math.max(MITAD, meta - .16 * dt);
    if (!cerca && !fiesta && t > proximo) { proximo = t + 4.8; const i = Math.random() * 5 | 0; ls[i].y.v -= 190; ls[i + 1].y.v -= 130; golpe(ls[i].cx, -380, 4); pl.v -= 90; }
    nivel += (meta - nivel) * (1 - Math.exp(-3.6 * dt)); agua(dt); vel *= Math.exp(-3 * dt);
    ls.forEach((l, i) => {
      const f = t * 1.7 - i * .6, u = (l.cx - mx) / (X / 6 * 1.15), g = Math.exp(-u * u * .7) * cerca;
      l.y.meta = Math.sin(f) * 4.2 - g * 36; l.x.meta = u * g * 12; l.giro.meta = Math.cos(f) * .6 + (vel * .04 - u * 5.2) * g;
      l.y.paso(dt); l.x.paso(dt); l.giro.paso(dt); l.estira.paso(dt);
    });
    pl.meta = ls[5].y.p * .85; pl.paso(dt);
    for (let i = gs.length; i--;) { const g = gs[i]; g.vida -= dt / g.dura; if (g.vida <= 0) { g.e.remove(); gs.splice(i, 1); continue; } g.vy += 1250 * dt; g.x += g.vx * dt; g.y += g.vy * dt; }
  };
  const pintarPie = () => {
    const base = ALTO * (1 - nivel) + 2;
    ls.forEach(l => {
      const { o, k } = l, n = 14, by = o.h * .9, cx = o.w / 2, q = v => (v / k).toFixed(2);
      const curva = f => { let r = ''; for (let j = 0; j <= n; j++) { const x = -20 + (o.w + 40) * j / n; r += `${j ? 'L' : 'M'}${x.toFixed(1)} ${(f(l.x0 + x * k) / k).toFixed(1)}`; } return r; };
      const a = curva(x => base + altura(x) + Math.sin(t * 2.1 + x * .0062) * 7 + Math.cos(t * 1.3 - x * .004) * 4), fin = `V${o.h + 200}H-20Z`;
      l.cafe.setAttribute('d', a + fin); l.espuma.setAttribute('d', a); l.atras.setAttribute('d', curva(x => base - 11 + altura(x) * .65 + Math.cos(t * 1.75 - x * .007) * 8) + fin);
      l.cara.setAttribute('transform', `translate(${cx + +q(l.x.p)} ${by + +q(l.y.p)}) rotate(${l.giro.p.toFixed(2)}) scale(${(1 - l.estira.p * .12).toFixed(4)} ${(1 + l.estira.p * .14).toFixed(4)}) translate(${-cx} ${-by})`);
      l.canto.setAttribute('transform', `translate(${cx + +q(l.x.p * .25)} ${by + +q(9 + Math.max(0, -l.y.p) * .16)}) rotate(${(l.giro.p * .3).toFixed(2)}) translate(${-cx} ${-by})`); // el volumen queda abajo cuando la letra se levanta
    });
    const r = s.clientWidth / X || 1; pega.style.translate = `${(ls[5].x.p * .7 * r).toFixed(1)}px ${(pl.p * r).toFixed(1)}px`;
    gs.forEach(g => { g.e.setAttribute('transform', `translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) rotate(${(Math.atan2(g.vy, g.vx) * 57.3).toFixed(0)}) scale(${(g.vida ** .6).toFixed(3)})`); });
  };
  if (quieto) { nivel = MITAD; pintarPie(); }
  else {
    pintarPie(); let ve = false, id = 0, antes = 0, resto = 0, entro = false; const PASO = 1 / 120;
    const cuadro = ms => { // paso fijo: se mueve igual en una pantalla de 60 que en una de 120
      id = 0; if (!ve) return; resto += antes ? Math.min(.1, (ms - antes) / 1000) : PASO; antes = ms;
      while (resto >= PASO) { resto -= PASO; paso(PASO); } pintarPie(); id = requestAnimationFrame(cuadro);
    };
    new IntersectionObserver(([e]) => {
      ve = e.isIntersecting; if (!ve) return; if (!id) { antes = 0; id = requestAnimationFrame(cuadro); }
      if (!entro) { entro = true; caja.classList.add('llego'); proximo = t + 5; ls.forEach((l, i) => luego(() => { l.y.v -= 330; l.estira.v += 1.2; golpe(l.cx, -300, 4); }, 220 + i * 60)); }
    }, { threshold: .15 }).observe(caja);
    const ubicar = e => {
      const r = s.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * X, y = (e.clientY - r.top) / r.height;
      if (ultimo != null) { const d = x - ultimo; vel = Math.max(-190, Math.min(190, d)); if (Math.abs(d) > 3 && y > -.15 && y < 1.15) golpe(x, -Math.min(540, Math.abs(d) * 8), 3); } ultimo = mx = x; return r;
    };
    const suelta = () => { cerca = 0; ultimo = null; proximo = t + 3; };
    pie.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') cerca = Math.max(0, Math.min(1, 1 - (ubicar(e).top - e.clientY) / 240)); else if (cerca) ubicar(e); }, { passive: true });
    pie.addEventListener('pointerleave', suelta);
    caja.addEventListener('pointerdown', e => { if (e.button) return; ubicar(e); cerca = 1; let i = 0; ls.forEach((l, j) => { if (Math.abs(l.cx - mx) < Math.abs(ls[i].cx - mx)) i = j; }); salto(i); }, { passive: true });
    ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, e => { if (e.pointerType !== 'mouse' && cerca) suelta(); }));
  }
}

/* ---------- Manu habla: la boca sigue las vocales y el subtítulo va palabra por palabra ---------- */
if (!quieto) {
  const manu = $('.manu'), linea = manu.querySelector('.tra'), sub = $('#subtitulo'), t = DIBUJOS.manu.d.match(/M[^M]+/g), espera = ms => new Promise(r => setTimeout(r, ms));
  const sonrisa = sv('path', { d: t.splice(12, 1)[0], class: 'tra' }), boca = sv('path', { class: 'boca' }); linea.setAttribute('d', t.join('')); boca.style.display = 'none'; linea.after(sonrisa, boca);
  const FORMA = { a: [1, 1], e: [.62, 1.06], i: [.3, 1.12], o: [.9, .62], u: [.55, .5], '-': [.06, .95] }; // cuánto abre, cuánto estira
  const poner = k => { const [ab, an] = FORMA[k], w = 38 * an, h = 46 * ab; boca.setAttribute('d', `M${-w} 0C${-w * .5} ${-h * .22} ${w * .5} ${-h * .22} ${w} 0C${w * .72} ${h} ${-w * .72} ${h} ${-w} 0Z`); };
  const seVe = () => !document.hidden && scrollY < innerHeight * .6 && manu.offsetWidth > 0;
  const hablar = async () => {
    if (hablando || !seVe()) return; hablando = true; const final = sub.textContent; sonrisa.style.display = 'none'; boca.style.display = '';
    for (const p of ('gente ' + frase).split(' ')) {
      sub.textContent = p; sub.animate({ scale: ['.86', '1'] }, { duration: 160, easing: 'cubic-bezier(.23,1,.32,1)' });
      for (const v of p.normalize('NFD').replace(/[^a-z]/g, '').replace(/y$/, 'i').match(/[aeiou]/g) || []) { poner(v); await espera(150); poner('-'); await espera(60); }
      await espera(p === 'gente' ? 260 : 90);
    }
    boca.style.display = 'none'; sonrisa.style.display = ''; hablando = false; sub.textContent = final; horario();
  };
  setTimeout(hablar, 2200); setInterval(hablar, 8000); manu.addEventListener('pointerenter', hablar);
}

/* ---------- cómo aparecen las cosas al bajar ---------- */
if (!quieto && 'IntersectionObserver' in window) {
  // los que entran juntos salen escalonados; al terminar se limpia todo para no pisar los hover
  const mostrarlo = (e, d) => { e.style.setProperty('--d', d + 'ms'); e.classList.add('ya'); setTimeout(() => { e.removeAttribute('data-ap'); e.classList.remove('ya'); e.style.removeProperty('--d'); }, d + 1700); };
  const mira = new IntersectionObserver(es => es.filter(x => x.isIntersecting).forEach((x, i) => { mira.unobserve(x.target); const g = x.target.grupo || [[x.target, i * 70]], fotos = [x.target, ...g.map(([e]) => e)].flatMap(e => e.tagName === 'IMG' ? [e] : [...e.querySelectorAll('img')]), salir = () => g.forEach(([e, d]) => mostrarlo(e, d)); fotos.some(f => !f.complete) ? Promise.race([Promise.all(fotos.map(f => { f.loading = 'eager'; return cargada(f); })), new Promise(ok => setTimeout(ok, 4000))]).then(salir) : salir(); }), { rootMargin: '0px 0px -9% 0px' });
  const cada = (sel, tipo) => $$(sel).forEach(e => { e.dataset.ap = tipo; mira.observe(e); });
  // piezas que salen juntas cuando asoma su contenedor: [selector, tipo, demora]
  const juntas = (caja, lista) => { const c = $(caja); c.grupo = lista.flatMap(([sel, tipo, d, paso = 0]) => $$(sel).map((e, i) => { e.dataset.ap = tipo; return [e, d + i * paso]; })); mira.observe(c); };

  // título del medidor, palabra por palabra
  const t = $('#humor h2'), ps = t.textContent.split(' '); t.textContent = '';
  ps.forEach((p, i) => { const a = el('span', 'pal'), b = el('span', '', p); b.style.setProperty('--i', i); a.append(b); t.append(a, i < ps.length - 1 ? ' ' : ''); });
  cada('#humor h2', 'palabras'); cada('#humor .cara,.medidor,.receta', 'sube');
  juntas('#panel .fotos', [['#panel .plato', 'plato', 0, 90], ['#panel .plato .im', 'comida', 160, 90]]); cada('#panel .fila,.faltan', 'sube'); juntas('.rubros', [['.rubros button', 'sube', 0, 50]]); if (!chico()) cada('#pedido', 'sube');
  cada('#tarjeta .dicho>*,.carton,.quienes,.mapa', 'sube'); cada('#tienda h2', 'sube'); juntas('.estante', [['.cosa', 'sube', 0, 90]]);
  cada('.afiches li', 'pega');
  juntas('#local figure', [['#local figure img', 'destapa', 0], ['.manu2', 'asoma', 450]]); cada('.calle,.info .estado,dl div,.links .boton', 'sube');
  cada('.piemarca,.piecol,.pieabajo', 'sube'); juntas('.pienombre', [['footer .put', 'pega', 900]]);
}
$$('#menu li').forEach((l, i) => l.style.setProperty('--i', i));
}
