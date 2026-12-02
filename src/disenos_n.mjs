// disenos_n.mjs — juego N (piloto, 02-12-2026): SET × VezMoney. Estructura de VezMoney (foto real de persona o destino, cifra grande,
// tabla de montos, chip "tasa de las HH") con el kit de SET (verdes, mostaza, Comfortaa, cruces 3D, botón rojo). Sin gráficos ni tasas al mayor.
// Basado en lo que más funcionó en Metricool (una idea visual + una cifra: cafecito, ruta, camisetas) y en lo que no (pantallas con mucho texto o datos).
// N01 "¡Mira la tasa!" (persona) · N02 Chile a Venezuela (Caracas) · N03 Chile a Perú (Lima) · N04 cafecito · N05 Chile a Colombia (Cartagena)
// N06 Perú → Venezuela (persona) · N07 familia · N08 Colombia → Venezuela (Bogotá en círculo) · N09 todas las rutas · N10 cierre del día · F7 feed
// Fotos: assets/fotos (Unsplash, créditos en assets/fotos/CREDITOS.txt).
import { ICONS } from "./icons.mjs";
import { page, sqFlag, CORR, rateTxt, recv, fmt, fechaCorta, diaNombre, cierre } from "./disenos.mjs";

const ico = (n, st) => `<div class="ico" style="${st}">${ICONS[n]}</div>`;
const plusses = (l) => l.map(([x, y, s, v = "plus", r = 0]) => ico(v, `left:${x}px;top:${y}px;width:${s}px;height:${s}px;transform:rotate(${r}deg)`)).join("");
const amtA = (c, n) => (c.simA ? `${c.simA} ${fmt(n)}` : `${fmt(n)} ${c.ua}`);
const foto = (f, pos = "center", st = "") => `<div class="foto" style="background-image:url(assets/fotos/${f}.jpg);background-position:${pos};${st}"></div>`;
const logo = (top = 240, col = "blanco") => `<img class="logo" style="top:${top}px" src="assets/logos/tipo_${col}.png">`;
const chip = (x, c, st = "") => `<div class="chip" style="${st}">${sqFlag(c.a, 46)}<span class="ar">→</span>${sqFlag(c.b, 46)}<span>Tasa de las ${x.hh}</span></div>`;
const cta = (top, t = "Envía en superenvios.app") => `<div class="cta" style="top:${top}px"><span class="pill">${t}</span></div>`;
const legal = (hh, col = "rgba(255,255,255,.75)") => `<div class="legal" style="color:${col}">Tasa referencial de las ${hh}; se actualiza cada hora. La final es la de superenvios.app al enviar. Comisión del servicio incluida en la tasa.</div>`;
// tabla de montos al estilo VezMoney: bandera + monto → bandera + lo que recibe
const tabla = (c, r, st = "", montos = c.ej) => `<div class="card" style="${st}">${montos.map((n) => `<div class="row"><span>${sqFlag(c.a, 52)}${amtA(c, n)}</span><span class="ar">→</span><b>${recv(c, r, n)}</b></div>`).join("")}</div>`;
const tasaUno = (c, rs) => `1 ${c.ua} = ${rateTxt(rs)} ${c.ub}`;

const CSS = `.foto{position:absolute;left:0;right:0;top:0;bottom:0;background-size:cover;background-repeat:no-repeat}
.velo{position:absolute;left:0;right:0;bottom:0}
.logo{position:absolute;left:70px;height:64px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.25))}
.chip{display:inline-flex;align-items:center;gap:12px;background:#fff;color:#0E5A2C;border-radius:999px;padding:12px 26px 14px 14px;font-size:28px;box-shadow:0 10px 24px rgba(0,30,10,.25)}
.chip .ar,.row .ar{color:#00913E;font-size:.9em}
.tit{position:absolute;left:70px;right:70px;font-size:96px;line-height:1.04;letter-spacing:-1px;text-shadow:0 6px 24px rgba(0,30,10,.35)}
.hl{background:#00913E;padding:0 18px 6px;border-radius:16px;-webkit-box-decoration-break:clone;box-decoration-break:clone;text-shadow:none}
.mo{color:#FCE27A}
.card{position:absolute;left:70px;right:70px;background:#fff;border-radius:36px;color:#1F2A22;padding:22px 40px;box-shadow:0 30px 60px rgba(0,30,10,.35)}
.row{display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:38px;padding:22px 0;border-bottom:2px solid #EEF3EC}.row:last-child{border:0}
.row span{display:flex;align-items:center;gap:16px}.row b{color:#00913E;font-size:40px}
.uno{position:absolute;left:0;right:0;text-align:center;font-size:34px;color:#fff}
.big{font-size:170px;line-height:.95;letter-spacing:-4px}
.cta{position:absolute;left:0;right:0;text-align:center}
.legal{position:absolute;left:110px;right:110px;bottom:160px;text-align:center;font-size:22px;font-weight:600;line-height:1.35}
.burbuja{position:absolute;background:#DEA503;color:#0E5A2C;font-size:40px;padding:14px 30px 18px;border-radius:22px;transform:rotate(-6deg);box-shadow:0 12px 26px rgba(0,0,0,.25)}`;

