// disenos_horario.mjs — avisos del horario especial de fin de año (pedido de Francisco, 21-12-2026)
//   jue 24-dic: cierre 18:00 · vie 25-dic: cerrado · sáb 26-dic: horario normal (9:00–15:30)
//   jue 31-dic: cierre 18:00 · vie 01-ene: cerrado · sáb 02-ene: horario normal (9:00–15:30)
// Cada diseño sirve para post (1080×1350) y para historia (1080×1920): el formato sale de p.h.
// HCAL calendario · HHOY "hoy cerramos a las 18:00" · HCER "hoy cerrados" · HVOL "volvimos"
import { page, sqFlag } from "./disenos.mjs";
import { luces, copos, confeti, copas, arbol, regalo, CSS_NAV } from "./disenos_navidad.mjs";

export const DIAS_NAV = [
  { dia: "Jueves 24 de diciembre", hora: "9:00 a 18:00", tipo: "corto", nota: "cerramos antes" },
  { dia: "Viernes 25 de diciembre", hora: "Cerrado", tipo: "cerrado", nota: "Navidad" },
  { dia: "Sábado 26 de diciembre", hora: "9:00 a 15:30", tipo: "normal", nota: "horario normal" },
];
export const DIAS_ANO = [
  { dia: "Jueves 31 de diciembre", hora: "9:00 a 18:00", tipo: "corto", nota: "cerramos antes" },
  { dia: "Viernes 1 de enero", hora: "Cerrado", tipo: "cerrado", nota: "Año Nuevo" },
  { dia: "Sábado 2 de enero", hora: "9:00 a 15:30", tipo: "normal", nota: "horario normal" },
];
const COL = { corto: "#DEA503", cerrado: "#E0302B", normal: "#00913E" };

const CSS = `${CSS_NAV}
.wrap{position:absolute;left:70px;right:70px;display:flex;flex-direction:column}
.lg{height:64px;align-self:flex-start}
.kick{display:inline-block;align-self:flex-start;background:#E0302B;color:#fff;border-radius:999px;padding:12px 28px;font-size:30px;font-weight:700;letter-spacing:.5px}
.h1{font-size:96px;line-height:1.02;letter-spacing:-1px;text-shadow:0 4px 18px rgba(0,30,10,.45)}
.sub{font-size:36px;line-height:1.3;opacity:.92}
.cal{background:#fff;border-radius:36px;color:#1F2A22;padding:10px 36px;box-shadow:0 30px 60px rgba(0,30,10,.35)}
.d{display:flex;align-items:center;gap:22px;padding:24px 0;border-bottom:2px solid #EEF3EC}.d:last-child{border:0}
.dot{width:22px;height:22px;border-radius:50%;flex:none}
.d .n{flex:1;font-size:34px;font-weight:700}.d .n small{display:block;font-size:24px;font-weight:600;color:#6b776f;margin-top:4px}
.tag{font-size:34px;font-weight:800;padding:10px 22px;border-radius:16px;white-space:nowrap}
.pie{font-size:25px;line-height:1.4;opacity:.85;text-align:center}
.pill2{align-self:center;background:#fff;color:#0E5A2C;border-radius:999px;padding:16px 40px;font-size:32px;font-weight:800;box-shadow:0 10px 24px rgba(0,30,10,.3)}
.big{font-family:Comfortaa;font-weight:700;font-size:250px;line-height:1;letter-spacing:-6px;color:#FCE27A;text-shadow:0 10px 30px rgba(0,0,0,.35)}`;

const fila = (r) => `<div class="d"><div class="dot" style="background:${COL[r.tipo]}"></div>
<div class="n">${r.dia}<small>${r.nota}</small></div><div class="tag" style="color:${COL[r.tipo]};background:${COL[r.tipo]}1A">${r.hora}</div></div>`;
const calendario = (rows) => `<div class="cal">${rows.map(fila).join("")}</div>`;
const st = (h) => h > 1400;
const fondo = (tema, h) => tema === "ano"
  ? `<div class="noche"></div>${confeti(st(h) ? 26 : 18, 13, h)}`
  : `<div class="noche"></div>${luces(st(h) ? 150 : -10)}${copos([[900, st(h) ? 300 : 120, 56, .5], [60, h - (st(h) ? 330 : 120), 50, .45]])}`;
const logoH = (h, col = "blanco") => `<img style="position:absolute;left:70px;top:${st(h) ? 250 : 80}px;height:64px" src="assets/logos/tipo_${col}.png">`;
// columna centrada en la zona útil (historias: entre y≈340 y y≈1650; posts: bajo el logo)
const marco = (h, gap, inner, extra = "") => `<div class="wrap" style="top:${st(h) ? 340 : 170}px;bottom:${st(h) ? 270 : 60}px;justify-content:center;gap:${gap}px;${extra}">${inner}</div>`;
const caja = (w, hh, svg) => `<div style="position:relative;width:${w}px;height:${hh}px;align-self:center">${svg}</div>`;
const pieTxt = "Lo que llegue después del cierre se procesa el siguiente día hábil.";
const cta = (t = "Envía con tiempo en superenvios.app") => `<div class="pill2">${t}</div>`;

