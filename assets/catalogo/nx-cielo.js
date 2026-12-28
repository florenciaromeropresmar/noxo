
/* ===== NOXO · Cielo vivo del catálogo (28/12/2026) =====
   Foto: assets/catalogo/noxo_catalogo_cielo.webp (commit 272999e). Rayos y nieve: capas fotográficas en modo trama.
   El CSS avanzado arma el lugar (quita la curva, sube la sección y pone la foto). Este bloque solo anima. */
(function () {
  if (window.NXCIELO) return; window.NXCIELO = 1;
  var B = 'https://cdn.jsdelivr.net/gh/florenciaromeropresmar/noxo@272999e/assets/catalogo/';
/* NOXO · Cielo vivo del catálogo (v2)
   El clima pasa por etapas, una por vez, como el fondo del tiempo del iPhone:
   sol → se nubla y llueve → tormenta con algún rayo → escampa y sale el haz de sol → nieve sobre los picos → sol.
   Uso: nxCielo(elemento). El elemento lleva la foto de fondo y position:absolute o relative. */
  function nxCielo(box, base) {
  base = base || '';
  if (!box || box.dataset.cielo) return;
  box.dataset.cielo = '1';
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Geometría de la foto (proporciones de noxo_catalogo_cielo, 2576 × 1209)
  const G = {
    sol: [0.37, 0.20],            // hueco entre nubes por donde entra la luz
    hacia: [0.50, 0.53],          // donde pega el haz, en el horizonte
    horizonte: 0.535,
    picos: [                      // zonas de nieve: centro x, y del pico, ancho, alto (proporción)
      { x: 0.10, y: 0.47, w: 0.26, h: 0.15 },
      { x: 0.90, y: 0.45, w: 0.24, h: 0.13 }
    ]
  };
  // En celular la foto se recorta por los costados (alto completo, centrada en la moto): se reubican las coordenadas
  (function () {
    const PW = 2576, PH = 1209, r = box.getBoundingClientRect(); if (!r.width || !r.height) return;
    let sc = r.width / PW, ox = 0;
    if (r.width / r.height < PW / PH) { sc = r.height / PH; ox = (r.width - PW * sc) * 0.60; }
    const mx = x => (x * PW * sc + ox) / r.width, k = PW * sc / r.width, cl = v => Math.min(.94, Math.max(.06, v));
    G.mx = x => cl(mx(x)); G.k = k;
    G.sol = [mx(G.sol[0]), G.sol[1]]; G.hacia = [mx(G.hacia[0]), G.hacia[1]];
    G.picos = G.picos.map(p => ({ x: cl(mx(p.x)), y: p.y, w: Math.min(.5, p.w * k), h: p.h }));
  })();
  if (!G.mx) { G.mx = x => x; G.k = 1; }
  const ang = Math.atan2(G.hacia[0] - G.sol[0], (G.hacia[1] - G.sol[1]) * 0.469) * 180 / Math.PI; // 0.469 = alto/ancho
  const css = `
  #nxcat .nxcv{position:absolute;inset:0;pointer-events:none}
  #nxcat .nxcv-nubes{background:inherit;
    -webkit-mask:linear-gradient(#000 0,#000 30%,transparent 50%);mask:linear-gradient(#000 0,#000 30%,transparent 50%);
    animation:nxcvDeriva 70s ease-in-out infinite alternate;transform-origin:50% 30%}
  @keyframes nxcvDeriva{from{transform:translateX(-.6%) scale(1.03)}to{transform:translateX(.6%) scale(1.045)}}
  #nxcat .nxcv-tono{background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(18,28,44,.55) 38%,rgba(12,18,28,.5) 70%,rgba(0,0,0,0) 100%);
    mix-blend-mode:multiply;opacity:0;transition:opacity 5s ease}
  #nxcat .nxcv-calido{background:radial-gradient(48% 55% at ${G.sol[0]*100}% ${G.sol[1]*100+12}%,rgba(255,236,196,.55),rgba(255,236,196,0) 70%);
    mix-blend-mode:soft-light;opacity:0;transition:opacity 6s ease}
  #nxcat .nxcv-haz{mix-blend-mode:screen;filter:blur(5px);opacity:0;transition:opacity 6s ease;
    background:
      conic-gradient(from ${180-ang-9}deg at ${G.sol[0]*100}% ${G.sol[1]*100}%,
        transparent 0deg,rgba(255,247,226,.5) 2deg,transparent 3.6deg,rgba(255,247,226,.32) 5.4deg,transparent 7deg,
        rgba(255,247,226,.62) 8.6deg,transparent 10.6deg,rgba(255,247,226,.28) 12.6deg,transparent 14deg,
        rgba(255,247,226,.44) 15.8deg,transparent 18deg,transparent 360deg);
    -webkit-mask:radial-gradient(60% 70% at ${G.sol[0]*100}% ${G.sol[1]*100}%,#000 0,rgba(0,0,0,.7) 35%,transparent 72%);
    mask:radial-gradient(60% 70% at ${G.sol[0]*100}% ${G.sol[1]*100}%,#000 0,rgba(0,0,0,.7) 35%,transparent 72%);
    transform-origin:${G.sol[0]*100}% ${G.sol[1]*100}%;animation:nxcvRespira 9s ease-in-out infinite alternate}
  @keyframes nxcvRespira{from{transform:rotate(-1.2deg);filter:blur(5px) brightness(.9)}to{transform:rotate(1.2deg);filter:blur(6px) brightness(1.15)}}
  #nxcat .nxcv-flash{opacity:0;mix-blend-mode:screen}
  #nxcat .nxcv-velo{opacity:0;transition:opacity 7s ease;mix-blend-mode:screen;background:${G.picos.map(p=>`radial-gradient(${p.w*55}% ${p.h*85}% at ${p.x*100}% ${p.y*100}%,rgba(236,242,250,.34),rgba(236,242,250,0) 70%)`).join(',')}}
  #nxcat [data-clima=nieve] .nxcv-velo{opacity:1}
  #nxcat .nxcv-agua{-webkit-mask:linear-gradient(transparent 0,transparent 12%,#000 30%,#000 100%);mask:linear-gradient(transparent 0,transparent 12%,#000 30%,#000 100%)}
  #nxcat .nxcv-rayo{position:absolute;pointer-events:none;mix-blend-mode:screen;opacity:0;filter:saturate(.85)}
  #nxcat .nxcv-nieve{opacity:0;transition:opacity 5s ease;mix-blend-mode:screen;background:url(${base}nieve_cortina.webp) 0 0/42vw auto repeat;
    animation:nxcvNieva 22s linear infinite}
  #nxcat .nxcv-nieve.lejos{background-size:26vw auto;animation-duration:30s;filter:blur(.6px)}
  @keyframes nxcvNieva{from{background-position:0 0}to{background-position:-6vw 100vw}}
  #nxcat [data-clima=nieve] .nxcv-nieve{opacity:.9}
  #nxcat [data-clima=nieve] .nxcv-nieve.lejos{opacity:.75}
  #nxcat [data-clima=lluvia] .nxcv-tono{opacity:.75}
  #nxcat [data-clima=tormenta] .nxcv-tono{opacity:1}
  #nxcat [data-clima=escampa] .nxcv-haz,#nxcat [data-clima=sol] .nxcv-haz{opacity:.62}
  #nxcat [data-clima=escampa] .nxcv-haz{opacity:.95}
  #nxcat [data-clima=escampa] .nxcv-calido{opacity:1}
  #nxcat [data-clima=sol] .nxcv-calido{opacity:.55}
  #nxcat [data-clima=nieve] .nxcv-haz{opacity:.3}
  #nxcat [data-clima=nieve] .nxcv-tono{opacity:.25}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const capa = (cls, tag = 'div') => { const d = document.createElement(tag); d.className = 'nxcv ' + cls; return d; };
  const nubes = capa('nxcv-nubes'), tono = capa('nxcv-tono'), calido = capa('nxcv-calido'),
        haz = capa('nxcv-haz'), flash = capa('nxcv-flash'), velo = capa('nxcv-velo'), cv = capa('nxcv-agua', 'canvas');
  box.prepend(cv); box.prepend(velo); box.prepend(flash); box.prepend(haz); box.prepend(calido); box.prepend(tono); box.prepend(nubes);
  const mascara = G.picos.map(p => `radial-gradient(${p.w*52}% ${p.h*95}% at ${p.x*100}% ${(p.y - p.h*.15)*100}%,#000 0,rgba(0,0,0,.6) 45%,transparent 75%)`).join(',');
  for (const k of ['lejos', 'cerca']) {
    const n = capa('nxcv-nieve ' + k); n.style.webkitMaskImage = n.style.maskImage = mascara; box.insertBefore(n, cv);
  }
  const sprite = document.createElement('img'); sprite.className = 'nxcv-rayo'; sprite.alt = ''; box.insertBefore(sprite, cv);
  const RAYOS = [ { f: 'rayo_a.webp', r: 380/670, h: .30 }, { f: 'rayo_d.webp', r: 340/560, h: .27 },
                  { f: 'rayo_c.webp', r: 280/220, h: .11 }, { f: 'rayo_b.webp', r: 470/260, h: .14, nube: 1 } ];
  RAYOS.forEach(r => { const i = new Image(); i.src = base + r.f; });
  box.dataset.clima = 'sol';
  if (quieto) return;

  const ctx = cv.getContext('2d');
  const azar = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, dpr = 1, gotas = [], copos = [], salpicas = [], rayo = null;
  // intensidades que siguen a su objetivo con suavidad
  const I = { lluvia: 0, nieve: 0 }, OBJ = { lluvia: 0, nieve: 0 };

  function armar() {
    const r = box.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(260, W / 6));
    gotas = Array.from({ length: n }, () => gota(true));
    copos = [];
  }
  function gota(inicio) {
    const z = azar(.3, 1);
    return { x: azar(-.1, 1.1) * W, y: inicio ? azar(0, H) : azar(-.25, 0) * H, z,
      l: 9 + 26 * z, v: 600 + 900 * z, a: .06 + .2 * z, w: .45 + .8 * z,
      fin: azar(G.horizonte + .02, 1) * H };          // las más cercanas llegan más abajo y salpican en la ruta
  }
  function copo(inicio) {
    const p = G.picos[Math.random() < .5 ? 0 : 1], z = azar(.3, 1);
    const x = (p.x + azar(-.5, .5) * p.w) * W, y0 = (p.y - p.h * .9) * H;
    return { p, x, y: inicio ? azar(y0, (p.y + p.h) * H) : y0 - azar(0, 20), z, r: .25 + .55 * z,
      v: 7 + 16 * z, a: .18 + .38 * z, f: azar(0, 6.28), s: azar(.4, 1) };
  }
  // dentro del óvalo de cada zona de picos la nieve es visible; afuera se desvanece
  function presencia(c) {
    const p = c.p, dx = (c.x / W - p.x) / (p.w / 2), dy = (c.y / H - p.y) / (p.h);
    return Math.max(0, 1 - (dx * dx + dy * dy));
  }

  function nuevoRayo() {
    // rayo fotográfico lejano sobre la cordillera, a un costado de la moto
    const r = RAYOS[Math.floor(Math.random() * RAYOS.length)];
    const izq = Math.random() < .5, h = r.h * H * Math.max(1, G.k * .6), w = h * r.r;
    const cx = G.mx(izq ? azar(.08, .27) : azar(.7, .92)) * W, top = (r.nube ? azar(.17, .24) : azar(.17, .22)) * H;
    Object.assign(sprite.style, { left: (cx - w / 2) + 'px', top: top + 'px', width: w + 'px', height: h + 'px',
      transform: Math.random() < .5 ? 'scaleX(-1)' : 'none' });
    sprite.src = base + r.f;
    rayo = { t: 0, f: r.nube ? azar(.45, .6) : azar(.55, .75) };
    flash.style.background = `radial-gradient(${w / W * 140}% ${h / H * 90}% at ${cx / W * 100}% ${(top + h * .18) / H * 100}%,rgba(214,224,246,.7),rgba(214,224,246,.14) 50%,rgba(214,224,246,0) 80%)`;
  }

  let t0 = 0, vivo = true;
  function cuadro(t) {
    if (!vivo) return;
    const dt = Math.min(.05, (t - (t0 || t)) / 1000); t0 = t;
    for (const k in I) I[k] += (OBJ[k] - I[k]) * Math.min(1, dt * .45);
    ctx.clearRect(0, 0, W, H);

    // lluvia
    if (I.lluvia > .01) {
      const n = Math.round(gotas.length * I.lluvia), viento = .18 + .1 * I.lluvia;
      ctx.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const g = gotas[i];
        g.y += g.v * dt; g.x += g.v * viento * dt;
        if (g.y > g.fin) {
          if (g.z > .62 && g.fin > H * (G.horizonte + .06)) salpicas.push({ x: g.x, y: g.fin, t: 0, z: g.z });
          Object.assign(g, gota(false));
        }
        ctx.strokeStyle = `rgba(226,234,245,${g.a * Math.min(1, I.lluvia * 1.4)})`; ctx.lineWidth = g.w;
        ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x - g.l * viento, g.y - g.l); ctx.stroke();
      }
    }
    // salpicaduras en la ruta mojada
    salpicas = salpicas.filter(s => (s.t += dt) < .35);
    for (const s of salpicas) {
      const k = s.t / .35, r = (2 + 7 * s.z) * k;
      ctx.strokeStyle = `rgba(230,238,248,${(1 - k) * .35 * s.z})`; ctx.lineWidth = .7;
      ctx.beginPath(); ctx.ellipse(s.x, s.y, r, r * .28, 0, Math.PI, 2 * Math.PI); ctx.stroke();
    }
    // rayo: destello, titila y se apaga como en una tormenta real
    if (rayo) {
      rayo.t += dt;
      const tt = rayo.t, luz = tt < .06 ? 1 : tt < .13 ? .12 : tt < .2 ? .9 : tt < .26 ? .3 : Math.max(0, .7 - (tt - .26) / .6);
      flash.style.opacity = (luz * rayo.f).toFixed(3);
      sprite.style.opacity = Math.min(1, luz * 1.05).toFixed(3);
      if (tt > 1.1) { rayo = null; flash.style.opacity = 0; sprite.style.opacity = 0; }
    }
    requestAnimationFrame(cuadro);
  }

  // guion del clima: una cosa por vez
  const GUION = [
    { clima: 'sol', seg: 9, lluvia: 0, nieve: 0 },
    { clima: 'lluvia', seg: 11, lluvia: .55, nieve: 0 },
    { clima: 'tormenta', seg: 9, lluvia: 1, nieve: 0, rayos: [2.2, 6.4] },
    { clima: 'escampa', seg: 11, lluvia: 0, nieve: 0 },
    { clima: 'nieve', seg: 12, lluvia: 0, nieve: 1 },
  ];
  let paso = -1, reloj = null; const timers = [];
  function siguiente() {
    paso = (paso + 1) % GUION.length;
    const e = GUION[paso];
    box.dataset.clima = e.clima; OBJ.lluvia = e.lluvia; OBJ.nieve = e.nieve;
    (e.rayos || []).forEach(s => timers.push(setTimeout(() => { if (vivo && Math.random() < .85) nuevoRayo(); }, s * 1000)));
    reloj = setTimeout(siguiente, e.seg * 1000);
  }

  const vis = new IntersectionObserver(en => {
    const v = en[0].isIntersecting;
    if (v && !vivo) { vivo = true; t0 = 0; requestAnimationFrame(cuadro); siguiente(); }
    if (!v && vivo) { vivo = false; clearTimeout(reloj); timers.forEach(clearTimeout); }
  });
  new ResizeObserver(armar).observe(box);
  vivo = false; armar(); vis.observe(box);
}

  var n = 0, t = setInterval(function () {
    var f = document.querySelector('#nxcat .nxcatf');
    if (f) { clearInterval(t); nxCielo(f, B); }
    else if (++n > 200) clearInterval(t);
  }, 150);
})();