// N01 · persona mirando el celular + "¡Mira la tasa!"
export const N01 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1920, CSS, `${foto("mujer_celular", "50% 30%")}
<div class="velo" style="height:1100px;background:linear-gradient(180deg,rgba(14,90,44,0) 0%,rgba(14,90,44,.92) 42%,#0E5A2C 100%)"></div>
${logo()}<div class="burbuja" style="right:70px;top:250px">¡Mira la tasa!</div>
${plusses([[880, 640, 120, "plusW", 12]])}
<div style="position:absolute;left:70px;top:960px">${chip(x, c)}</div>
<div style="position:absolute;left:70px;top:1050px"><div class="big num">${rateTxt(x.Rs.CLVE)}<span style="font-size:70px"> Bs</span></div>
<div style="font-size:36px;margin-top:18px">por cada 1 CLP · Chile → Venezuela</div>
<div style="font-size:40px;margin-top:26px">Si envías <b class="mo">${amtA(c, 100000)}</b>, recibe <b class="mo">${recv(c, r, 100000)}</b></div></div>
${cta(1470)}${legal(x.hh)}`); };

// N02 · destino: Caracas (foto arriba, tabla de montos)
export const N02 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1920, CSS, `<div style="position:absolute;inset:0;background:#0E5A2C"></div>
${foto("caracas", "50% 60%", "bottom:auto;height:1120px")}
<div class="velo" style="top:560px;height:580px;background:linear-gradient(180deg,rgba(14,90,44,0),#0E5A2C)"></div>
${logo()}<div style="position:absolute;right:70px;top:240px">${chip(x, c)}</div>
<div class="tit" style="top:700px">Chile a <span class="hl">Venezuela</span></div>
${tabla(c, r, "top:930px")}
<div class="uno" style="top:1350px">${tasaUno(c, x.Rs.CLVE)}</div>
${plusses([[60, 1400, 90, "plusW", -10]])}${cta(1450)}${legal(x.hh)}`); };

// N03 · destino: Lima (Chile → Perú)
export const N03 = (x) => { const c = CORR.CLPE, r = x.R.CLPE; return page(1080, 1920, CSS, `<div style="position:absolute;inset:0;background:#187D41"></div>
${foto("lima", "50% 30%", "bottom:auto;height:1080px")}
<div class="velo" style="top:520px;height:580px;background:linear-gradient(180deg,rgba(24,125,65,0),#187D41)"></div>
${logo()}<div style="position:absolute;right:70px;top:240px">${chip(x, c)}</div>
<div class="tit" style="top:680px">Chile a <span class="hl" style="background:#D91023">Perú</span></div>
${tabla(c, r, "top:910px")}
<div class="uno" style="top:1340px">${tasaUno(c, x.Rs.CLPE)} · 1.000 CLP = ${recv(c, r, 1000)}</div>
${cta(1450)}${legal(x.hh)}`); };

// N04 · cafecito (la idea que más rindió) con foto real
export const N04 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1920, CSS, `${foto("cafe", "50% 40%", "filter:sepia(.55) saturate(1.4) brightness(.8)")}
<div class="velo" style="top:0;height:640px;background:linear-gradient(180deg,rgba(40,22,10,.85),rgba(40,22,10,0))"></div>
${logo()}
<div class="tit" style="top:360px;font-size:84px">Un cafecito y la <span class="mo">tasa del día</span></div>
<div class="card" style="top:1060px;text-align:center;padding:40px">
<div style="display:flex;justify-content:center;margin-bottom:10px">${chip(x, c, "box-shadow:none;background:#F1F8EE")}</div>
<div class="num" style="font-size:120px;color:#00913E;line-height:1.05">${rateTxt(x.Rs.CLVE)} <span style="font-size:52px">Bs</span></div>
<div style="font-size:34px;color:#5c6a60">${amtA(c, 50000)} → <b style="color:#0E5A2C">${recv(c, r, 50000)}</b></div></div>
${plusses([[870, 980, 110, "plusW", 10]])}${cta(1470)}${legal(x.hh)}`); };