// HCAL · calendario de los 3 días (p = { h, tema: "nav"|"ano", kick, tit, sub })
export const HCAL = (p) => { const rows = p.tema === "ano" ? DIAS_ANO : DIAS_NAV, h = p.h, s = st(h);
  return page(1080, h, CSS, `${fondo(p.tema, h)}${logoH(h)}${marco(h, s ? 38 : 24, `
<div class="kick">${p.kick}</div>
<div class="h1" style="font-size:${s ? 100 : 80}px">${p.tit}</div>
${p.sub ? `<div class="sub" style="font-size:${s ? 38 : 32}px">${p.sub}</div>` : ""}
${calendario(rows)}
<div class="pie">${pieTxt}</div>${cta()}`)}`); };

// HHOY · el mismo día del cierre anticipado (p = { h, tema, fecha: "jueves 24", manana: "viernes 25", vuelve: "sábado 26", motivo })
export const HHOY = (p) => { const h = p.h, s = st(h);
  return page(1080, h, CSS, `<div style="position:absolute;inset:0;background:radial-gradient(1000px 900px at 50% 30%,#ef4a43 0%,#E0302B 50%,#a91d19 100%)"></div>
${p.tema === "ano" ? confeti(s ? 26 : 18, 21, h) : copos([[880, s ? 300 : 120, 70, .5], [70, s ? 1560 : 1220, 56, .4]])}${logoH(h)}
${marco(h, s ? 30 : 16, `
<div class="sub" style="font-size:${s ? 46 : 40}px;font-weight:700">Hoy ${p.fecha} cerramos a las</div>
<div class="big" style="font-size:${s ? 290 : 220}px">18:00</div>
<div class="sub" style="font-size:${s ? 40 : 34}px">Si necesitas enviar, <b>hazlo antes</b></div>
<div class="cal" style="align-self:stretch;text-align:left;margin-top:${s ? 20 : 8}px">
<div class="d"><div class="dot" style="background:#E0302B"></div><div class="n">Mañana ${p.manana}<small>${p.motivo}</small></div><div class="tag" style="color:#E0302B;background:#E0302B1A">Cerrado</div></div>
<div class="d"><div class="dot" style="background:#00913E"></div><div class="n">Volvemos el ${p.vuelve}<small>horario normal</small></div><div class="tag" style="color:#00913E;background:#00913E1A">9:00 a 15:30</div></div></div>
<div class="pie">${pieTxt}</div>${cta("Envía antes de las 18:00 en superenvios.app")}`, "align-items:center;text-align:center")}`); };

// HCER · día cerrado (p = { h, tema, saludo: "¡Feliz Navidad!", vuelve: "mañana sábado 26" })
export const HCER = (p) => { const h = p.h, s = st(h), ano = p.tema === "ano", col = ano ? "#fff" : "#0E5A2C";
  return page(1080, h, CSS, `${ano ? `<div class="noche"></div>${confeti(s ? 30 : 22, 5, h)}` : `<div style="position:absolute;inset:0;background:#FFF9EC"></div>`}${logoH(h, ano ? "blanco" : "verde")}
${marco(h, s ? 30 : 18, `
<div class="h1" style="font-size:${s ? 112 : 96}px;color:${ano ? "#FCE27A" : "#E0302B"};text-shadow:none">${p.saludo}</div>
<div class="sub" style="font-size:${s ? 46 : 40}px;font-weight:700">Hoy estamos cerrados</div>
${ano ? caja(s ? 420 : 340, s ? 340 : 272, copas(0, 0, s ? 420 : 340)) : caja(s ? 380 : 290, s ? 475 : 362, arbol(0, 0, s ? 380 : 290))}
<div class="sub" style="font-size:${s ? 42 : 36}px">Volvemos ${p.vuelve}<br><b style="color:${ano ? "#FCE27A" : "#00913E"}">de 9:00 a 15:30</b></div>
<div class="pie" style="font-size:24px">Lo que nos envíes hoy se procesa ${p.vuelve.replace("mañana ", "el ")} desde las 9:00.</div>`, `align-items:center;text-align:center;color:${col}`)}`); };

// HVOL · volvimos (p = { h, tema, tit, sub })
export const HVOL = (p) => { const h = p.h, s = st(h);
  return page(1080, h, CSS, `${fondo(p.tema, h)}${logoH(h)}${marco(h, s ? 36 : 24, `
<div class="kick" style="background:#00913E">Abiertos</div>
<div class="h1" style="font-size:${s ? 120 : 100}px">${p.tit}</div>
<div class="sub" style="font-size:${s ? 38 : 32}px">${p.sub}</div>
<div class="cal"><div class="d"><div class="dot" style="background:#00913E"></div><div class="n">Hoy sábado<small>horario normal</small></div><div class="tag" style="color:#00913E;background:#00913E1A">9:00 a 15:30</div></div>
<div class="d"><div class="dot" style="background:#00913E"></div><div class="n">Lunes a viernes<small>desde el lunes</small></div><div class="tag" style="color:#00913E;background:#00913E1A">9:00 a 18:45</div></div></div>
${cta("Envía en superenvios.app")}`)}`); };
