/* Kuova Letter · gráficos e ilustraciones (SVG dibujado con código, sin librerías).
 *
 * Uso:  KG.pinta(elemento, "sol", {estatico: false})
 *   - interactivo (web y vista previa): controles, tooltip al pasar el dedo o el ratón, tabla «Ver los datos».
 *   - estatico: true → para las imágenes del email (render_png.py): sin controles, texto algo mayor, anotaciones fijas.
 * Colores: variables CSS --kg-* (definidas abajo con valores por defecto; la página puede redefinirlas para el modo oscuro).
 * Paleta de series validada con el validador de dataviz (verde #0B7A5E + dorado #B8862F sobre Cream; en oscuro #2A9E7E + #B8893A).
 * Cada cifra de los gráficos sale de una fuente citada en el fuentes.md del número; lo ilustrativo lo dice el pie.
 */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const FONT = 'Inter, "Helvetica Neue", Arial, sans-serif';

  const CSS = `
  :root{--kg-ink:#0E2A2A;--kg-muted:#55625D;--kg-grid:rgba(14,42,42,.12);--kg-surface:#FAF7EF;--kg-sand:#EDE5D9;
    --kg-a:#0B7A5E;--kg-b:#B8862F;--kg-sage:#8FA89A;--kg-night:rgba(14,42,42,.82);--kg-day:#FBF3DF;--kg-chip:#EDE5D9;--kg-chip-on:#0E2A2A;--kg-chip-on-ink:#FAF7EF}
  .kg{position:relative;margin:0;font-family:${FONT};color:var(--kg-ink);font-variant-numeric:tabular-nums}
  .kg-controls{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
  .kg-controls .kg-grupo{display:flex;flex-wrap:wrap;gap:6px;width:100%}
  .kg-chip{font:600 13px/1 ${FONT};padding:8px 12px;border-radius:999px;border:1px solid transparent;background:var(--kg-chip);color:var(--kg-ink);cursor:pointer}
  .kg-chip[aria-pressed="true"]{background:var(--kg-chip-on);color:var(--kg-chip-on-ink)}
  .kg-chip:focus-visible{outline:2px solid var(--kg-b);outline-offset:2px}
  .kg-resumen{font-size:14px;line-height:1.5;margin:4px 0 10px;color:var(--kg-ink)}
  .kg-plot{position:relative;width:100%}
  .kg-plot svg{display:block;width:100%;height:auto;overflow:visible}
  .kg-tip{position:absolute;pointer-events:none;background:var(--kg-ink);color:var(--kg-surface);font-size:12.5px;line-height:1.45;padding:8px 10px;border-radius:10px;max-width:230px;box-shadow:0 4px 14px rgba(0,0,0,.18);z-index:2}
  .kg-tip b{font-weight:600}
  .kg-leyenda{display:flex;flex-wrap:wrap;gap:14px;font-size:13px;margin:8px 0 0;color:var(--kg-ink)}
  .kg-leyenda span{display:inline-flex;align-items:center;gap:6px}
  .kg-leyenda i{display:inline-block;width:14px;height:4px;border-radius:2px}
  .kg-tabla{margin-top:10px;font-size:13px}
  .kg-tabla summary{cursor:pointer;color:var(--kg-muted);font-weight:600}
  .kg-tabla .kg-scroll{overflow-x:auto}
  .kg-tabla table{border-collapse:collapse;margin-top:8px;min-width:100%}
  .kg-tabla th,.kg-tabla td{text-align:left;padding:5px 10px 5px 0;border-bottom:1px solid var(--kg-grid);white-space:nowrap}
  .kg-tabla th{font-weight:600;color:var(--kg-muted)}
  .kg-detalle{margin-top:10px;padding:12px 14px;border-radius:12px;background:var(--kg-sand);font-size:14px;line-height:1.55}
  .kg-detalle b{display:block;font-size:15px;margin-bottom:2px}
  .kg-detalle small{display:block;margin-top:6px;color:var(--kg-muted)}
  .kg-fila{cursor:pointer}
  .kg-fila:focus-visible{outline:none}
  .kg-fila:focus-visible rect.kg-cap{stroke:var(--kg-b);stroke-width:2}
  .kg-calc{display:grid;gap:12px}
  .kg-calc fieldset{border:0;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}
  .kg-calc legend{font-weight:600;font-size:14px;margin-bottom:6px;padding:0}
  .kg-calc label{display:grid;gap:4px;font-size:13px;color:var(--kg-muted)}
  .kg-calc input{font:500 16px/1.2 ${FONT};padding:8px 10px;border-radius:10px;border:1px solid var(--kg-grid);background:var(--kg-surface);color:var(--kg-ink)}
  .kg-calc .kg-res{font-size:15px;line-height:1.55}
  .kg-calc .kg-res strong{font-family:"Playfair Display",Georgia,serif;font-weight:500;font-size:30px;display:block;line-height:1.1}
  .kg-cifra{margin:0 0 12px;font-size:15px;line-height:1.45;color:var(--kg-ink)}
  .kg-cifra strong{font-family:"Playfair Display",Georgia,serif;font-weight:500;font-size:34px;line-height:1;margin-right:4px}
  .kg-cifra span{display:block;margin-top:4px;color:var(--kg-muted)}
  .kg-etq{font-size:13px;font-weight:600;color:var(--kg-muted);align-self:center}
  .kg-tomas{display:grid;gap:8px}
  .kg-toma{display:grid;grid-template-columns:minmax(0,8em) minmax(0,1fr) auto;gap:8px;align-items:center}
  .kg-toma select,.kg-dormir input{font:500 15px/1.2 ${FONT};padding:8px 10px;border-radius:10px;border:1px solid var(--kg-grid);background:var(--kg-surface);color:var(--kg-ink);min-width:0;width:100%}
  .kg-quitar{font:600 18px/1 ${FONT};width:36px;height:36px;border-radius:999px;border:1px solid var(--kg-grid);background:transparent;color:var(--kg-muted);cursor:pointer}
  .kg-tomas-pie{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
  .kg-calc label.kg-dormir{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--kg-ink)}
  .kg-dormir input{width:auto}
  @media (prefers-reduced-motion:no-preference){.kg-anim{transition:all .35s ease}}
  `;

  /* ---------- utilidades ---------- */
  function css() {
    if (document.getElementById("kg-css")) return;
    const st = document.createElement("style");
    st.id = "kg-css";
    st.textContent = CSS;
    document.head.prepend(st); // al principio: la página puede redefinir las variables después
  }
  function s(tag, a, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in a || {}) {
      if (k === "text") e.textContent = a[k];
      else e.setAttribute(k, a[k]);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  function h(tag, a, parent) {
    const e = document.createElement(tag);
    for (const k in a || {}) {
      if (k === "text") e.textContent = a[k];
      else if (k === "html") e.innerHTML = a[k];
      else if (k === "class") e.className = a[k];
      else e.setAttribute(k, a[k]);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  const num = (n, d = 0) => n.toLocaleString("es-ES", { minimumFractionDigits: d, maximumFractionDigits: d });
  // «2.000» también con cuatro cifras (es-ES no agrupa por debajo de 10.000): para un eje que llega a 10.000, que no mezcle «4000» y «10.000».
  const numMiles = (n, d = 0) => n.toLocaleString("es-ES", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: "always" });
  function hora(min) {
    min = Math.round(((min % 1440) + 1440) % 1440);
    return Math.floor(min / 60) + ":" + String(min % 60).padStart(2, "0");
  }
  function duracion(min) {
    min = Math.round(min);
    const hh = Math.floor(min / 60), mm = min % 60;
    return hh + " h" + (mm ? " " + mm + " min" : "");
  }
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const MES_CORTO = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  /* Tooltip compartido por gráfico */
  function tooltip(plot) {
    const t = h("div", { class: "kg-tip", role: "status" }, plot);
    t.hidden = true;
    return {
      show(x, y, html) {
        t.innerHTML = html;
        t.hidden = false;
        const W = plot.clientWidth, tw = t.offsetWidth, th = t.offsetHeight;
        let left = x + 14, top = y - th - 10;
        if (left + tw > W) left = x - tw - 14;
        if (left < 0) left = Math.max(0, Math.min(W - tw, x - tw / 2));
        if (top < 0) top = y + 16;
        t.style.left = left + "px";
        t.style.top = top + "px";
      },
      hide() { t.hidden = true; },
    };
  }
  /* Dibuja con el ancho real del contenedor y vuelve a dibujar si cambia (móvil ↔ escritorio) */
  function responsive(plot, draw, fijo) {
    if (fijo) { draw(fijo); return; }
    let last = 0;
    const go = () => {
      const w = Math.round(plot.clientWidth);
      if (w && Math.abs(w - last) > 4) { last = w; draw(w); }
    };
    go();
    if (window.ResizeObserver) new ResizeObserver(go).observe(plot);
    else window.addEventListener("resize", go);
  }
  function chips(parent, opciones, actual, onPick, etiqueta) {
    const g = h("div", { class: "kg-grupo", role: "group", "aria-label": etiqueta || "" }, parent);
    const bs = opciones.map(([v, txt]) => {
      const b = h("button", { type: "button", class: "kg-chip", "aria-pressed": String(v === actual), text: txt }, g);
      b.addEventListener("click", () => {
        bs.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        onPick(v);
      });
      return b;
    });
    return g;
  }
  function tabla(parent, cab, filas, resumen) {
    const d = h("details", { class: "kg-tabla" }, parent);
    h("summary", { text: resumen || "Ver los datos" }, d);
    const sc = h("div", { class: "kg-scroll" }, d);
    const t = h("table", {}, sc);
    const tr = h("tr", {}, h("thead", {}, t));
    cab.forEach((c) => h("th", { text: c }, tr));
    const tb = h("tbody", {}, t);
    filas.forEach((f) => { const r = h("tr", {}, tb); f.forEach((c) => h("td", { text: c }, r)); });
    return d;
  }
  function pointer(svg, ev) {
    const r = svg.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  }
  function txt(parent, x, y, t, o) {
    o = o || {};
    return s("text", {
      x, y, text: t,
      "font-family": FONT, "font-size": o.size || 12, "font-weight": o.weight || 400,
      "text-anchor": o.anchor || "start", "dominant-baseline": o.base || "auto",
      style: "fill:" + (o.color || "var(--kg-muted)") + (o.extra || ""),
    }, parent);
  }

  /* =====================================================================
   * 1. Sol · amanecer y atardecer por ciudad y por horario (n.º 2)
   * Cálculo astronómico con las ecuaciones de la NOAA (gml.noaa.gov/grad/solcalc), refracción incluida (90,833°).
   * ===================================================================== */
  const CIUDADES = {
    madrid: { n: "Madrid", lat: 40.4168, lon: -3.7038, base: 60 },
    barcelona: { n: "Barcelona", lat: 41.3874, lon: 2.1686, base: 60 },
    sevilla: { n: "Sevilla", lat: 37.3891, lon: -5.9845, base: 60 },
    coruna: { n: "A Coruña", lat: 43.3623, lon: -8.4115, base: 60 },
    palmas: { n: "Las Palmas", lat: 28.1235, lon: -15.4363, base: 0 },
  };
  const ESCENARIOS = {
    actual: "Como ahora (con cambios)",
    invierno: "Siempre horario de invierno",
    verano: "Siempre horario de verano",
  };
  function ultimoDomingo(y, m) { // m 0-11 → Date UTC del último domingo
    const d = new Date(Date.UTC(y, m + 1, 0));
    d.setUTCDate(d.getUTCDate() - d.getUTCDay());
    return d;
  }
  function solUTC(fecha, lat, lon) {
    const y = fecha.getUTCFullYear();
    const n = Math.round((fecha - Date.UTC(y, 0, 1)) / 864e5) + 1;
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    const g = (2 * Math.PI / (leap ? 366 : 365)) * (n - 1);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    const R = Math.PI / 180, la = lat * R;
    const cosH = Math.cos(90.833 * R) / (Math.cos(la) * Math.cos(dec)) - Math.tan(la) * Math.tan(dec);
    const H = Math.acos(Math.max(-1, Math.min(1, cosH))) / R;
    return { sale: 720 - 4 * (lon + H) - eq, pone: 720 - 4 * (lon - H) - eq };
  }
  function datosSol(ciudad, escenario, y) {
    const c = CIUDADES[ciudad];
    const ini = ultimoDomingo(y, 2), fin = ultimoDomingo(y, 9);
    const out = [];
    for (let t = Date.UTC(y, 0, 1); t < Date.UTC(y + 1, 0, 1); t += 864e5) {
      const f = new Date(t);
      const verano = escenario === "verano" || (escenario === "actual" && f >= ini && f < fin);
      const off = c.base + (verano ? 60 : 0);
      const u = solUTC(f, c.lat, c.lon);
      out.push({ f, sale: u.sale + off, pone: u.pone + off, verano });
    }
    return { dias: out, ini, fin };
  }
  KG_sol.datos = datosSol;

  function KG_sol(el, o) {
    const Y = o.anio || 2026;
    let ciudad = o.ciudad || "madrid", esc = o.escenario || "actual";
    const fig = h("div", { class: "kg" }, el);
    let resumen;
    if (!o.estatico) {
      const ctr = h("div", { class: "kg-controls" }, fig);
      chips(ctr, Object.entries(CIUDADES).map(([k, v]) => [k, v.n]), ciudad, (v) => { ciudad = v; redraw(); }, "Ciudad");
      chips(ctr, Object.entries(ESCENARIOS), esc, (v) => { esc = v; redraw(); }, "Horario");
      resumen = h("p", { class: "kg-resumen", "aria-live": "polite" }, fig);
    }
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    const leg = h("div", { class: "kg-leyenda" }, fig);
    leg.innerHTML = '<span><i style="background:var(--kg-b)"></i>Amanecer</span><span><i style="background:var(--kg-a)"></i>Atardecer</span><span><i style="background:var(--kg-night);height:10px;width:14px"></i>Noche</span>';
    let tablaEl = null, ancho = 0;

    function redraw() { draw(ancho); }
    function draw(W) {
      ancho = W;
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const { dias, ini, fin } = datosSol(ciudad, esc, Y);
      const big = !!o.estatico;
      const fs = big ? 13 : W < 420 ? 11 : 12;
      const H = Math.round(Math.max(260, Math.min(380, W * 0.62)));
      const m = { t: 14, r: 12, b: 26, l: 40 };
      const iw = W - m.l - m.r, ih = H - m.t - m.b;
      const y0 = 5 * 60, y1 = 23 * 60; // 5:00 arriba → 23:00 abajo
      const X = (i) => m.l + (i / (dias.length - 1)) * iw;
      const Yp = (min) => m.t + ((min - y0) / (y1 - y0)) * ih;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img",
        "aria-label": `Amanecer y atardecer en ${CIUDADES[ciudad].n}, ${ESCENARIOS[esc].toLowerCase()}` });
      plot.prepend(svg);
      // noche arriba y abajo, día en medio
      s("rect", { x: m.l, y: m.t, width: iw, height: ih, style: "fill:var(--kg-night)" }, svg);
      let d = "";
      dias.forEach((p, i) => { d += (i ? "L" : "M") + X(i).toFixed(1) + " " + Yp(p.sale).toFixed(1); });
      for (let i = dias.length - 1; i >= 0; i--) d += "L" + X(i).toFixed(1) + " " + Yp(dias[i].pone).toFixed(1);
      s("path", { d: d + "Z", style: "fill:var(--kg-day)" }, svg);
      // rejilla de horas
      for (let hh = 6; hh <= 22; hh += 2) {
        const yy = Yp(hh * 60);
        s("line", { x1: m.l, x2: m.l + iw, y1: yy, y2: yy, style: "stroke:var(--kg-grid);stroke-width:1" }, svg);
        txt(svg, m.l - 6, yy, hh + ":00", { size: fs - 1, anchor: "end", base: "middle" });
      }
      // meses
      for (let k = 0; k < 12; k++) {
        const i = Math.round((Date.UTC(Y, k, 15) - Date.UTC(Y, 0, 1)) / 864e5);
        txt(svg, X(i), H - 8, W < 420 ? MES_CORTO[k][0].toUpperCase() : MES_CORTO[k], { size: fs - 1, anchor: "middle" });
      }
      // líneas
      const linea = (key, color) => {
        let p = "";
        dias.forEach((q, i) => { p += (i && dias[i - 1].verano !== q.verano ? "M" : i ? "L" : "M") + X(i).toFixed(1) + " " + Yp(q[key]).toFixed(1); });
        s("path", { d: p, style: `fill:none;stroke:${color};stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round` }, svg);
      };
      linea("sale", "var(--kg-b)");
      linea("pone", "var(--kg-a)");
      // anotaciones
      // En pantallas estrechas (móvil) el gráfico es más bajo: las franjas de noche no caben con todo, así
      // que «Amanecer» y «Atardecer» van dentro de la franja de día y, si no caben las fechas, los cambios
      // de hora dicen solo «+1 h» y «−1 h» (la versión estática del email no cambia)
      const estrecho = !big && W < 600, corto = !big && W < 360;
      const idx = (f) => Math.round((f - Date.UTC(Y, 0, 1)) / 864e5);
      if (esc === "actual") {
        [[ini, "29 mar · +1 h"], [fin, "25 oct · −1 h"]].forEach(([f, t]) => {
          const i = idx(f), x = X(i);
          s("line", { x1: x, x2: x, y1: m.t, y2: m.t + ih, style: "stroke:var(--kg-surface);stroke-width:1;stroke-dasharray:3 3;opacity:.7" }, svg);
          const lab = corto ? t.slice(t.indexOf("·") + 2) : f.getUTCMonth() === 2 ? t.replace("29 mar", ini.getUTCDate() + " mar") : t.replace("25 oct", fin.getUTCDate() + " oct");
          txt(svg, x + (f.getUTCMonth() === 2 ? 5 : -5), m.t + 14, lab, { size: fs - 1, anchor: f.getUTCMonth() === 2 ? "start" : "end", color: "var(--kg-surface)", weight: 600 });
        });
      }
      // etiquetas directas
      const iJun = idx(new Date(Date.UTC(Y, 5, 21)));
      const iDic = idx(new Date(Date.UTC(Y, 11, 1)));
      if (estrecho) {
        txt(svg, X(iJun), Yp(dias[iJun].sale) + 8, "Amanecer", { size: fs, anchor: "middle", color: "var(--kg-ink)", weight: 600, base: "hanging" });
        txt(svg, X(iJun), Yp(dias[iJun].pone) - 8, "Atardecer", { size: fs, anchor: "middle", color: "var(--kg-ink)", weight: 600 });
      } else {
        txt(svg, X(iJun), Yp(dias[iJun].sale) - 8, "Amanecer", { size: fs, anchor: "middle", color: "var(--kg-surface)", weight: 600 });
        txt(svg, X(iJun), Yp(dias[iJun].pone) + 17, "Atardecer", { size: fs, anchor: "middle", color: "var(--kg-surface)", weight: 600 });
      }
      // extremos (para el resumen y la versión estática)
      let tardeSale = dias[0], prontoPone = dias[0];
      dias.forEach((p) => { if (p.sale > tardeSale.sale) tardeSale = p; if (p.pone < prontoPone.pone) prontoPone = p; });
      const fecha = (p) => p.f.getUTCDate() + " de " + MESES[p.f.getUTCMonth()];
      if (resumen) {
        resumen.innerHTML = `En <b>${CIUDADES[ciudad].n}</b>, ${ESCENARIOS[esc].toLowerCase()}: el amanecer más tardío sería a las <b>${hora(tardeSale.sale)}</b> (${fecha(tardeSale)}) y el atardecer más temprano, a las <b>${hora(prontoPone.pone)}</b> (${fecha(prontoPone)}).`;
      }
      if (big) {
        const p = dias[idx(new Date(Date.UTC(Y, 11, 21)))];
        const x = X(idx(p.f));
        s("circle", { cx: x, cy: Yp(p.pone), r: 4.5, style: "fill:var(--kg-a);stroke:var(--kg-day);stroke-width:2" }, svg);
        txt(svg, x - 8, Yp(p.pone) - 9, hora(p.pone), { size: fs, anchor: "end", color: "var(--kg-ink)", weight: 600 }); // encima de la línea: en la franja de día
        s("circle", { cx: x, cy: Yp(p.sale), r: 4.5, style: "fill:var(--kg-b);stroke:var(--kg-day);stroke-width:2" }, svg);
        txt(svg, x - 8, Yp(p.sale) + 4, "21 dic · " + hora(p.sale), { size: fs, anchor: "end", color: "var(--kg-ink)", weight: 600, base: "hanging" });
      }
      // interacción
      if (tip) {
        const hoy = new Date();
        if (hoy.getFullYear() === Y) {
          const i = idx(new Date(Date.UTC(Y, hoy.getMonth(), hoy.getDate())));
          s("line", { x1: X(i), x2: X(i), y1: m.t, y2: m.t + ih, style: "stroke:var(--kg-b);stroke-width:1.5" }, svg);
          txt(svg, X(i), m.t + ih - 6, "Hoy", { size: fs - 1, anchor: "middle", color: "var(--kg-surface)", weight: 600 });
        }
        const cross = s("line", { y1: m.t, y2: m.t + ih, style: "stroke:var(--kg-ink);stroke-width:1;opacity:0" }, svg);
        const dot1 = s("circle", { r: 5, style: "fill:var(--kg-b);stroke:var(--kg-day);stroke-width:2;opacity:0" }, svg);
        const dot2 = s("circle", { r: 5, style: "fill:var(--kg-a);stroke:var(--kg-day);stroke-width:2;opacity:0" }, svg);
        const hit = s("rect", { x: m.l, y: m.t, width: iw, height: ih, style: "fill:transparent;cursor:crosshair" }, svg);
        const move = (ev) => {
          const pt = pointer(svg, ev);
          const i = Math.max(0, Math.min(dias.length - 1, Math.round(((pt.x - m.l) / iw) * (dias.length - 1))));
          const p = dias[i], x = X(i);
          cross.setAttribute("x1", x); cross.setAttribute("x2", x); cross.style.opacity = 0.5;
          dot1.setAttribute("cx", x); dot1.setAttribute("cy", Yp(p.sale)); dot1.style.opacity = 1;
          dot2.setAttribute("cx", x); dot2.setAttribute("cy", Yp(p.pone)); dot2.style.opacity = 1;
          tip.show(x, Yp(p.sale), `<b>${fecha(p)}</b><br>Amanecer ${hora(p.sale)} · Atardecer ${hora(p.pone)}<br>${duracion(p.pone - p.sale)} de luz${p.verano && esc === "actual" ? "<br>Horario de verano" : ""}`);
        };
        const out = () => { tip.hide(); cross.style.opacity = 0; dot1.style.opacity = 0; dot2.style.opacity = 0; };
        hit.addEventListener("pointermove", move);
        hit.addEventListener("pointerdown", move);
        hit.addEventListener("pointerleave", out);
      }
      // tabla
      if (!o.estatico) {
        if (tablaEl) tablaEl.remove();
        const filas = [];
        for (let k = 0; k < 12; k++) {
          const p = dias[idx(new Date(Date.UTC(Y, k, 1)))];
          filas.push(["1 de " + MESES[k], hora(p.sale), hora(p.pone), duracion(p.pone - p.sale)]);
        }
        tablaEl = tabla(fig, ["Día", "Amanecer", "Atardecer", "Luz"], filas, `Ver los datos (${CIUDADES[ciudad].n}, ${ESCENARIOS[esc].toLowerCase()})`);
      }
    }
    responsive(plot, draw, o.estatico ? o.ancho || 600 : 0);
  }

  /* =====================================================================
   * 2. PCR · una infección frente a la inflamación que no notas (n.º 3) — ILUSTRATIVO
   * Formas típicas: la PCR sube en 1-2 días con una infección y baja con una vida media de ~19 h (Pepys 2003);
   * bandas de riesgo de la AHA/CDC (Pearson 2003): <1, 1-3, >3 mg/L; >10 no sirve para valorar el riesgo.
   * ===================================================================== */
  function seriePCR() {
    const dias = [], aguda = [], silenciosa = [];
    for (let t = 0; t <= 60; t += 0.25) {
      dias.push(t);
      // persona con PCR basal baja (0,8) que pasa una infección: empieza el día 10, pico ~día 12, cede el día 13
      let v = 0.8;
      if (t >= 10 && t < 13) v = 0.8 + 90 * (1 / (1 + Math.exp(-(t - 11.2) * 4)));
      if (t >= 13) v = 0.8 + (0.8 + 90 * (1 / (1 + Math.exp(-(13 - 11.2) * 4))) - 0.8) * Math.pow(0.5, ((t - 13) * 24) / 19);
      aguda.push(v);
      // inflamación de bajo grado: ronda 3,5 mg/L con la variación normal de un día a otro
      silenciosa.push(3.5 * Math.exp(0.16 * Math.sin(t * 0.9) + 0.1 * Math.sin(t * 0.37 + 1)));
    }
    return { dias, aguda, silenciosa };
  }
  function KG_pcrCurso(el, o) {
    const fig = h("div", { class: "kg" }, el);
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    const leg = h("div", { class: "kg-leyenda" }, fig);
    leg.innerHTML = '<span><i style="background:var(--kg-b)"></i>Alguien que pasa una infección</span><span><i style="background:var(--kg-a)"></i>Inflamación que no se nota</span>';
    const D = seriePCR();
    function draw(W) {
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const fs = o.estatico ? 13 : W < 420 ? 11 : 12;
      const H = Math.round(Math.max(250, Math.min(360, W * 0.58)));
      const m = { t: 12, r: W < 420 ? 8 : 118, b: 30, l: 44 };
      const iw = W - m.l - m.r, ih = H - m.t - m.b;
      const L0 = Math.log10(0.4), L1 = Math.log10(150);
      const X = (t) => m.l + (t / 60) * iw;
      const Yp = (v) => m.t + ih - ((Math.log10(v) - L0) / (L1 - L0)) * ih;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": "Ilustración: la PCR de una infección sube a más de 50 mg/L y baja en días; la de la inflamación que no se nota se queda entre 3 y 5 mg/L" });
      plot.prepend(svg);
      const bandas = [[0.4, 1, "Bajo", "var(--kg-a)", 0.07], [1, 3, "Medio", "var(--kg-b)", 0.08], [3, 10, "Alto", "var(--kg-b)", 0.16], [10, 150, "Más de 10: infección o lesión (no cuenta para el riesgo)", "var(--kg-sage)", 0.18]];
      bandas.forEach(([a, b, t, c, op]) => {
        s("rect", { x: m.l, y: Yp(b), width: iw, height: Yp(a) - Yp(b), style: `fill:${c};opacity:${op}` }, svg);
        if (W >= 420) {
          if (b === 150) {
            txt(svg, m.l + iw + 8, Yp(30) - 8, "Más de 10:", { size: fs - 1, color: "var(--kg-muted)", weight: 600 });
            txt(svg, m.l + iw + 8, Yp(30) + 7, "infección o lesión;", { size: fs - 1 });
            txt(svg, m.l + iw + 8, Yp(30) + 22, "no cuenta para", { size: fs - 1 });
            txt(svg, m.l + iw + 8, Yp(30) + 37, "el riesgo", { size: fs - 1 });
          } else txt(svg, m.l + iw + 8, (Yp(a) + Yp(b)) / 2, "Riesgo " + t.toLowerCase(), { size: fs - 1, base: "middle", weight: 600 });
        }
      });
      [0.5, 1, 3, 10, 30, 100].forEach((v) => {
        const yy = Yp(v);
        s("line", { x1: m.l, x2: m.l + iw, y1: yy, y2: yy, style: "stroke:var(--kg-grid);stroke-width:1" }, svg);
        txt(svg, m.l - 6, yy, num(v, v < 1 ? 1 : 0), { size: fs - 1, anchor: "end", base: "middle" });
      });
      txt(svg, m.l - 6, m.t + 2, "mg/L", { size: fs - 2, anchor: "end", base: "hanging", weight: 600 });
      [0, 10, 20, 30, 40, 50, 60].forEach((t) => txt(svg, X(t), H - 10, t === 0 ? "Día 0" : String(t), { size: fs - 1, anchor: "middle" }));
      const path = (arr, color) => {
        let p = "";
        arr.forEach((v, i) => { p += (i ? "L" : "M") + X(D.dias[i]).toFixed(1) + " " + Yp(v).toFixed(1); });
        s("path", { d: p, style: `fill:none;stroke:${color};stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round` }, svg);
      };
      path(D.silenciosa, "var(--kg-a)");
      path(D.aguda, "var(--kg-b)");
      // anotaciones
      const ip = D.aguda.indexOf(Math.max(...D.aguda));
      txt(svg, X(D.dias[ip]) + 8, Yp(D.aguda[ip]) + 2, "Una infección", { size: fs, color: "var(--kg-ink)", weight: 600, base: "hanging" });
      txt(svg, X(D.dias[ip]) + 8, Yp(D.aguda[ip]) + fs + 6, "sube y baja en días", { size: fs - 1, base: "hanging" });
      txt(svg, X(40), Yp(4.6) - 6, "Inflamación que no notas: meses", { size: fs, color: "var(--kg-ink)", weight: 600, anchor: "middle" });
      if (tip) {
        const cross = s("line", { y1: m.t, y2: m.t + ih, style: "stroke:var(--kg-ink);stroke-width:1;opacity:0" }, svg);
        const hit = s("rect", { x: m.l, y: m.t, width: iw, height: ih, style: "fill:transparent;cursor:crosshair" }, svg);
        const move = (ev) => {
          const pt = pointer(svg, ev);
          const i = Math.max(0, Math.min(D.dias.length - 1, Math.round(((pt.x - m.l) / iw) * (D.dias.length - 1))));
          const x = X(D.dias[i]);
          cross.setAttribute("x1", x); cross.setAttribute("x2", x); cross.style.opacity = 0.4;
          tip.show(x, Yp(Math.max(D.aguda[i], D.silenciosa[i])), `<b>Día ${num(D.dias[i], 0)}</b><br>Con la infección: ${num(D.aguda[i], D.aguda[i] < 10 ? 1 : 0)} mg/L<br>Inflamación que no se nota: ${num(D.silenciosa[i], 1)} mg/L`);
        };
        hit.addEventListener("pointermove", move);
        hit.addEventListener("pointerdown", move);
        hit.addEventListener("pointerleave", () => { tip.hide(); cross.style.opacity = 0; });
      }
    }
    responsive(plot, draw, o.estatico ? o.ancho || 600 : 0);
    if (!o.estatico) tabla(fig, ["PCR ultrasensible", "Lectura (AHA y CDC, 2003)"], [["Menos de 1 mg/L", "Riesgo cardiovascular relativo bajo"], ["De 1 a 3 mg/L", "Medio"], ["Más de 3 mg/L", "Alto"], ["Más de 10 mg/L", "Suele ser una infección o una lesión: no sirve para valorar el riesgo"]], "Ver las bandas");
  }

  /* =====================================================================
   * 3. Riesgo por marcador (n.º 3): % más de riesgo, grupo más alto frente al más bajo, con intervalo de confianza
   * Ridker 2024 NEJM (mujeres sanas, 30 años; quintiles) y Ridker 2023 Lancet (con estatinas; cuartiles).
   * ===================================================================== */
  const RIESGO = {
    mujeres: {
      chip: "Mujeres sanas, 30 años",
      nota: "Casi 28.000 mujeres sanas de EE. UU. seguidas 30 años. Quinta parte con el valor más alto frente a la más baja. Ridker et al., NEJM 2024.",
      filas: [
        { g: "Infarto, ictus o muerte cardiovascular", s: [["PCR ultrasensible", 1.70, 1.52, 1.90, "b"], ["Colesterol LDL", 1.36, 1.23, 1.52, "a"], ["Lipoproteína(a)", 1.33, 1.21, 1.47, "a"]] },
      ],
    },
    estatinas: {
      chip: "Personas que ya toman estatinas",
      nota: "Más de 31.000 personas con enfermedad cardiovascular o riesgo alto, tratadas con estatinas, de tres ensayos. Cuarta parte más alta frente a la más baja. Ridker et al., Lancet 2023.",
      filas: [
        { g: "Infarto, ictus y otros eventos", s: [["PCR ultrasensible", 1.31, 1.20, 1.43, "b"], ["Colesterol LDL", 1.07, 0.98, 1.17, "a"]] },
        { g: "Muerte cardiovascular", s: [["PCR ultrasensible", 2.68, 2.22, 3.23, "b"], ["Colesterol LDL", 1.27, 1.07, 1.50, "a"]] },
        { g: "Muerte por cualquier causa", s: [["PCR ultrasensible", 2.42, 2.12, 2.77, "b"], ["Colesterol LDL", 1.16, 1.03, 1.32, "a"]] },
      ],
    },
  };
  function KG_riesgo(el, o) {
    let ds = o.datos || "mujeres";
    const fig = h("div", { class: "kg" }, el);
    if (!o.estatico) chips(h("div", { class: "kg-controls" }, fig), Object.entries(RIESGO).map(([k, v]) => [k, v.chip]), ds, (v) => { ds = v; draw(ancho); }, "Estudio");
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    const nota = h("p", { class: "kg-resumen", style: "color:var(--kg-muted);font-size:13px;margin-top:8px" }, fig);
    let ancho = 0, tablaEl = null;
    function draw(W) {
      ancho = W;
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const D = RIESGO[ds];
      nota.textContent = D.nota;
      const fs = o.estatico ? 13 : W < 420 ? 11.5 : 12.5;
      const barH = o.estatico ? 26 : 24, gap = 8, grupoGap = D.filas.length > 1 ? 34 : 6;
      const etiquetaArriba = true;
      const m = { t: 8, r: 52, b: 26, l: 8 };
      let alto = m.t;
      D.filas.forEach((f) => { alto += (D.filas.length > 1 ? 22 : 0) + f.s.length * (barH + gap + (etiquetaArriba ? 18 : 0)) + grupoGap; });
      const H = alto + m.b;
      const iw = W - m.l - m.r;
      const maxP = D.filas.some((f) => f.s.some((x) => x[3] > 2)) ? 230 : 100;
      const X = (hr) => m.l + ((Math.max(hr, 1) - 1) * 100 / maxP) * iw;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": "Porcentaje de riesgo más alto en el grupo con el valor más alto, por marcador" });
      plot.prepend(svg);
      const ticks = maxP > 100 ? [0, 50, 100, 150, 200] : [0, 25, 50, 75, 100];
      ticks.forEach((p) => {
        const x = m.l + (p / maxP) * iw;
        s("line", { x1: x, x2: x, y1: m.t, y2: H - m.b, style: "stroke:var(--kg-grid);stroke-width:1" }, svg);
        txt(svg, x, H - 8, (p ? "+" : "") + p + " %", { size: fs - 1, anchor: p ? "middle" : "start" });
      });
      let y = m.t;
      D.filas.forEach((f) => {
        if (D.filas.length > 1) { txt(svg, m.l, y + 12, f.g, { size: fs, color: "var(--kg-ink)", weight: 700 }); y += 22; }
        f.s.forEach(([nombre, hr, lo, hi, serie]) => {
          txt(svg, m.l, y + 12, nombre, { size: fs, color: "var(--kg-ink)", weight: serie === "b" ? 600 : 400 });
          y += 18;
          const color = serie === "b" ? "var(--kg-b)" : "var(--kg-a)";
          const w = Math.max(4, X(hr) - m.l);
          s("path", { d: `M${m.l} ${y}H${m.l + w - 4}a4 4 0 0 1 4 4V${y + barH - 4}a4 4 0 0 1 -4 4H${m.l}Z`, style: `fill:${color}` }, svg);
          // intervalo de confianza
          const xl = m.l + ((lo - 1) * 100 / maxP) * iw, xh = m.l + ((hi - 1) * 100 / maxP) * iw, ym = y + barH / 2;
          s("line", { x1: Math.max(m.l - 6, xl), x2: xh, y1: ym, y2: ym, style: "stroke:var(--kg-ink);stroke-width:1.5;opacity:.55" }, svg);
          [xl, xh].forEach((xx) => s("line", { x1: xx, x2: xx, y1: ym - 5, y2: ym + 5, style: "stroke:var(--kg-ink);stroke-width:1.5;opacity:.55" }, svg));
          const pct = Math.round((hr - 1) * 100);
          txt(svg, Math.max(xh, m.l + w) + 6, ym, (pct >= 0 ? "+" : "") + pct + " %", { size: fs + 1, color: "var(--kg-ink)", weight: 700, base: "middle" });
          if (tip) {
            const hit = s("rect", { x: m.l, y: y - 18, width: iw + m.r - 8, height: barH + 18, style: "fill:transparent;cursor:pointer" }, svg);
            const show = (ev) => { const pt = pointer(svg, ev); tip.show(pt.x, y, `<b>${nombre}</b><br>${f.g}<br>Riesgo relativo ${num(hr, 2)} (intervalo de confianza del 95 %: ${num(lo, 2)} a ${num(hi, 2)})`); };
            hit.addEventListener("pointermove", show); hit.addEventListener("pointerdown", show); hit.addEventListener("pointerleave", () => tip.hide());
          }
          y += barH + gap;
        });
        y += grupoGap;
      });
      if (!o.estatico) {
        if (tablaEl) tablaEl.remove();
        const filas = [];
        D.filas.forEach((f) => f.s.forEach(([n, hr, lo, hi]) => filas.push([f.g, n, num(hr, 2), num(lo, 2) + " – " + num(hi, 2)])));
        tablaEl = tabla(fig, ["Qué se midió", "Marcador", "Riesgo relativo", "IC 95 %"], filas);
      }
    }
    responsive(plot, draw, o.estatico ? o.ancho || 600 : 0);
  }

  /* =====================================================================
   * 4. Cuánto «recuerda» cada marcador (n.º 4). Escala de tiempo logarítmica, rangos aproximados.
   * ===================================================================== */
  const MEMORIA = [
    { n: "Glucosa", de: 1, a: 3, et: "unas horas", txt: "Sube después de comer y, en una persona sin diabetes, vuelve a su nivel en unas horas. Un análisis en ayunas no ve la cena de anoche.", f: "Fisiología de la glucosa tras las comidas." },
    { n: "Triglicéridos", de: 1, a: 6, et: "de 1 a 6 horas", txt: "Tras una comida normal suben de media unos 26 mg/dL y vuelven en pocas horas. Por eso las sociedades europeas aceptan medir el perfil lipídico sin ayuno. Un banquete los sube más.", f: "Nordestgaard et al., Eur Heart J 2016 (EAS y EFLM)." },
    { n: "PCR (inflamación)", de: 24, a: 24 * 7, et: "días", txt: "Un catarro o una resaca de las fiestas pueden subirla. Su vida media es de unas 19 horas: cuando la causa pasa, baja en días.", f: "Pepys y Hirschfield, J Clin Invest 2003." },
    { n: "Peso en la báscula", de: 24, a: 24 * 5, et: "unos días", txt: "El kilo de más del 26 de diciembre es sobre todo agua y comida en tránsito: cada gramo de glucógeno se guarda con 3 o 4 de agua. Se va en días.", f: "Kreitzman et al., Am J Clin Nutr 1992." },
    { n: "Hemoglobina glicada (HbA1c)", de: 24 * 30, a: 24 * 120, et: "unos 3 meses", txt: "Resume la glucosa de los últimos meses, con más peso las semanas recientes. Una semana de turrón apenas la mueve.", f: "Tahara y Shima, Diabetes Care 1995." },
    { n: "Grasa ganada", de: 24 * 120, a: 24 * 400, et: "se queda", txt: "Lo poco que se gana en fiestas (de media, menos de medio kilo) no se pierde solo: un año después seguía ahí.", f: "Yanovski et al., N Engl J Med 2000." },
  ];
  function KG_memoria(el, o) {
    const fig = h("div", { class: "kg" }, el);
    const plot = h("div", { class: "kg-plot" }, fig);
    const det = o.estatico ? null : h("div", { class: "kg-detalle", "aria-live": "polite" }, fig);
    let sel = 4;
    function detalle() {
      if (!det) return;
      const r = MEMORIA[sel];
      det.innerHTML = `<b>${r.n} · ${r.et}</b>${r.txt}<small>${r.f}</small>`;
    }
    function draw(W) {
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const fs = o.estatico ? 13 : W < 420 ? 11.5 : 12.5;
      const etW = W < 420 ? 0 : o.estatico ? 168 : 178; // en móvil, la etiqueta va encima de la barra
      const rowH = W < 420 ? 44 : 36;
      const m = { t: 6, r: 12, b: 30, l: etW + 6 };
      const H = m.t + MEMORIA.length * rowH + m.b;
      const iw = W - m.l - m.r;
      const L0 = Math.log10(0.5), L1 = Math.log10(24 * 420);
      const X = (hh) => m.l + ((Math.log10(hh) - L0) / (L1 - L0)) * iw;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": "Cuánto tiempo refleja cada marcador: glucosa y triglicéridos, horas; PCR y peso de la báscula, días; HbA1c, unos tres meses; la grasa ganada se queda" });
      plot.prepend(svg);
      [[1, "1 hora"], [24, "1 día"], [24 * 7, "1 semana"], [24 * 30, "1 mes"], [24 * 91, "3 meses"], [24 * 365, "1 año"]].forEach(([hh, t], k) => {
        const x = X(hh);
        s("line", { x1: x, x2: x, y1: m.t, y2: H - m.b, style: "stroke:var(--kg-grid);stroke-width:1" }, svg);
        if (k !== 3 && !(W < 420 && (k === 2 || k === 4))) txt(svg, x, H - 10, t, { size: fs - 1, anchor: "middle" });
      });
      MEMORIA.forEach((r, i) => {
        const y = m.t + i * rowH;
        const g = s("g", { class: "kg-fila", tabindex: o.estatico ? -1 : 0, role: o.estatico ? "presentation" : "button", "aria-label": r.n + ": " + r.et }, svg);
        const activo = !o.estatico && i === sel;
        const color = r.n === "Grasa ganada" ? "var(--kg-b)" : "var(--kg-a)";
        const by = W < 420 ? y + 18 : y + 8, bh = 18;
        if (activo) s("rect", { x: 0, y: y + 1, width: W, height: rowH - 2, rx: 8, style: "fill:var(--kg-sand)" }, g);
        if (etW) txt(g, 6, by + bh / 2, r.n, { size: fs, color: "var(--kg-ink)", weight: activo ? 700 : 500, base: "middle" });
        else txt(g, m.l, y + 12, r.n, { size: fs, color: "var(--kg-ink)", weight: activo ? 700 : 500 });
        const x1 = X(r.de), x2 = X(r.a);
        const cap = s("rect", { class: "kg-cap", x: x1, y: by, width: Math.max(10, x2 - x1), height: bh, rx: bh / 2, style: `fill:${color}` }, g);
        if (r.n === "Grasa ganada") {
          s("path", { d: `M${x2 - 2} ${by - 3}L${x2 + 9} ${by + bh / 2}L${x2 - 2} ${by + bh + 3}Z`, style: `fill:${color}` }, g);
        }
        const dentro = x2 - x1 > 92;
        txt(g, dentro ? x1 + 9 : (x1 > W / 2 ? x1 - 6 : x2 + 8), by + bh / 2, r.et, { size: fs - 1, base: "middle", weight: 600, anchor: !dentro && x1 > W / 2 ? "end" : "start", color: dentro ? "var(--kg-surface)" : "var(--kg-ink)" });
        if (!o.estatico) {
          s("rect", { x: 0, y, width: W, height: rowH, style: "fill:transparent" }, g);
          const pick = () => { sel = i; detalle(); draw(W); };
          g.addEventListener("click", pick);
          g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
        }
      });
    }
    responsive(plot, draw, o.estatico ? o.ancho || 600 : 0);
    detalle();
    if (!o.estatico) tabla(fig, ["Marcador", "Qué periodo refleja", "Fuente"], MEMORIA.map((r) => [r.n, r.et, r.f]));
  }

  /* =====================================================================
   * 5. Mito: los kilos de Navidad (n.º 4). Yanovski et al., NEJM 2000.
   * ===================================================================== */
  function KG_mito(el, o) {
    const fig = h("div", { class: "kg" }, el);
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    const datos = [
      ["Lo que se suele decir", 2.3, "var(--kg-sage)", "«Más de 2 kilos en las fiestas» (la cifra de 5 libras que circulaba en EE. UU.)"],
      ["Lo que se midió en las fiestas", 0.37, "var(--kg-a)", "Media de 195 adultos pesados antes y después de las fiestas"],
      ["Lo que quedaba en marzo", 0.48, "var(--kg-b)", "Ganancia neta desde el otoño anterior. Al otoño siguiente, seguía ahí"],
    ];
    function draw(W) {
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const fs = o.estatico ? 13 : W < 420 ? 11.5 : 12.5;
      const H = o.estatico ? 250 : 230;
      const m = { t: 30, r: 8, b: 44, l: 8 };
      const iw = W - m.l - m.r, ih = H - m.t - m.b;
      const n = datos.length, slot = iw / n, bw = Math.min(86, slot * 0.5);
      const Yp = (v) => m.t + ih - (v / 2.5) * ih;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": "Se suele decir que en Navidad se ganan más de 2 kilos; en el estudio se midieron 0,37 kg de media, y 0,48 kg seguían en marzo" });
      plot.prepend(svg);
      s("line", { x1: m.l, x2: W - m.r, y1: Yp(0), y2: Yp(0), style: "stroke:var(--kg-muted);stroke-width:1" }, svg);
      datos.forEach(([t, v, c, nota], i) => {
        const cx = m.l + slot * i + slot / 2, x = cx - bw / 2, y = Yp(v);
        s("path", { d: `M${x} ${Yp(0)}V${y + 4}a4 4 0 0 1 4 -4H${x + bw - 4}a4 4 0 0 1 4 4V${Yp(0)}Z`, style: `fill:${c}` }, svg);
        txt(svg, cx, y - 8, num(v, v < 1 ? 2 : 1) + " kg", { size: fs + 3, anchor: "middle", weight: 700, color: "var(--kg-ink)" });
        const pal = t.split(" "), mitad = Math.ceil(pal.length / 2);
        txt(svg, cx, Yp(0) + 17, pal.slice(0, mitad).join(" "), { size: fs - 0.5, anchor: "middle", color: "var(--kg-ink)" });
        txt(svg, cx, Yp(0) + 32, pal.slice(mitad).join(" "), { size: fs - 0.5, anchor: "middle", color: "var(--kg-ink)" });
        if (tip) {
          const hit = s("rect", { x: m.l + slot * i, y: m.t - 20, width: slot, height: ih + 20, style: "fill:transparent;cursor:pointer" }, svg);
          const show = () => tip.show(cx, y, `<b>${t}: ${num(v, 2)} kg</b><br>${nota}`);
          hit.addEventListener("pointermove", show); hit.addEventListener("pointerdown", show); hit.addEventListener("pointerleave", () => tip.hide());
        }
      });
    }
    responsive(plot, draw, o.estatico ? o.ancho || 600 : 0);
    if (!o.estatico) tabla(fig, ["Medida", "kg"], datos.map((d) => [d[0], num(d[1], 2)]));
  }

  /* =====================================================================
   * 6. Calculadora de jet lag social (n.º 2, solo web). Definición de Wittmann et al., Chronobiol Int 2006:
   * diferencia entre el punto medio del sueño de los días libres y el de los días de trabajo.
   * ===================================================================== */
  function KG_jetlag(el, o) {
    const fig = h("div", { class: "kg kg-calc" }, el);
    const campos = [["trabajo", "Días de trabajo o clase", "23:30", "07:00"], ["libre", "Días libres", "01:00", "09:30"]];
    const v = {};
    campos.forEach(([k, leyenda, a, b]) => {
      const fs = h("fieldset", {}, fig);
      h("legend", { text: leyenda }, fs);
      const l1 = h("label", { text: "Me duermo a las" }, fs);
      v[k + "a"] = h("input", { type: "time", id: "kg-jl-" + k + "-a", value: a }, l1);
      const l2 = h("label", { text: "Me despierto a las" }, fs);
      v[k + "b"] = h("input", { type: "time", id: "kg-jl-" + k + "-b", value: b }, l2);
    });
    const plot = h("div", { class: "kg-plot" }, fig);
    const res = h("div", { class: "kg-res", "aria-live": "polite" }, fig);
    const min = (s_) => { const [hh, mm] = (s_ || "0:0").split(":").map(Number); return hh * 60 + mm; };
    const sueno = (a, b) => { let i = min(a), f = min(b); if (i < 12 * 60) i += 1440; if (f <= i - 1440 + 0) f += 1440; if (f < i) f += 1440; return [i, f]; };
    function calc() {
      const t = sueno(v.trabajoa.value, v.trabajob.value), l = sueno(v.librea.value, v.libreb.value);
      const mt = (t[0] + t[1]) / 2, ml = (l[0] + l[1]) / 2;
      const dif = Math.abs(ml - mt);
      dibujar(t, l, mt, ml);
      const husos = Math.round(dif / 60);
      res.innerHTML = `<strong>${duracion(dif)}</strong>de jet lag social. ` + (dif < 30
        ? "Tu horario apenas cambia entre semana y el fin de semana."
        : `Cada fin de semana tu cuerpo «viaja» ${husos >= 1 ? "unos " + husos + (husos === 1 ? " huso horario" : " husos horarios") : "menos de un huso horario"} hacia el oeste y el lunes vuelve. Cuanto más se acerquen los dos horarios, menos lo notarás.`) +
        `<br><small style="color:var(--kg-muted)">Punto medio del sueño: ${hora(mt)} entre semana y ${hora(ml)} en días libres. El cálculo no se guarda ni se envía a ningún sitio.</small>`;
    }
    function dibujar(t, l, mt, ml) {
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const W = Math.max(280, plot.clientWidth || 560), H = 96;
      const m = { l: 92, r: 10 };
      const a0 = 20 * 60, a1 = 38 * 60; // 20:00 → 14:00 del día siguiente
      const X = (mm) => m.l + ((mm - a0) / (a1 - a0)) * (W - m.l - m.r);
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": "Horas de sueño en días de trabajo y en días libres" });
      plot.appendChild(svg);
      for (let hh = 20; hh <= 38; hh += 3) {
        const x = X(hh * 60);
        s("line", { x1: x, x2: x, y1: 4, y2: H - 20, style: "stroke:var(--kg-grid)" }, svg);
        txt(svg, x, H - 6, hora(hh * 60), { size: 11, anchor: "middle" });
      }
      [[t, mt, "Trabajo", "var(--kg-a)", 10], [l, ml, "Libres", "var(--kg-b)", 42]].forEach(([r, mid, n, c, y]) => {
        txt(svg, 0, y + 11, n, { size: 12, color: "var(--kg-ink)", weight: 600, base: "middle" });
        s("rect", { x: X(r[0]), y, width: Math.max(4, X(r[1]) - X(r[0])), height: 22, rx: 11, style: `fill:${c}` }, svg);
        s("circle", { cx: X(mid), cy: y + 11, r: 4, style: "fill:var(--kg-surface)" }, svg);
      });
    }
    Object.values(v).forEach((i) => i.addEventListener("input", calc));
    calc();
    if (window.ResizeObserver) new ResizeObserver(() => calc()).observe(plot);
  }

  /* =====================================================================
   * 7. Gráficos genéricos: los datos vienen de datos.json (formato en GUIA_NUMEROS.md).
   * barras, barrasH (con intervalos o rangos), lineas, personas. Colores: a = verde, b = dorado, neutro = salvia.
   * ===================================================================== */
  const COLOR = { a: "var(--kg-a)", b: "var(--kg-b)", neutro: "var(--kg-sage)" };
  const SERIE = ["a", "b"];
  const escHtml = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function decs(vals) {
    let d = 0;
    vals.forEach((v) => { if (typeof v === "number" && isFinite(v)) { const t = String(v).split(".")[1]; if (t) d = Math.max(d, Math.min(2, t.length)); } });
    return d;
  }
  function fmtV(v, D, d) {
    if (v == null) return "—";
    return (v < 0 ? "−" : D.signo && v > 0 ? "+" : "") + num(Math.abs(v), d != null ? d : D.decimales) + (D.unidad || "");
  }
  function todosLosValores(D) {
    const out = [];
    (D.series || []).forEach((se) => {
      (se.valores || []).forEach((v) => (Array.isArray(v) ? out.push(...v) : v != null && out.push(v)));
      (se.ic || []).forEach((r) => r && out.push(...r));
      (se.banda || []).forEach((r) => r && out.push(...r));
      (se.marca || []).forEach((v) => v != null && out.push(v));
    });
    if (D.referencia) out.push(D.referencia.valor);
    return out.filter((v) => typeof v === "number" && isFinite(v));
  }
  function preparar(o) {
    const D = Object.assign({ series: [], categorias: [] }, o.datos || {});
    if (D.decimales == null) D.decimales = decs(todosLosValores(D).concat((D.series || []).flatMap((se) => (se.valores || []).flat())));
    return D;
  }
  function escala(lo, hi, n) { // marcas redondas (1, 2, 2,5 o 5 × 10^k)
    if (!(hi > lo)) hi = lo + 1;
    const paso0 = (hi - lo) / (n || 5), p10 = Math.pow(10, Math.floor(Math.log10(paso0)));
    const paso = [1, 2, 2.5, 5, 10].map((k) => k * p10).find((k) => k >= paso0 - 1e-12);
    const a = Math.floor(lo / paso + 1e-9) * paso, b = Math.ceil(hi / paso - 1e-9) * paso;
    const ticks = [];
    for (let v = a; v <= b + paso / 2; v += paso) ticks.push(+v.toFixed(10));
    return { lo: a, hi: b, ticks, paso };
  }
  function partir(t, max) {
    const out = [];
    let l = "";
    // la cifra no se separa de su unidad («95 %», «10 mg»)
    String(t).replace(/(\d) (%|‰|mg|g|kg|h|días|mmHg)(?=[\s.,;:)]|$)/g, "$1 $2").split(/[ \t\n]+/)
      .forEach((p) => { if (l && (l + " " + p).length > max) { out.push(l); l = p; } else l = l ? l + " " + p : p; });
    if (l) out.push(l);
    return out;
  }
  function pieDatos(fig, D) {
    const nota = D.nota ? String(D.nota).trim().replace(/([^.!?…])$/, "$1.") : "";
    const t = [nota, D.fuente ? "Fuente: " + D.fuente + "." : ""].filter(Boolean).join(" ")
      .replace(/(\d) (%|‰|mg|g|kg|h|días|mmHg)(?=[\s.,;:)]|$)/g, "$1 $2");
    if (t) h("p", { class: "kg-resumen", style: "color:var(--kg-muted);font-size:13px;margin:10px 0 0", text: t }, fig);
  }
  function leyendaSeries(fig, D) {
    if ((D.series || []).length < 2) return;
    const leg = h("div", { class: "kg-leyenda", style: "margin:0 0 8px" }, fig);
    leg.innerHTML = D.series.map((se, i) => `<span><i style="background:${COLOR[SERIE[i]]};height:10px;width:10px;border-radius:3px"></i>${escHtml(se.nombre)}</span>`).join("");
  }
  // barra con los extremos de datos redondeados (4 px) y anclada en la base
  function barraV(svg, x, w, y0, y1, color) {
    const r = Math.min(4, w / 2, Math.abs(y1 - y0));
    const d = y1 <= y0
      ? `M${x} ${y0}V${y1 + r}a${r} ${r} 0 0 1 ${r} ${-r}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y0}Z`
      : `M${x} ${y0}V${y1 - r}a${r} ${r} 0 0 0 ${r} ${r}H${x + w - r}a${r} ${r} 0 0 0 ${r} ${-r}V${y0}Z`;
    return s("path", { d, style: `fill:${color}` }, svg);
  }
  function barraHz(svg, x0, x1, y, hgt, color) {
    const r = Math.min(4, hgt / 2, Math.abs(x1 - x0));
    const d = x1 >= x0
      ? `M${x0} ${y}H${x1 - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + hgt - r}a${r} ${r} 0 0 1 ${-r} ${r}H${x0}Z`
      : `M${x0} ${y}H${x1 + r}a${r} ${r} 0 0 0 ${-r} ${r}V${y + hgt - r}a${r} ${r} 0 0 0 ${r} ${r}H${x0}Z`;
    return s("path", { d, style: `fill:${color}` }, svg);
  }
  function hover(tip, el, x, y, html) {
    if (!tip) return;
    const show = () => tip.show(x, y, html);
    el.addEventListener("pointermove", show);
    el.addEventListener("pointerdown", show);
    el.addEventListener("pointerleave", () => tip.hide());
  }

  function KG_barras(el, o) {
    const D = preparar(o), cats = D.categorias, ser = D.series;
    const fig = h("div", { class: "kg" }, el);
    leyendaSeries(fig, D);
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    pieDatos(fig, D);
    const vals = todosLosValores(D);
    const lo = D.yMin != null ? D.yMin : Math.min(0, ...vals), hi = D.yMax != null ? D.yMax : Math.max(0, ...vals);
    // si la unidad no cabe encima de cada barra («140 mmHg»), se quita de las barras y se dice una vez arriba
    const ud = String(D.unidad || "").trim(), D0 = Object.assign({}, D, { unidad: "" });
    const notaUd = h("p", { style: "margin:0 0 4px;font-size:12.5px;color:var(--kg-muted)", text: "Cifras en " + ud }, fig);
    fig.insertBefore(notaUd, plot);
    notaUd.hidden = true;
    function draw(W) {
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const fs = o.estatico ? 13 : W < 420 ? 11.5 : 12.5;
      const n = cats.length, k = Math.max(1, ser.length);
      const m = { t: 30, r: 8, l: 8 };
      const slot = (W - m.l - m.r) / n;
      const lineas = cats.map((c) => partir(c, Math.max(7, Math.floor(slot / (fs * 0.55)))));
      const nl = Math.max(1, ...lineas.map((l) => l.length));
      const ih = (o.estatico ? 190 : 170) + (lo < 0 ? 26 : 0);
      const H = m.t + ih + 10 + nl * (fs + 4) + 4;
      const Yp = (v) => m.t + ((hi - v) / (hi - lo || 1)) * ih;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img",
        "aria-label": cats.map((c, i) => c + ": " + ser.map((se) => fmtV(se.valores[i], D)).join(", ")).join("; ") });
      plot.prepend(svg);
      const grupo = Math.min(slot * 0.64, k * 96), bw = (grupo - (k - 1) * 2) / k;
      const anchoEt = Math.max(...ser.flatMap((se) => se.valores.map((v) => fmtV(v, D).length))) * (k === 1 ? fs + 3 : fs) * 0.62;
      const sinUd = ud.length > 1 && anchoEt > (k === 1 ? slot * 0.92 : bw + 4);
      notaUd.hidden = !sinUd;
      cats.forEach((c, i) => {
        const cx = m.l + slot * i + slot / 2;
        ser.forEach((se, j) => {
          const v = se.valores[i];
          if (v == null) return;
          const x = cx - grupo / 2 + j * (bw + 2);
          const col = k === 1 && D.colores ? COLOR[D.colores[i]] || COLOR.a : COLOR[SERIE[j]];
          barraV(svg, x, bw, Yp(0), Yp(v), col);
          txt(svg, x + bw / 2, v >= 0 ? Yp(v) - 8 : Yp(v) + fs + 6, fmtV(v, sinUd ? D0 : D), { size: k === 1 ? fs + 3 : fs, anchor: "middle", weight: 700, color: "var(--kg-ink)" });
          const hit = s("rect", { x: x - 1, y: m.t - 24, width: bw + 2, height: ih + 24, style: "fill:transparent;cursor:pointer" }, svg);
          hover(tip, hit, x + bw / 2, Math.min(Yp(v), Yp(0)), `<b>${escHtml(c)}</b><br>${k > 1 ? escHtml(se.nombre) + ": " : ""}${fmtV(v, D)}`);
        });
        lineas[i].forEach((l, q) => txt(svg, cx, m.t + ih + 10 + (q + 1) * (fs + 4) - 4, l, { size: fs, anchor: "middle", color: "var(--kg-ink)" }));
      });
      s("line", { x1: m.l, x2: W - m.r, y1: Yp(0), y2: Yp(0), style: "stroke:var(--kg-muted);stroke-width:1" }, svg);
      if (D.referencia && D.referencia.valor !== 0) {
        const y = Yp(D.referencia.valor);
        s("line", { x1: m.l, x2: W - m.r, y1: y, y2: y, style: "stroke:var(--kg-ink);stroke-width:1;stroke-dasharray:4 4;opacity:.6" }, svg);
        if (D.referencia.texto) txt(svg, W - m.r, y - 6, D.referencia.texto, { size: fs - 1, anchor: "end" });
      }
    }
    responsive(plot, draw, o.estatico ? o.ancho || 560 : 0);
    if (!o.estatico) tabla(fig, [""].concat(ser.map((se) => se.nombre)), cats.map((c, i) => [c].concat(ser.map((se) => fmtV(se.valores[i], D)))));
  }

  function KG_barrasH(el, o) {
    const D = preparar(o), cats = D.categorias, ser = D.series;
    const fig = h("div", { class: "kg" }, el);
    leyendaSeries(fig, D);
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    pieDatos(fig, D);
    const vals = todosLosValores(D);
    const hayRango = ser.some((se) => (se.valores || []).some(Array.isArray));
    if (D.referencia && D.referencia.texto) {  // en horizontal no cabe junto a la línea: va como leyenda, arriba
      h("div", { class: "kg-leyenda", style: "margin:0 0 8px", html: `<span><i style="width:16px;height:0;border-radius:0;border-top:1.5px dashed var(--kg-ink);opacity:.6"></i>${escHtml(D.referencia.texto)}</span>` }, fig);
      fig.insertBefore(fig.lastChild, plot);
    }
    const lo0 = D.yMin != null ? D.yMin : Math.min(hayRango ? Infinity : 0, ...vals), hi0 = D.yMax != null ? D.yMax : Math.max(0, ...vals);
    const etiqueta = (se, i) => {
      const v = se.valores[i];
      if (Array.isArray(v)) { const dr = decs(v); return num(v[0], dr) + "–" + fmtV(v[1], D, dr); }
      return fmtV(v, D);
    };
    function draw(W) {
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const fs = o.estatico ? 13 : W < 420 ? 11.5 : 12.5;
      const k = Math.max(1, ser.length), barH = o.estatico ? 24 : 22, labH = fs + 9, gapFila = 16;
      const largo = Math.max(...ser.flatMap((se) => cats.map((_, i) => etiqueta(se, i).length)));
      const m = { t: 6, r: Math.max(56, largo * fs * 0.58 + 10), b: 26, l: lo0 < 0 && !hayRango ? Math.max(56, largo * fs * 0.58 + 10) : 8 };
      const iw = W - m.l - m.r;
      const base = hayRango ? (lo0 >= 0 && lo0 < (hi0 - lo0) * 0.6 ? 0 : lo0) : lo0;
      const sc = escala(base, hi0, W < 420 ? 4 : 5);
      const X = (v) => m.l + ((v - sc.lo) / (sc.hi - sc.lo)) * iw;
      const filaH = labH + k * barH + (k - 1) * 2;
      const H = m.t + cats.length * filaH + (cats.length - 1) * gapFila + 10 + m.b;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img",
        "aria-label": cats.map((c, i) => c + ": " + ser.map((se) => etiqueta(se, i)).join(", ")).join("; ") });
      plot.prepend(svg);
      const yFin = H - m.b - 4;
      sc.ticks.forEach((v) => {
        const x = X(v);
        s("line", { x1: x, x2: x, y1: m.t, y2: yFin, style: `stroke:${v === 0 ? "var(--kg-muted)" : "var(--kg-grid)"};stroke-width:1` }, svg);
        txt(svg, x, H - 8, fmtV(v, D, decs(sc.ticks)), { size: fs - 1, anchor: "middle" });
      });
      if (D.referencia) {
        const x = X(D.referencia.valor);
        s("line", { x1: x, x2: x, y1: m.t, y2: yFin, style: "stroke:var(--kg-ink);stroke-width:1;stroke-dasharray:4 4;opacity:.6" }, svg);
      }
      let y = m.t;
      cats.forEach((c, i) => {
        txt(svg, m.l, y + fs, c, { size: fs, color: "var(--kg-ink)", weight: 600 });
        const y0 = y;
        y += labH;
        ser.forEach((se, j) => {
          const v = se.valores[i], col = k === 1 && D.colores ? COLOR[D.colores[i]] || COLOR.a : COLOR[SERIE[j]];
          const ym = y + barH / 2;
          let xFinDer, xFinIzq;
          if (Array.isArray(v)) {
            const x0 = X(v[0]), x1 = X(v[1]);
            s("rect", { x: x0, y, width: Math.max(2, x1 - x0), height: barH, rx: Math.min(4, barH / 2), style: `fill:${col}` }, svg);
            const mk = se.marca && se.marca[i];
            if (mk != null) s("circle", { cx: X(mk), cy: ym, r: 5, style: "fill:var(--kg-surface);stroke:var(--kg-ink);stroke-width:2" }, svg);
            xFinDer = x1; xFinIzq = x0;
          } else if (v != null) {
            barraHz(svg, X(0), X(v), y, barH, col);
            xFinDer = Math.max(X(v), X(0)); xFinIzq = Math.min(X(v), X(0));
            const ic = se.ic && se.ic[i];
            if (ic) {
              const [a, b] = [X(ic[0]), X(ic[1])];
              s("line", { x1: a, x2: b, y1: ym, y2: ym, style: "stroke:var(--kg-ink);stroke-width:1.5;opacity:.6" }, svg);
              [a, b].forEach((xx) => s("line", { x1: xx, x2: xx, y1: ym - 5, y2: ym + 5, style: "stroke:var(--kg-ink);stroke-width:1.5;opacity:.6" }, svg));
              xFinDer = Math.max(xFinDer, a, b); xFinIzq = Math.min(xFinIzq, a, b);
            }
          }
          if (v != null) {
            const neg = !Array.isArray(v) && v < 0;
            txt(svg, neg ? xFinIzq - 6 : xFinDer + 6, ym, etiqueta(se, i), { size: fs + 1, color: "var(--kg-ink)", weight: 700, base: "middle", anchor: neg ? "end" : "start" });
          }
          y += barH + 2;
        });
        const detalle = ser.map((se) => {
          const v = se.valores[i];
          if (v == null) return "";
          const ic = !Array.isArray(v) && se.ic && se.ic[i], mk = Array.isArray(v) && se.marca ? se.marca[i] : null;
          return (k > 1 ? escHtml(se.nombre) + ": " : "") + "<b>" + etiqueta(se, i) + "</b>"
            + (ic ? `<br>Intervalo: ${fmtV(ic[0], D)} a ${fmtV(ic[1], D)}` : "") + (mk != null ? `<br>Media: ${fmtV(mk, D)}` : "");
        }).filter(Boolean).join("<br>");
        const hit = s("rect", { x: 0, y: y0, width: W, height: y - y0, style: "fill:transparent;cursor:pointer" }, svg);
        hover(tip, hit, W / 2, y0 + labH, `<b>${escHtml(c)}</b><br>` + detalle);
        y += gapFila - 2;
      });
    }
    responsive(plot, draw, o.estatico ? o.ancho || 560 : 0);
    if (!o.estatico) {
      const cab = [""];
      ser.forEach((se) => { cab.push(se.nombre); if (se.ic) cab.push("Intervalo"); if (se.marca) cab.push("Media"); });
      tabla(fig, cab, cats.map((c, i) => {
        const f = [c];
        ser.forEach((se) => {
          f.push(etiqueta(se, i));
          if (se.ic) f.push(se.ic[i] ? fmtV(se.ic[i][0], D) + " a " + fmtV(se.ic[i][1], D) : "—");
          if (se.marca) f.push(se.marca[i] != null ? fmtV(se.marca[i], D) : "—");
        });
        return f;
      }));
    }
  }

  function KG_lineas(el, o) {
    const D = preparar(o), ser = D.series, numX = Array.isArray(D.x);
    const xs = numX ? D.x : D.categorias.map((_, i) => i);
    const numXs = numX && Math.max(...xs.map(Math.abs)) >= 10000 ? numMiles : num;
    const etiX = (i) => (numX ? numXs(xs[i], decs(xs)) + (D.xUnidad || "") : D.categorias[i]);
    const fig = h("div", { class: "kg" }, el);
    leyendaSeries(fig, D);
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    pieDatos(fig, D);
    const vals = todosLosValores(D);
    let lo = D.yMin != null ? D.yMin : Math.min(...vals), hi = D.yMax != null ? D.yMax : Math.max(...vals);
    const pad = (hi - lo) * 0.08;
    if (D.yMin == null) lo -= pad;
    if (D.yMax == null) hi += pad;
    function draw(W) {
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const fs = o.estatico ? 13 : W < 420 ? 11 : 12;
      const H = o.estatico ? 300 : Math.round(Math.max(240, Math.min(330, W * 0.58)));
      const sc = escala(lo, hi, 5), dY = decs(sc.ticks);
      const m = { t: D.yEtiqueta ? 30 : 14, r: 18, b: D.xEtiqueta ? 46 : 28, l: Math.max(34, Math.max(...sc.ticks.map((v) => fmtV(v, D, dY).length)) * (fs * 0.6) + 10) };
      const iw = W - m.l - m.r, ih = H - m.t - m.b;
      const xlo = Math.min(...xs), xhi = Math.max(...xs);
      const X = numX ? (v) => m.l + ((v - xlo) / (xhi - xlo || 1)) * iw : (i) => m.l + ((i + 0.5) / xs.length) * iw;
      const Y = (v) => m.t + ((sc.hi - v) / (sc.hi - sc.lo)) * ih;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img",
        "aria-label": ser.map((se) => se.nombre + ": " + xs.map((_, i) => etiX(i) + " " + fmtV(se.valores[i], D)).join(", ")).join(". ") });
      plot.prepend(svg);
      sc.ticks.forEach((v) => {
        const y = Y(v);
        s("line", { x1: m.l, x2: W - m.r, y1: y, y2: y, style: "stroke:var(--kg-grid);stroke-width:1" }, svg);
        txt(svg, m.l - 8, y, fmtV(v, D, dY), { size: fs - 1, anchor: "end", base: "middle" });
      });
      if (D.yEtiqueta) txt(svg, 0, 14, D.yEtiqueta, { size: fs - 0.5, color: "var(--kg-muted)", weight: 600 });
      const marcasX = numX ? (xs.length <= 8 ? xs : escala(xlo, xhi, W < 420 ? 4 : 6).ticks.filter((v) => v >= xlo && v <= xhi)) : xs;
      const cada = !numX && xs.length * fs * 4 > iw ? Math.ceil((xs.length * fs * 4) / iw) : 1;
      marcasX.forEach((v, k) => {
        if (k % cada) return;
        txt(svg, X(v), H - m.b + 18, numX ? numXs(v, decs(marcasX)) + (D.xUnidad || "") : D.categorias[v], { size: fs - 1, anchor: "middle" });
      });
      if (D.xEtiqueta) txt(svg, m.l + iw / 2, H - 6, D.xEtiqueta, { size: fs - 0.5, anchor: "middle", color: "var(--kg-muted)", weight: 600 });
      if (D.referencia) {
        const y = Y(D.referencia.valor);
        s("line", { x1: m.l, x2: W - m.r, y1: y, y2: y, style: "stroke:var(--kg-ink);stroke-width:1;stroke-dasharray:4 4;opacity:.55" }, svg);
        if (D.referencia.texto) txt(svg, W - m.r, y - 6, D.referencia.texto, { size: fs - 1, anchor: "end" });
      }
      const puntos = D.puntos != null ? D.puntos : xs.length <= 14;
      ser.forEach((se, j) => {
        const col = COLOR[SERIE[j]];
        if (se.banda) {
          let d = "";
          xs.forEach((v, i) => { const b = se.banda[i]; if (b) d += (d ? "L" : "M") + X(v).toFixed(1) + " " + Y(b[1]).toFixed(1); });
          for (let i = xs.length - 1; i >= 0; i--) { const b = se.banda[i]; if (b) d += "L" + X(xs[i]).toFixed(1) + " " + Y(b[0]).toFixed(1); }
          if (d) s("path", { d: d + "Z", style: `fill:${col};opacity:.16` }, svg);
        }
        let d = "", pen = false;
        xs.forEach((v, i) => {
          const y = se.valores[i];
          if (y == null) { pen = false; return; }
          d += (pen ? "L" : "M") + X(v).toFixed(1) + " " + Y(y).toFixed(1); pen = true;
        });
        s("path", { d, style: `fill:none;stroke:${col};stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round` }, svg);
        if (puntos) xs.forEach((v, i) => { if (se.valores[i] != null) s("circle", { cx: X(v), cy: Y(se.valores[i]), r: 4, style: `fill:${col};stroke:var(--kg-surface);stroke-width:2` }, svg); });
      });
      // anotaciones: cada etiqueta busca, cerca de su punto, el hueco donde menos pisa las líneas, los bordes
      // y las otras etiquetas (si queda lejos, una línea fina la une al punto). «lado» (ne, se, no, so) la fija a mano.
      const muestras = [], ocupado = [], tramos = [];
      const cruza = (a, b) => {  // ¿se cortan los segmentos a y b? ([x1, y1, x2, y2])
        const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
        const A = [a[0], a[1]], B = [a[2], a[3]], C = [b[0], b[1]], E = [b[2], b[3]];
        return o(A, B, C) !== o(A, B, E) && o(C, E, A) !== o(C, E, B);
      };
      ser.forEach((se) => {
        for (let i = 1; i < xs.length; i++) {
          const a0 = se.valores[i - 1], a1 = se.valores[i];
          if (a0 == null || a1 == null) continue;
          tramos.push([X(xs[i - 1]), Y(a0), X(xs[i]), Y(a1)]);
          for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            muestras.push([X(xs[i - 1]) + (X(xs[i]) - X(xs[i - 1])) * t, Y(a0) + (Y(a1) - Y(a0)) * t]);
          }
        }
      });
      const LADOS = { ne: [1, -1], se: [1, 1], no: [-1, -1], so: [-1, 1] };
      const anots = (D.anotaciones || []).slice(0, 3).map((a) => {
        const xv = numX ? a.x : (typeof a.x === "number" ? a.x : D.categorias.indexOf(a.x));
        return { a, px: X(xv), py: Y(a.y) };
      });
      const lideres = [];
      const enCaja = (x, y, c, h) => x > c[0] - h && x < c[2] + h && y > c[1] - h && y < c[3] + h;
      const tocaCaja = (sg, c) => enCaja(sg[0], sg[1], c, 0) || enCaja(sg[2], sg[3], c, 0)
        || [[c[0], c[1], c[2], c[1]], [c[2], c[1], c[2], c[3]], [c[0], c[3], c[2], c[3]], [c[0], c[1], c[0], c[3]]].some((e) => cruza(sg, e));
      const medir = (l, w) => {
        const e = txt(svg, -999, -999, l, { size: fs, weight: w }), n = e.getComputedTextLength ? e.getComputedTextLength() : 0;
        e.remove();
        return n || l.length * fs * 0.58;
      };
      anots.forEach(({ a, px, py }) => {
        s("circle", { cx: px, cy: py, r: 7, style: "fill:none;stroke:var(--kg-ink);stroke-width:1.5" }, svg);
        const lh = fs + 3;
        let mejor = null;
        (W < 420 ? [18, 12] : [26, 16]).forEach((max, envuelta) => {
          const lineas = partir(a.texto, max);
          const ancho = Math.max(...lineas.map((l, q) => medir(l, q === 0 ? 600 : 400))) + 2, alto = lineas.length * lh;
          const prueba = (x0, y0) => {
            const c = [x0, y0, x0 + ancho, y0 + alto];
            const cx = Math.max(c[0], Math.min(px, c[2])), cy = Math.max(c[1], Math.min(py, c[3]));
            const dist = Math.hypot(px - cx, py - cy);
            if (dist < 10) return;
            let coste = dist * 0.15 + envuelta * 4
              + 40 * (Math.max(0, m.l - c[0]) + Math.max(0, c[2] - W + 2) + Math.max(0, m.t - 2 - c[1]) + Math.max(0, c[3] - m.t - ih));
            const lider = dist > 18 ? [px + (cx - px) * (8 / dist), py + (cy - py) * (8 / dist), cx, cy] : null;
            if (lider) {
              tramos.forEach((tr) => { if (cruza(lider, tr)) coste += 12; });
              lideres.forEach((ld) => { if (cruza(lider, ld)) coste += 30; });
              ocupado.forEach((b) => { if (tocaCaja(lider, b)) coste += 30; });
            }
            muestras.forEach(([qx, qy]) => { if (enCaja(qx, qy, c, 4)) coste += 6; });
            anots.forEach((o) => { if ((o.px !== px || o.py !== py) && enCaja(o.px, o.py, c, 14)) coste += 40; });
            lideres.forEach((ld) => { if (tocaCaja(ld, c)) coste += 30; });
            ocupado.forEach((b) => {
              coste += Math.max(0, Math.min(b[2], c[2]) - Math.max(b[0], c[0]) + 6) * Math.max(0, Math.min(b[3], c[3]) - Math.max(b[1], c[1]) + 6);
            });
            if (!mejor || coste < mejor.coste) mejor = { coste, c, cx, cy, dist, lineas, lider };
          };
          if (LADOS[a.lado]) {
            const [dx, dy] = LADOS[a.lado];
            prueba(dx > 0 ? px + 11 : px - 11 - ancho, dy < 0 ? py - 10 - alto : py + 10);
          } else {
            for (let y0 = py - alto - 110; y0 <= py + 110; y0 += 5)
              for (let x0 = px - ancho - 110; x0 <= px + 110; x0 += 8) prueba(x0, y0);
          }
        });
        ocupado.push(mejor.c);
        if (mejor.lider) {
          lideres.push(mejor.lider);
          const k = 7 / mejor.dist, k2 = 3 / mejor.dist;
          s("line", { x1: px + (mejor.cx - px) * k, y1: py + (mejor.cy - py) * k, x2: mejor.cx - (mejor.cx - px) * k2, y2: mejor.cy - (mejor.cy - py) * k2,
            style: "stroke:var(--kg-ink);stroke-width:1;opacity:.5" }, svg);
        }
        mejor.lineas.forEach((l, q) => txt(svg, mejor.c[0], mejor.c[1] + fs * 0.85 + q * lh, l,
          { size: fs, color: "var(--kg-ink)", weight: q === 0 ? 600 : 400 }));
      });
      if (tip) {
        const cross = s("line", { y1: m.t, y2: m.t + ih, style: "stroke:var(--kg-ink);stroke-width:1;opacity:0" }, svg);
        const hit = s("rect", { x: m.l, y: m.t, width: iw, height: ih, style: "fill:transparent;cursor:crosshair" }, svg);
        const move = (ev) => {
          const pt = pointer(svg, ev);
          let i = 0, best = Infinity;
          xs.forEach((v, k) => { const dd = Math.abs(X(v) - pt.x); if (dd < best) { best = dd; i = k; } });
          const x = X(xs[i]);
          cross.setAttribute("x1", x); cross.setAttribute("x2", x); cross.style.opacity = 0.45;
          const filas = ser.map((se) => (ser.length > 1 ? escHtml(se.nombre) + ": " : "") + "<b>" + fmtV(se.valores[i], D) + "</b>"
            + (se.banda && se.banda[i] ? ` <span style="opacity:.8">(${fmtV(se.banda[i][0], D)} a ${fmtV(se.banda[i][1], D)})</span>` : ""));
          const yTop = Math.min(...ser.map((se) => (se.valores[i] != null ? Y(se.valores[i]) : m.t + ih)));
          tip.show(x, yTop, `<b>${escHtml(etiX(i))}</b>${D.xEtiqueta && numX ? " " + escHtml(D.xEtiqueta.toLowerCase()) : ""}<br>` + filas.join("<br>"));
        };
        hit.addEventListener("pointermove", move);
        hit.addEventListener("pointerdown", move);
        hit.addEventListener("pointerleave", () => { tip.hide(); cross.style.opacity = 0; });
      }
    }
    responsive(plot, draw, o.estatico ? o.ancho || 560 : 0);
    if (!o.estatico) {
      const cab = [D.xEtiqueta || ""];
      ser.forEach((se) => { cab.push(se.nombre); if (se.banda) cab.push("Intervalo"); });
      tabla(fig, cab, xs.map((_, i) => {
        const f = [etiX(i)];
        ser.forEach((se) => { f.push(fmtV(se.valores[i], D)); if (se.banda) f.push(se.banda[i] ? fmtV(se.banda[i][0], D) + " a " + fmtV(se.banda[i][1], D) : "—"); });
        return f;
      }));
    }
  }

  /* Matriz de figuras (personas): la usan «personas» y «rangoProb». Devuelve las figuras para recolorearlas. */
  function figuras(plot, W, total, opciones) {
    plot.querySelectorAll("svg").forEach((x) => x.remove());
    const cols = total >= 100 ? (W >= 480 ? 20 : 10) : total >= 50 ? 10 : Math.min(total, 10);
    const filas = Math.ceil(total / cols);
    const cel = Math.min(opciones.max || 34, (W - 4) / cols), alto = cel * 1.22;
    const H = Math.ceil(filas * alto + 4);
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": opciones.alt || "" });
    plot.prepend(svg);
    const x0 = (W - cols * cel) / 2;
    const gs = [];
    for (let i = 0; i < total; i++) {
      const cx = x0 + (i % cols) * cel + cel / 2, cy = Math.floor(i / cols) * alto + 2;
      const g = s("g", {}, svg);
      if (opciones.punto) {  // cuando lo que se cuenta no son personas (ciclos, análisis…)
        s("circle", { cx, cy: cy + cel * 0.6, r: cel * 0.3 }, g);
      } else {
        s("circle", { cx, cy: cy + cel * 0.24, r: cel * 0.16 }, g);
        const w = cel * 0.5, top = cy + cel * 0.46, bot = cy + cel * 1.02;
        s("path", { d: `M${cx - w / 2} ${bot}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${bot}Z` }, g);
      }
      gs.push(g);
    }
    return { svg, gs, cols, cel, alto, x0 };
  }

  function KG_personas(el, o) {
    const D = o.datos || {};
    const total = D.total || 100;
    const marc = Math.round(D.marcados != null ? D.marcados : ((D.porcentaje || 0) * total) / 100);
    const color = COLOR[D.color || "b"] || COLOR.b;
    const fig = h("div", { class: "kg" }, el);
    h("p", { class: "kg-cifra", html: `<strong>${num(marc)}</strong> de cada ${num(total)}` + (D.texto ? `<span>${escHtml(D.texto)}</span>` : "") }, fig);
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    const leg = h("div", { class: "kg-leyenda" }, fig);
    leg.innerHTML = `<span><i style="background:${color};height:10px;width:10px;border-radius:5px"></i>${escHtml(D.etiquetaMarcados || "")}</span>`
      + (D.etiquetaResto ? `<span><i style="background:var(--kg-sage);opacity:.5;height:10px;width:10px;border-radius:5px"></i>${escHtml(D.etiquetaResto)}</span>` : "");
    pieDatos(fig, D);
    const animar = !o.estatico && window.matchMedia && window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    function draw(W) {
      const f = figuras(plot, W, total, { alt: `${marc} de cada ${total}: ${D.etiquetaMarcados || ""}`, punto: D.figura === "punto" });
      f.gs.forEach((g, i) => {
        g.setAttribute("style", `fill:${i < marc ? color : "var(--kg-sage)"};opacity:${i < marc ? 1 : 0.45}` + (animar ? `;transition:opacity .4s ease ${i * 6}ms` : ""));
        if (animar) { const op = i < marc ? 1 : 0.45; g.style.opacity = 0; requestAnimationFrame(() => requestAnimationFrame(() => { g.style.opacity = op; })); }
      });
      if (tip) {
        f.svg.style.cursor = "pointer";
        const move = (ev) => {
          const pt = pointer(f.svg, ev);
          const i = Math.floor(pt.y / f.alto) * f.cols + Math.max(0, Math.min(f.cols - 1, Math.floor((pt.x - f.x0) / f.cel)));
          tip.show(pt.x, pt.y, i < marc ? `<b>${num(marc)} de ${num(total)}</b><br>${escHtml(D.etiquetaMarcados || "")}` : `<b>${num(total - marc)} de ${num(total)}</b><br>${escHtml(D.etiquetaResto || "")}`);
        };
        f.svg.addEventListener("pointermove", move);
        f.svg.addEventListener("pointerdown", move);
        f.svg.addEventListener("pointerleave", () => tip.hide());
      }
    }
    responsive(plot, draw, o.estatico ? o.ancho || 560 : 0);
    if (!o.estatico) tabla(fig, ["", "De cada " + num(total)], [[D.etiquetaMarcados || "Destacados", num(marc)], [D.etiquetaResto || "Resto", num(total - marc)]]);
  }

  /* =====================================================================
   * 8. rangoProb (n.º 7): personas sanas con al menos un valor fuera de rango según el número de pruebas.
   * Cada rango deja fuera al 5 % de las personas sanas (el 95 % central); con n pruebas independientes, 1 − 0,95^n.
   * ===================================================================== */
  function KG_rangoProb(el, o) {
    const p = (o.datos && o.datos.porPrueba) || 0.95;
    let n = o.n ? +o.n : 20;
    const prob = (k) => 1 - Math.pow(p, k);
    const fig = h("div", { class: "kg" }, el);
    if (!o.estatico) {
      const ctr = h("div", { class: "kg-controls" }, fig);
      h("span", { class: "kg-etq", text: "Pruebas en el análisis:" }, ctr);
      chips(ctr, [1, 5, 10, 20, 30, 40].map((v) => [v, String(v)]), n, (v) => { n = v; pintar(); }, "Número de pruebas");
    }
    const cifra = h("p", { class: "kg-cifra", "aria-live": "polite" }, fig);
    const plotP = h("div", { class: "kg-plot" }, fig);
    const leg = h("div", { class: "kg-leyenda" }, fig);
    leg.innerHTML = '<span><i style="background:var(--kg-b);height:10px;width:10px;border-radius:5px"></i>Algún valor fuera de rango</span><span><i style="background:var(--kg-sage);opacity:.5;height:10px;width:10px;border-radius:5px"></i>Todo dentro del rango</span>';
    const plotC = h("div", { class: "kg-plot", style: "margin-top:16px" }, fig);
    const tip = o.estatico ? null : tooltip(plotC);
    let fig100 = null, anchoP = 0, anchoC = 0;
    function pintar() {
      const marc = Math.round(prob(n) * 100);
      cifra.innerHTML = `<strong>${marc}</strong> de cada 100 personas sanas<span>tendrían al menos un valor fuera de rango con ${n} ${n === 1 ? "prueba" : "pruebas"}.</span>`;
      if (fig100) fig100.gs.forEach((g, i) => g.setAttribute("style", `fill:${i < marc ? "var(--kg-b)" : "var(--kg-sage)"};opacity:${i < marc ? 1 : 0.45};transition:fill .3s, opacity .3s`));
      if (anchoC) curva(anchoC);
    }
    function personas(W) { anchoP = W; fig100 = figuras(plotP, W, 100, { max: 26, alt: "Matriz de 100 personas sanas" }); pintar(); }
    function curva(W) {
      anchoC = W;
      plotC.querySelectorAll("svg").forEach((x) => x.remove());
      const fs = o.estatico ? 13 : W < 420 ? 11 : 12, H = o.estatico ? 200 : 180;
      const m = { t: 26, r: 14, b: 40, l: 44 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
      const X = (k) => m.l + ((k - 1) / 39) * iw, Y = (v) => m.t + (1 - v) * ih;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": "Curva: con 1 prueba, 5 de cada 100; con 10, 40; con 20, 64; con 40, 87" });
      plotC.prepend(svg);
      txt(svg, 0, 14, "Personas sanas con algún valor fuera de rango", { size: fs - 0.5, weight: 600 });
      [0, 0.25, 0.5, 0.75, 1].forEach((v) => {
        s("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), style: "stroke:var(--kg-grid)" }, svg);
        txt(svg, m.l - 8, Y(v), num(v * 100) + " %", { size: fs - 1, anchor: "end", base: "middle" });
      });
      [1, 10, 20, 30, 40].forEach((k) => txt(svg, X(k), H - m.b + 18, String(k), { size: fs - 1, anchor: "middle" }));
      txt(svg, m.l + iw / 2, H - 6, "Número de pruebas", { size: fs - 0.5, anchor: "middle", weight: 600 });
      let d = "";
      for (let k = 1; k <= 40; k++) d += (k > 1 ? "L" : "M") + X(k).toFixed(1) + " " + Y(prob(k)).toFixed(1);
      s("path", { d, style: "fill:none;stroke:var(--kg-b);stroke-width:2.5;stroke-linejoin:round" }, svg);
      const px = X(n), py = Y(prob(n));
      s("line", { x1: px, x2: px, y1: py, y2: m.t + ih, style: "stroke:var(--kg-ink);stroke-width:1;stroke-dasharray:3 3;opacity:.5" }, svg);
      s("circle", { cx: px, cy: py, r: 5.5, style: "fill:var(--kg-b);stroke:var(--kg-surface);stroke-width:2" }, svg);
      txt(svg, px + (n > 30 ? -10 : 10), py + (n < 6 ? -10 : 18), `${n} ${n === 1 ? "prueba" : "pruebas"}: ${Math.round(prob(n) * 100)} %`, { size: fs, anchor: n > 30 ? "end" : "start", color: "var(--kg-ink)", weight: 700 });
      if (tip) {
        const hit = s("rect", { x: m.l, y: m.t, width: iw, height: ih, style: "fill:transparent;cursor:crosshair" }, svg);
        const move = (ev) => {
          const k = Math.max(1, Math.min(40, Math.round(((pointer(svg, ev).x - m.l) / iw) * 39 + 1)));
          tip.show(X(k), Y(prob(k)), `<b>${k} ${k === 1 ? "prueba" : "pruebas"}</b><br>${Math.round(prob(k) * 100)} de cada 100 personas sanas`);
        };
        hit.addEventListener("pointermove", move); hit.addEventListener("pointerdown", move); hit.addEventListener("pointerleave", () => tip.hide());
      }
    }
    responsive(plotP, personas, o.estatico ? o.ancho || 560 : 0);
    responsive(plotC, curva, o.estatico ? o.ancho || 560 : 0);
    if (!o.estatico) tabla(fig, ["Pruebas", "Personas sanas con algún valor fuera (de cada 100)"], [1, 5, 10, 20, 30, 40].map((k) => [String(k), String(Math.round(prob(k) * 100))]));
  }

  /* =====================================================================
   * 9. sombra (n.º 8): altura del sol a mediodía solar por día y ciudad, con la línea de 45°
   * (con el sol por debajo, tu sombra es más larga que tú). Declinación con las ecuaciones de la NOAA.
   * ===================================================================== */
  function declinacion(t) {
    const f = new Date(t), y = f.getUTCFullYear();
    const n = Math.round((t - Date.UTC(y, 0, 1)) / 864e5) + 1;
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    const g = (2 * Math.PI / (leap ? 366 : 365)) * (n - 1);
    return (0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g)) * 180 / Math.PI;
  }
  function KG_sombra(el, o) {
    const Y0 = o.anio || 2027;
    let ciudad = o.ciudad || "madrid";
    const fig = h("div", { class: "kg" }, el);
    let resumen = null;
    if (!o.estatico) {
      const ctr = h("div", { class: "kg-controls" }, fig);
      chips(ctr, Object.entries(CIUDADES).map(([k, v]) => [k, v.n]), ciudad, (v) => { ciudad = v; draw(ancho); }, "Ciudad");
    }
    resumen = h("p", { class: "kg-resumen", "aria-live": "polite" }, fig);
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    const leg = h("div", { class: "kg-leyenda" }, fig);
    leg.innerHTML = '<span><i style="background:var(--kg-b)"></i>Altura del sol a mediodía</span><span><i style="background:var(--kg-sand);height:10px;width:14px;border:1px solid var(--kg-grid)"></i>Sombra más larga que tú</span>';
    let ancho = 0, tablaEl = null;
    const fecha = (t) => { const f = new Date(t); return f.getUTCDate() + " de " + MESES[f.getUTCMonth()]; };
    function draw(W) {
      ancho = W;
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const lat = CIUDADES[ciudad].lat;
      const dias = [];
      for (let t = Date.UTC(Y0, 0, 1); t < Date.UTC(Y0 + 1, 0, 1); t += 864e5) dias.push({ t, e: 90 - Math.abs(lat - declinacion(t)) });
      const fs = o.estatico ? 13 : W < 420 ? 11 : 12;
      const H = o.estatico ? 300 : Math.round(Math.max(240, Math.min(320, W * 0.56)));
      const m = { t: 14, r: 12, b: 28, l: 40 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
      const X = (i) => m.l + (i / (dias.length - 1)) * iw, Yp = (g) => m.t + ((90 - g) / 90) * ih;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": `Altura del sol a mediodía en ${CIUDADES[ciudad].n} a lo largo del año` });
      plot.prepend(svg);
      // tramos con el sol por debajo de 45°
      let ini = -1;
      const tramos = [];
      dias.forEach((d, i) => { if (d.e < 45 && ini < 0) ini = i; if ((d.e >= 45 || i === dias.length - 1) && ini >= 0) { tramos.push([ini, d.e < 45 ? i : i - 1]); ini = -1; } });
      tramos.forEach(([a, b]) => s("rect", { x: X(a), y: m.t, width: Math.max(1, X(b) - X(a)), height: ih, style: "fill:var(--kg-sand)" }, svg));
      [0, 15, 30, 45, 60, 75, 90].forEach((g) => {
        s("line", { x1: m.l, x2: m.l + iw, y1: Yp(g), y2: Yp(g), style: g === 45 ? "stroke:var(--kg-ink);stroke-width:1.2;stroke-dasharray:5 4;opacity:.7" : "stroke:var(--kg-grid);stroke-width:1" }, svg);
        txt(svg, m.l - 6, Yp(g), g + "°", { size: fs - 1, anchor: "end", base: "middle" });
      });
      for (let k = 0; k < 12; k++) {
        const i = Math.round((Date.UTC(Y0, k, 15) - Date.UTC(Y0, 0, 1)) / 864e5);
        txt(svg, X(i), H - 8, W < 420 ? MES_CORTO[k][0].toUpperCase() : MES_CORTO[k], { size: fs - 1, anchor: "middle" });
      }
      txt(svg, m.l + iw / 2, Yp(45) - 7, "45°: tu sombra mide lo mismo que tú", { size: fs - 0.5, anchor: "middle", color: "var(--kg-ink)", weight: 600 });
      let d = "";
      dias.forEach((p, i) => { d += (i ? "L" : "M") + X(i).toFixed(1) + " " + Yp(p.e).toFixed(1); });
      s("path", { d, style: "fill:none;stroke:var(--kg-b);stroke-width:2.8;stroke-linejoin:round" }, svg);
      // extremos
      let iMin = 0, iMax = 0;
      dias.forEach((p, i) => { if (p.e < dias[iMin].e) iMin = i; if (p.e > dias[iMax].e) iMax = i; });
      [[iMax, -12], [iMin, 20]].forEach(([i, dy]) => {
        s("circle", { cx: X(i), cy: Yp(dias[i].e), r: 4.5, style: "fill:var(--kg-b);stroke:var(--kg-surface);stroke-width:2" }, svg);
        txt(svg, X(i), Yp(dias[i].e) + dy, fecha(dias[i].t).replace(" de ", " ").replace(/([a-z]{3})[a-z]*$/, "$1") + " · " + Math.round(dias[i].e) + "°", { size: fs, anchor: i > dias.length * 0.85 ? "end" : "middle", color: "var(--kg-ink)", weight: 700 });
      });
      // resumen: el tramo de invierno (cruza el fin de año)
      const fin1 = tramos.find((t) => t[0] === 0), ini2 = tramos.find((t) => t[1] === dias.length - 1);
      if (resumen) {
        resumen.innerHTML = fin1 && ini2
          ? `En <b>${CIUDADES[ciudad].n}</b>, del <b>${fecha(dias[ini2[0]].t)}</b> al <b>${fecha(dias[fin1[1]].t)}</b> el sol de mediodía no llega a 45°: tu sombra es más larga que tú todo el día. En pleno invierno mide ${num(1 / Math.tan((dias[iMin].e * Math.PI) / 180), 1)} veces tu altura.`
          : `En <b>${CIUDADES[ciudad].n}</b> el sol de mediodía pasa de 45° casi todo el año.`;
      }
      if (tip) {
        const cross = s("line", { y1: m.t, y2: m.t + ih, style: "stroke:var(--kg-ink);stroke-width:1;opacity:0" }, svg);
        const dot = s("circle", { r: 5, style: "fill:var(--kg-b);stroke:var(--kg-surface);stroke-width:2;opacity:0" }, svg);
        const hit = s("rect", { x: m.l, y: m.t, width: iw, height: ih, style: "fill:transparent;cursor:crosshair" }, svg);
        const move = (ev) => {
          const i = Math.max(0, Math.min(dias.length - 1, Math.round(((pointer(svg, ev).x - m.l) / iw) * (dias.length - 1))));
          const p = dias[i], x = X(i);
          cross.setAttribute("x1", x); cross.setAttribute("x2", x); cross.style.opacity = 0.45;
          dot.setAttribute("cx", x); dot.setAttribute("cy", Yp(p.e)); dot.style.opacity = 1;
          const r = 1 / Math.tan((p.e * Math.PI) / 180);
          tip.show(x, Yp(p.e), `<b>${fecha(p.t)}</b><br>Sol a mediodía: ${num(p.e)}°<br>Tu sombra: ${num(r, 1)} veces tu altura`);
        };
        hit.addEventListener("pointermove", move); hit.addEventListener("pointerdown", move);
        hit.addEventListener("pointerleave", () => { tip.hide(); cross.style.opacity = 0; dot.style.opacity = 0; });
      }
      if (!o.estatico) {
        if (tablaEl) tablaEl.remove();
        tablaEl = tabla(fig, ["Día", "Sol a mediodía", "Sombra (veces tu altura)"], MESES.map((mes, k) => {
          const p = dias[Math.round((Date.UTC(Y0, k, 1) - Date.UTC(Y0, 0, 1)) / 864e5)];
          return ["1 de " + mes, num(p.e) + "°", num(1 / Math.tan((p.e * Math.PI) / 180), 1)];
        }), `Ver los datos (${CIUDADES[ciudad].n})`);
      }
    }
    responsive(plot, draw, o.estatico ? o.ancho || 560 : 0);
  }

  /* =====================================================================
   * 10. cafeina (n.º 9): cafeína en el cuerpo a lo largo del día. Modelo simplificado de un compartimento:
   * absorción rápida (vida media de absorción ~15 min) y eliminación con la vida media elegida. Ilustrativo.
   * ===================================================================== */
  function KG_cafeina(el, o) {
    const D = o.datos || {};
    const bebidas = D.bebidas && D.bebidas.length ? D.bebidas : [{ nombre: "Café", mg: 80 }];
    const vidas = D.vidas || [3, 5, 7];
    let vida = D.vida || 5, dormir = D.dormir || "23:30";
    let tomas = (D.tomas || [{ hora: "08:00", bebida: 0 }, { hora: "16:00", bebida: 0 }]).map((t) => Object.assign({}, t));
    const ka = Math.LN2 / 0.25;
    const horas = (t) => { const [hh, mm] = String(t || "0:0").split(":").map(Number); let v = hh + mm / 60; if (v < 6) v += 24; return v; };
    const enCuerpo = (t) => tomas.reduce((acc, tm) => {
      const dt = t - horas(tm.hora), ke = Math.LN2 / vida, dosis = (bebidas[tm.bebida] || bebidas[0]).mg;
      return dt <= 0 ? acc : acc + dosis * (ka / (ka - ke)) * (Math.exp(-ke * dt) - Math.exp(-ka * dt));
    }, 0);
    const fig = h("div", { class: "kg kg-calc" }, el);
    let lista = null;
    if (!o.estatico) {
      const ctr = h("div", { class: "kg-controls" }, fig);
      h("span", { class: "kg-etq", text: "Vida media de la cafeína:" }, ctr);
      chips(ctr, vidas.map((v) => [v, (v === vida ? "Típica · " : v < vida ? "Corta · " : "Larga · ") + num(v, decs([v])) + " h"]), vida, (v) => { vida = v; pintar(); }, "Vida media");
      lista = h("div", { class: "kg-tomas" }, fig);
      const pieL = h("div", { class: "kg-tomas-pie" }, fig);
      const mas = h("button", { type: "button", class: "kg-chip", text: "+ Añadir otra" }, pieL);
      mas.addEventListener("click", () => { if (tomas.length < 6) { tomas.push({ hora: "12:00", bebida: 0 }); filas(); pintar(); } });
      const ld = h("label", { class: "kg-dormir", text: "Me acuesto a las " }, pieL);
      const inD = h("input", { type: "time", value: dormir }, ld);
      inD.addEventListener("input", () => { dormir = inD.value || dormir; pintar(); });
    }
    function filas() {
      if (!lista) return;
      lista.innerHTML = "";
      tomas.forEach((tm, i) => {
        const f = h("div", { class: "kg-toma" }, lista);
        const it = h("input", { type: "time", value: tm.hora, "aria-label": "Hora de la toma " + (i + 1) }, f);
        it.addEventListener("input", () => { tm.hora = it.value || tm.hora; pintar(); });
        const sel = h("select", { "aria-label": "Bebida de la toma " + (i + 1) }, f);
        bebidas.forEach((b, k) => { const op = h("option", { value: k, text: `${b.nombre} (${num(b.mg)} mg)` }, sel); if (k === tm.bebida) op.selected = true; });
        sel.addEventListener("change", () => { tm.bebida = +sel.value; pintar(); });
        const q = h("button", { type: "button", class: "kg-quitar", "aria-label": "Quitar la toma " + (i + 1), text: "×" }, f);
        q.addEventListener("click", () => { tomas.splice(i, 1); filas(); pintar(); });
      });
    }
    const res = h("p", { class: "kg-resumen", "aria-live": "polite" }, fig);
    const plot = h("div", { class: "kg-plot" }, fig);
    const tip = o.estatico ? null : tooltip(plot);
    pieDatos(fig, D);
    let ancho = 0;
    function pintar() { if (ancho) draw(ancho); }
    function draw(W) {
      ancho = W;
      plot.querySelectorAll("svg").forEach((x) => x.remove());
      const fs = o.estatico ? 13 : W < 420 ? 11 : 12;
      const H = o.estatico ? 280 : Math.round(Math.max(230, Math.min(300, W * 0.52)));
      const pts = [];
      for (let t = 6; t <= 30.001; t += 0.1) pts.push([t, enCuerpo(t)]);
      const maxV = Math.max(40, ...pts.map((p) => p[1]));
      const sc = escala(0, maxV * 1.12, 4);
      const m = { t: 22, r: 14, b: 30, l: 50 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
      const X = (t) => m.l + ((t - 6) / 24) * iw, Y = (v) => m.t + ((sc.hi - v) / (sc.hi - sc.lo)) * ih;
      const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": "Cafeína en el cuerpo a lo largo del día" });
      plot.prepend(svg);
      sc.ticks.forEach((v) => {
        s("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), style: "stroke:var(--kg-grid)" }, svg);
        txt(svg, m.l - 8, Y(v), num(v) + " mg", { size: fs - 1, anchor: "end", base: "middle" });
      });
      for (let t = 6; t <= 30; t += W < 420 ? 6 : 3) txt(svg, X(t), H - 10, hora(t * 60), { size: fs - 1, anchor: "middle" });
      txt(svg, 0, 12, "Cafeína en el cuerpo", { size: fs - 0.5, weight: 600 });
      let d = "";
      pts.forEach(([t, v], i) => { d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(v).toFixed(1); });
      s("path", { d: d + `L${X(30)} ${Y(0)}L${X(6)} ${Y(0)}Z`, style: "fill:var(--kg-a);opacity:.16" }, svg);
      s("path", { d, style: "fill:none;stroke:var(--kg-a);stroke-width:2.5;stroke-linejoin:round" }, svg);
      tomas.forEach((tm) => {
        const x = X(horas(tm.hora));
        s("path", { d: `M${x - 6} ${Y(0) + 1}L${x + 6} ${Y(0) + 1}L${x} ${Y(0) - 9}Z`, style: "fill:var(--kg-ink)" }, svg);
        if (o.estatico) txt(svg, x + 8, Y(0) - 8, (bebidas[tm.bebida] || bebidas[0]).nombre + " " + hora(horas(tm.hora) * 60), { size: fs - 1, color: "var(--kg-ink)" });
      });
      const tD = horas(dormir), vD = enCuerpo(tD), xD = X(tD);
      s("line", { x1: xD, x2: xD, y1: m.t, y2: m.t + ih, style: "stroke:var(--kg-b);stroke-width:2;stroke-dasharray:5 4" }, svg);
      s("circle", { cx: xD, cy: Y(vD), r: 5.5, style: "fill:var(--kg-b);stroke:var(--kg-surface);stroke-width:2" }, svg);
      const izq = xD > m.l + iw * 0.62;
      txt(svg, xD + (izq ? -10 : 10), m.t + 4, "A dormir: " + num(Math.round(vD)) + " mg", { size: fs, anchor: izq ? "end" : "start", color: "var(--kg-ink)", weight: 700, base: "hanging" });
      const ref = bebidas[0];
      res.innerHTML = `Al acostarte (${hora(tD * 60)}) quedarían unos <b>${num(Math.round(vD))} mg</b> de cafeína en tu cuerpo, `
        + `${vD < ref.mg * 0.1 ? "casi nada" : "el " + num(Math.round((vD / ref.mg) * 100)) + " % de lo que lleva un " + escHtml(ref.nombre.toLowerCase())}, con una vida media de ${num(vida, decs([vida]))} horas.`;
      if (tip) {
        const cross = s("line", { y1: m.t, y2: m.t + ih, style: "stroke:var(--kg-ink);stroke-width:1;opacity:0" }, svg);
        const hit = s("rect", { x: m.l, y: m.t, width: iw, height: ih, style: "fill:transparent;cursor:crosshair" }, svg);
        const move = (ev) => {
          const t = 6 + Math.max(0, Math.min(24, ((pointer(svg, ev).x - m.l) / iw) * 24));
          const x = X(t);
          cross.setAttribute("x1", x); cross.setAttribute("x2", x); cross.style.opacity = 0.45;
          tip.show(x, Y(enCuerpo(t)), `<b>${hora(t * 60)}</b><br>${num(Math.round(enCuerpo(t)))} mg de cafeína`);
        };
        hit.addEventListener("pointermove", move); hit.addEventListener("pointerdown", move);
        hit.addEventListener("pointerleave", () => { tip.hide(); cross.style.opacity = 0; });
      }
    }
    filas();
    responsive(plot, draw, o.estatico ? o.ancho || 560 : 0);
    if (!o.estatico) tabla(fig, ["Bebida", "Cafeína"], bebidas.map((b) => [b.nombre, num(b.mg) + " mg"]), "Ver la cafeína de cada bebida");
  }

  /* =====================================================================
   * Ilustraciones (cabecera de cada número)
   * ===================================================================== */
  function rng(seed) { let x = seed >>> 0; return () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296); }

  // n.º 2 · el sol como reloj, escondiéndose a las seis
  function KG_ilusSol(el, o) {
    const W = 1200, H = 600;
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": o.alt || "Ilustración: un sol con esfera de reloj que se esconde tras unas colinas; la aguja de la hora apunta a las seis", style: "display:block;width:100%;height:auto" }, el);
    const df = s("defs", {}, svg);
    const gr = s("linearGradient", { id: "kgCielo", x1: 0, y1: 0, x2: 0, y2: 1 }, df);
    [["0", "#0E2A2A"], ["0.55", "#2E5A4F"], ["0.82", "#C9A366"], ["1", "#EBCB8F"]].forEach(([of, c]) => s("stop", { offset: of, "stop-color": c }, gr));
    const glow = s("radialGradient", { id: "kgGlow", cx: 0.5, cy: 0.5, r: 0.5 }, df);
    s("stop", { offset: "0", "stop-color": "#F6DFA6", "stop-opacity": 0.75 }, glow);
    s("stop", { offset: "1", "stop-color": "#F6DFA6", "stop-opacity": 0 }, glow);
    s("rect", { width: W, height: H, fill: "url(#kgCielo)" }, svg);
    const r = rng(7);
    for (let i = 0; i < 46; i++) { const x = r() * W, y = r() * H * 0.42; s("circle", { cx: x, cy: y, r: 0.8 + r() * 1.8, fill: "#FAF7EF", opacity: 0.25 + r() * 0.6 }, svg); }
    const cx = 640, cy = 420, R = 132;
    s("circle", { cx, cy, r: 300, fill: "url(#kgGlow)" }, svg);
    s("circle", { cx, cy, r: R, fill: "#E9C27A" }, svg);
    s("circle", { cx, cy, r: R - 14, fill: "none", stroke: "#FAF7EF", "stroke-width": 2, opacity: 0.85 }, svg);
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * 2 * Math.PI - Math.PI / 2, r1 = R - 26, r2 = R - (k % 3 === 0 ? 46 : 36);
      s("line", { x1: cx + r1 * Math.cos(a), y1: cy + r1 * Math.sin(a), x2: cx + r2 * Math.cos(a), y2: cy + r2 * Math.sin(a), stroke: "#0E2A2A", "stroke-width": k % 3 === 0 ? 5 : 3, "stroke-linecap": "round", opacity: 0.8 }, svg);
    }
    // 18:00 → minutero arriba, horaria abajo (se esconde tras la colina)
    s("line", { x1: cx, y1: cy, x2: cx, y2: cy - 92, stroke: "#0E2A2A", "stroke-width": 6, "stroke-linecap": "round" }, svg);
    s("line", { x1: cx, y1: cy, x2: cx, y2: cy + 66, stroke: "#0E2A2A", "stroke-width": 9, "stroke-linecap": "round" }, svg);
    s("circle", { cx, cy, r: 9, fill: "#0E2A2A" }, svg);
    // colinas
    s("path", { d: `M0 470 C 180 410, 330 440, 470 452 S 760 500, 900 452 S 1110 400, 1200 430 V600 H0Z`, fill: "#8FA89A" }, svg);
    s("path", { d: `M0 520 C 200 470, 380 500, 560 492 S 880 470, 1040 510 S 1160 540, 1200 520 V600 H0Z`, fill: "#3F6B5E" }, svg);
    s("path", { d: `M0 560 C 260 532, 520 556, 760 546 S 1080 530, 1200 552 V600 H0Z`, fill: "#0E2A2A" }, svg);
    // ventanas encendidas en una casita
    const hx = 930, hy = 470;
    s("path", { d: `M${hx} ${hy + 40} V${hy} L${hx + 32} ${hy - 24} L${hx + 64} ${hy} V${hy + 40} Z`, fill: "#0E2A2A" }, svg);
    s("rect", { x: hx + 12, y: hy + 6, width: 14, height: 14, rx: 2, fill: "#F2D08E" }, svg);
    s("rect", { x: hx + 38, y: hy + 6, width: 14, height: 14, rx: 2, fill: "#F2D08E" }, svg);
  }

  // n.º 3 · anillos de cinco: la PCR es un pentámero (cinco piezas iguales en anillo)
  function pentamero(parent, cx, cy, R, rot, color, op, borde) {
    const g = s("g", { opacity: op }, parent);
    for (let k = 0; k < 5; k++) {
      const a = rot + (k / 5) * 2 * Math.PI;
      s("circle", { cx: cx + R * Math.cos(a), cy: cy + R * Math.sin(a), r: R * 0.62, fill: color, stroke: borde || "none", "stroke-width": borde ? 3 : 0 }, g);
    }
    return g;
  }
  function KG_ilusPCR(el, o) {
    const W = 1200, H = 600;
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": o.alt || "Ilustración: anillos de cinco piezas, la forma de la proteína C reactiva, flotando sobre un fondo crema", style: "display:block;width:100%;height:auto" }, el);
    s("rect", { width: W, height: H, fill: "#F3ECDF" }, svg);
    // corrientes suaves
    for (let k = 0; k < 6; k++) {
      const y = 80 + k * 95;
      s("path", { d: `M-20 ${y} C 300 ${y - 40}, 600 ${y + 50}, 1220 ${y - 10}`, fill: "none", stroke: "#8FA89A", "stroke-width": 2, opacity: 0.35 }, svg);
    }
    const r = rng(23), colores = ["#0E2A2A", "#8FA89A", "#C9A366", "#3F6B5E"];
    for (let i = 0; i < 34; i++) {
      const x = r() * W, y = r() * H, R = 10 + r() * 26;
      if (Math.hypot(x - 600, y - 300) < 190) continue;
      pentamero(svg, x, y, R, r() * 6.28, colores[Math.floor(r() * colores.length)], 0.35 + r() * 0.5);
    }
    s("circle", { cx: 600, cy: 300, r: 150, fill: "#FAF7EF", opacity: 0.9 }, svg);
    pentamero(svg, 600, 300, 74, -Math.PI / 2, "#C9A366", 1, "#0E2A2A");
    s("circle", { cx: 600, cy: 300, r: 16, fill: "#0E2A2A" }, svg);
  }

  // n.º 4 · un árbol hecho de barras, con una guirnalda que es una línea de datos
  function KG_ilusNavidad(el, o) {
    const W = 1200, H = 600;
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": o.alt || "Ilustración: un árbol de Navidad hecho con barras de gráfico y una guirnalda dorada que es una línea con puntos de datos", style: "display:block;width:100%;height:auto" }, el);
    s("rect", { width: W, height: H, fill: "#0E2A2A" }, svg);
    const r = rng(11);
    for (let i = 0; i < 90; i++) s("circle", { cx: r() * W, cy: r() * H, r: 1 + r() * 2.6, fill: "#FAF7EF", opacity: 0.15 + r() * 0.5 }, svg);
    const cx = 600, base = 520, n = 8, alto = 46, gapB = 8;
    const verdes = ["#8FA89A", "#7E9C8D", "#6F9182", "#5F8576", "#4F796B", "#406E60", "#326255", "#26574B"];
    const puntos = [];
    for (let i = 0; i < n; i++) {
      const w = 90 + (n - 1 - i) * 62, y = base - (i + 1) * (alto + gapB);
      s("rect", { x: cx - w / 2, y, width: w, height: alto, rx: alto / 2, fill: verdes[n - 1 - i] }, svg);
      puntos.push([cx + (i % 2 ? -1 : 1) * (w / 2 - 26), y + alto / 2]);
    }
    s("rect", { x: cx - 26, y: base - 4, width: 52, height: 40, rx: 8, fill: "#C9A366", opacity: 0.85 }, svg);
    s("line", { x1: 300, x2: 900, y1: base + 36, y2: base + 36, stroke: "#C9A366", "stroke-width": 2, opacity: 0.6 }, svg);
    let d = "";
    puntos.forEach(([x, y], i) => { d += (i ? "L" : "M") + x + " " + y; });
    s("path", { d, fill: "none", stroke: "#E9C27A", "stroke-width": 4, "stroke-linejoin": "round" }, svg);
    puntos.forEach(([x, y]) => { s("circle", { cx: x, cy: y, r: 11, fill: "#E9C27A", stroke: "#0E2A2A", "stroke-width": 4 }, svg); });
    // estrella
    const sy = base - n * (alto + gapB) - 40;
    let st = "";
    for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? 16 : 38; st += (k ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (sy + rr * Math.sin(a)).toFixed(1); }
    s("path", { d: st + "Z", fill: "#E9C27A" }, svg);
  }

  const MAPA = { sol: KG_sol, pcrCurso: KG_pcrCurso, riesgo: KG_riesgo, memoria: KG_memoria, mito: KG_mito, jetlag: KG_jetlag,
    barras: KG_barras, barrasH: KG_barrasH, lineas: KG_lineas, personas: KG_personas, rangoProb: KG_rangoProb, sombra: KG_sombra, cafeina: KG_cafeina,
    ilusSol: KG_ilusSol, ilusPCR: KG_ilusPCR, ilusNavidad: KG_ilusNavidad };
  window.KG = {
    pinta(el, nombre, o) { css(); MAPA[nombre](el, o || {}); },
    todos(raiz) { css(); (raiz || document).querySelectorAll("[data-kg]").forEach((el) => { if (!el.dataset.kgHecho) { el.dataset.kgHecho = 1; MAPA[el.dataset.kg](el, JSON.parse(el.dataset.kgOpciones || "{}")); } }); },
    datosSol: datosSol,
  };
})();