// N05 · destino: Cartagena (Chile → Colombia)
export const N05 = (x) => { const c = CORR.CLCO, r = x.R.CLCO; return page(1080, 1920, CSS, `<div style="position:absolute;inset:0;background:#0E5A2C"></div>
${foto("cartagena", "50% 50%", "bottom:auto;height:1100px")}
<div class="velo" style="top:540px;height:580px;background:linear-gradient(180deg,rgba(14,90,44,0),#0E5A2C)"></div>
${logo()}<div style="position:absolute;right:70px;top:240px">${chip(x, c)}</div>
<div class="tit" style="top:690px">Chile a <span class="hl" style="background:#DEA503;color:#0E5A2C">Colombia</span></div>
${tabla(c, r, "top:920px")}
<div class="uno" style="top:1345px">${tasaUno(c, x.Rs.CLCO)}</div>
${cta(1450)}${legal(x.hh)}`); };

// N06 · persona: Perú → Venezuela
export const N06 = (x) => { const c = CORR.PEVE, r = x.R.PEVE; return page(1080, 1920, CSS, `${foto("hombre_celular", "45% 25%")}
<div class="velo" style="height:1080px;background:linear-gradient(180deg,rgba(14,90,44,0) 0%,rgba(14,90,44,.9) 40%,#0E5A2C 100%)"></div>
${logo()}<div class="burbuja" style="left:70px;top:340px;transform:rotate(4deg)">De Perú a Venezuela</div>
<div style="position:absolute;left:70px;top:990px">${chip(x, c)}</div>
<div style="position:absolute;left:70px;right:70px;top:1080px"><div style="font-size:44px">1 PEN =</div><div class="big num" style="font-size:150px">${rateTxt(x.Rs.PEVE)}<span style="font-size:64px"> Bs</span></div>
<div style="font-size:40px;margin-top:22px">Con <b class="mo">${amtA(c, 100)}</b> tu familia recibe <b class="mo">${recv(c, r, 100)}</b></div></div>
${cta(1470)}${legal(x.hh)}`); };

// N07 · familia: lo que envías llega a casa
export const N07 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1920, CSS, `<div style="position:absolute;inset:0;background:#FFF9EC"></div>
<div style="position:absolute;left:60px;right:60px;top:300px;height:820px;border-radius:44px;overflow:hidden;box-shadow:0 30px 60px rgba(0,30,10,.25)">${foto("familia", "50% 35%")}</div>
${logo(200, "verde")}${plusses([[860, 230, 120, "plus", 10], [40, 1060, 90, "plusL", -8]])}
<div class="tit" style="top:1150px;color:#0E5A2C;font-size:76px;text-shadow:none">Lo que envías, <span style="color:#00913E">llega a casa</span></div>
<div style="position:absolute;left:70px;right:70px;top:1340px;display:flex;align-items:center;justify-content:space-between;background:#0E5A2C;border-radius:30px;padding:26px 36px">
<div style="font-size:30px;line-height:1.3">Envías ${amtA(c, 100000)}<br><span style="opacity:.8">tasa de las ${x.hh}: ${rateTxt(x.Rs.CLVE)}</span></div><div class="num" style="font-size:52px;color:#FCE27A">${recv(c, r, 100000)}</div></div>
${cta(1500)}${legal(x.hh, "#5c6a60")}`); };

// N08 · Colombia → Venezuela, Bogotá en círculo
export const N08 = (x) => { const c = CORR.COVE, r = x.R.COVE; return page(1080, 1920, CSS, `<div style="position:absolute;inset:0;background:radial-gradient(900px 900px at 50% 30%,#2F8F48,#0E5A2C)"></div>
${logo()}
<div style="position:absolute;left:290px;top:340px;width:500px;height:500px;border-radius:50%;overflow:hidden;border:10px solid #fff;box-shadow:0 30px 60px rgba(0,0,0,.35)">${foto("bogota", "50% 60%")}</div>
${plusses([[160, 360, 110, "plusW", -10], [820, 720, 90, "plusL", 12]])}
<div style="position:absolute;left:0;right:0;top:880px;text-align:center">${chip(x, c)}</div>
<div class="tit" style="top:960px;text-align:center;font-size:72px">Colombia a <span class="hl" style="background:#DEA503;color:#0E5A2C">Venezuela</span></div>
${tabla(c, r, "top:1090px", [50000, 100000, 500000])}
${cta(1500)}${legal(x.hh)}`); };

// N09 · todas las rutas, con foto chica de cada destino (estilo VezMoney D)
export const N09 = (x) => { const rutas = [["CLVE", "caracas", "50% 60%"], ["CLPE", "lima", "50% 30%"], ["CLCO", "cartagena", "50% 50%"], ["PEVE", "hombre_celular", "45% 25%"], ["COVE", "bogota", "50% 60%"]];
  return page(1080, 1920, CSS, `<div style="position:absolute;inset:0;background:#0E5A2C"></div>${logo()}
<div class="tit" style="top:340px;font-size:84px">Las tasas <span class="mo">de hoy</span></div>
<div style="position:absolute;left:70px;top:470px;font-size:32px;opacity:.85">${diaNombre(x.d)} ${fechaCorta(x.d)} · tasa de las ${x.hh}</div>
${rutas.map(([k, f, pos], i) => { const c = CORR[k]; return `<div style="position:absolute;left:70px;right:70px;top:${560 + i * 196}px;height:172px;background:#fff;border-radius:30px;display:flex;align-items:center;gap:26px;padding:0 30px 0 18px;color:#1F2A22;box-shadow:0 14px 30px rgba(0,30,10,.3)">
<div style="position:relative;width:136px;height:136px;border-radius:24px;overflow:hidden;flex:none">${foto(f, pos)}</div>
<div style="flex:1"><div style="display:flex;align-items:center;gap:10px;font-size:30px;color:#5c6a60">${sqFlag(c.a, 40)}→${sqFlag(c.b, 40)} ${c.an} → ${c.bn}</div>
<div class="num" style="font-size:52px;color:#00913E;margin-top:6px">${rateTxt(x.Rs[k])} <span style="font-size:30px">${c.ub}</span></div></div>
<div style="font-size:24px;color:#5c6a60;text-align:right">por<br>1 ${c.ua}</div></div>`; }).join("")}
${cta(1560)}${legal(x.hh)}`); };

// N10 · cierre del día (persona sonriendo)
export const N10 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1920, CSS, `${foto("mujer_sonrie", "50% 20%")}
<div class="velo" style="height:1050px;background:linear-gradient(180deg,rgba(14,90,44,0) 0%,rgba(14,90,44,.92) 42%,#0E5A2C 100%)"></div>
${logo()}<div class="burbuja" style="right:70px;top:250px;background:#E0302B;color:#fff">¡Todavía alcanzas!</div>
<div class="tit" style="top:1010px;font-size:78px">Hoy enviamos hasta las <span class="mo">${cierre(x.d)}</span></div>
<div class="card" style="top:1220px;display:flex;align-items:center;justify-content:space-between">
<div>${chip(x, c, "box-shadow:none;background:#F1F8EE")}<div style="font-size:30px;color:#5c6a60;margin-top:12px">${amtA(c, 100000)} → <b style="color:#0E5A2C">${recv(c, r, 100000)}</b></div></div>
<div class="num" style="font-size:76px;color:#00913E">${rateTxt(x.Rs.CLVE)}</div></div>
${cta(1470)}${legal(x.hh)}`); };

// F7 · feed (1080×1350): Caracas + tasa + tabla
export const F7 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1350, CSS + `.legal{bottom:40px}`, `<div style="position:absolute;inset:0;background:#0E5A2C"></div>
${foto("caracas", "50% 60%", "bottom:auto;height:640px")}
<div class="velo" style="top:300px;height:360px;background:linear-gradient(180deg,rgba(14,90,44,0),#0E5A2C)"></div>
<img class="logo" style="top:60px" src="assets/logos/tipo_blanco.png"><div style="position:absolute;right:60px;top:56px">${chip(x, c)}</div>
<div class="tit" style="top:420px;font-size:80px">Chile a <span class="hl">Venezuela</span></div>
<div style="position:absolute;left:70px;top:560px"><span class="num" style="font-size:110px">${rateTxt(x.Rs.CLVE)}</span><span style="font-size:44px"> Bs por 1 CLP</span></div>
${tabla(c, r, "top:730px;padding:10px 40px")}
${cta(1130)}${legal(x.hh)}`); };

export const STORIES_N = { N01, N02, N03, N04, N05, N06, N07, N08, N09, N10 };
export const FEEDS_N = { F7 };
