// disenos_navidad.mjs — temporada de Navidad (propuesta 03-12-2026): reemplaza 3 historias al día (la primera de la mañana,
// la del medio y la última) y el post del día. Dos variantes (A y B) que se alternan por día para no repetir.
// Kit SET (verdes, rojo, mostaza = colores navideños naturales) + adornos dibujados en SVG (sin emojis: en Linux no se ven).
// NVA1/NVB1 mañana (Chile → Venezuela) · NVA2/NVB2 mediodía (Chile → Colombia) · NVA3/NVB3 cierre (Chile → Venezuela) · NVF1 feed uno · NVF2 feed tres
import { ICONS } from "./icons.mjs";
import { page, sqFlag, CORR, rateTxt, recv, fmt, cierre } from "./disenos.mjs";

const ico = (n, st) => `<div class="ico" style="${st}">${ICONS[n]}</div>`;
const amtA = (c, n) => (c.simA ? `${c.simA} ${fmt(n)}` : `${fmt(n)} ${c.ua}`);
const cta = (top, t = "Envía en superenvios.app") => `<div style="position:absolute;left:0;right:0;top:${top}px;text-align:center"><span class="pill">${t}</span></div>`;
const legal = (hh, col = "rgba(255,255,255,.75)", bottom = 160) => `<div class="legal" style="color:${col};bottom:${bottom}px">Tasa referencial de las ${hh}; se actualiza cada hora. La final es la de superenvios.app al enviar. Comisión del servicio incluida en la tasa.</div>`;
const logo = (top = 240, col = "blanco", left = 70) => `<img style="position:absolute;left:${left}px;top:${top}px;height:64px" src="assets/logos/tipo_${col}.png">`;
const chip = (x, c) => `<div class="chip">${sqFlag(c.a, 44)}<span style="color:#00913E">→</span>${sqFlag(c.b, 44)}<span>Tasa de las ${x.hh}</span></div>`;
// días que faltan para Navidad (25-dic) según la fecha de publicación
const faltan = (d) => Math.round((Date.UTC(d.getUTCFullYear(), 11, 25) - Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())) / 86400000);

// ── adornos SVG ──
const copo = (x, y, s, o = 0.85) => `<svg style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;opacity:${o}" viewBox="-50 -50 100 100"><g stroke="#fff" stroke-width="6" stroke-linecap="round">${[0, 60, 120].map((r) => `<g transform="rotate(${r})"><line x1="0" y1="-44" x2="0" y2="44"/><line x1="0" y1="-30" x2="-12" y2="-40"/><line x1="0" y1="-30" x2="12" y2="-40"/><line x1="0" y1="30" x2="-12" y2="40"/><line x1="0" y1="30" x2="12" y2="40"/></g>`).join("")}</g></svg>`;
const copos = (l) => l.map(([x, y, s, o]) => copo(x, y, s, o)).join("");
const bola = (x, y, s, col, flag = "") => `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s * 1.12}px">
<div style="position:absolute;left:${s * 0.38}px;top:0;width:${s * 0.24}px;height:${s * 0.16}px;background:linear-gradient(#f5d36b,#b8860b);border-radius:6px"></div>
<div style="position:absolute;left:0;top:${s * 0.12}px;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.75) 0 8%,${col} 38%,rgba(0,0,0,.35) 100%),${col};box-shadow:0 18px 30px rgba(0,0,0,.3);overflow:hidden;display:flex;align-items:center;justify-content:center">${flag}</div></div>`;
const luces = (y, w = 1080) => { const cols = ["#E0302B", "#DEA503", "#fff", "#00913E", "#56CBFF"]; let p = "", b = ""; for (let i = 0; i <= 12; i++) { const x = (w / 12) * i, yy = y + (i % 2 ? 40 : 0); p += `${i ? "L" : "M"}${x},${yy} `; if (i) b += `<circle cx="${x - w / 24}" cy="${y + 26}" r="13" fill="${cols[i % 5]}" style="filter:drop-shadow(0 0 10px ${cols[i % 5]})"/>`; } return `<svg style="position:absolute;left:0;top:0" width="${w}" height="${y + 80}"><path d="${p}" fill="none" stroke="#0b3d1f" stroke-width="5"/>${b}</svg>`; };
const regalo = (x, y, w, h, col = "#E0302B", cinta = "#DEA503") => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px">
<div style="position:absolute;left:0;right:0;top:${h * 0.22}px;bottom:0;background:linear-gradient(135deg,${col},#a91d19);border-radius:18px;box-shadow:0 30px 50px rgba(0,0,0,.35)"></div>
<div style="position:absolute;left:-14px;right:-14px;top:${h * 0.14}px;height:${h * 0.16}px;background:linear-gradient(135deg,#f0443e,${col});border-radius:14px"></div>
<div style="position:absolute;left:${w / 2 - w * 0.07}px;width:${w * 0.14}px;top:${h * 0.14}px;bottom:0;background:${cinta}"></div>
<svg style="position:absolute;left:${w / 2 - 110}px;top:-${h * 0.02}px" width="220" height="${h * 0.2}" viewBox="0 0 220 120"><path d="M110 100 C40 120 0 40 50 20 C90 5 105 70 110 100 C115 70 130 5 170 20 C220 40 180 120 110 100Z" fill="${cinta}" stroke="#b8860b" stroke-width="4"/></svg></div>`;
const arbol = (x, y, w) => `<svg style="position:absolute;left:${x}px;top:${y}px" width="${w}" height="${w * 1.25}" viewBox="0 0 200 250">
<polygon points="100,18 30,110 170,110" fill="#187D41"/><polygon points="100,60 15,170 185,170" fill="#2F8F48"/><polygon points="100,110 0,235 200,235" fill="#00913E"/>
<rect x="85" y="232" width="30" height="18" fill="#7a4a1e"/><polygon points="100,0 108,18 128,18 112,30 118,50 100,38 82,50 88,30 72,18 92,18" fill="#DEA503"/>
<circle cx="70" cy="140" r="9" fill="#E0302B"/><circle cx="130" cy="150" r="9" fill="#DEA503"/><circle cx="100" cy="95" r="8" fill="#fff"/><circle cx="55" cy="205" r="10" fill="#DEA503"/><circle cx="150" cy="210" r="10" fill="#E0302B"/><circle cx="100" cy="190" r="9" fill="#fff"/></svg>`;
const gorro = (x, y, s, r = -18) => `<svg style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg)" width="${s}" height="${s * 0.8}" viewBox="0 0 200 160"><path d="M20 120 C40 40 120 10 175 60 C150 60 120 70 110 120Z" fill="#E0302B"/><circle cx="178" cy="62" r="20" fill="#fff"/><rect x="5" y="112" width="130" height="36" rx="18" fill="#fff"/></svg>`;

const CSS = `.chip{display:inline-flex;align-items:center;gap:12px;background:#fff;color:#0E5A2C;border-radius:999px;padding:12px 26px 14px 14px;font-size:28px;box-shadow:0 10px 24px rgba(0,30,10,.25)}
.legal{position:absolute;left:110px;right:110px;text-align:center;font-size:22px;font-weight:600;line-height:1.35}
.tit{position:absolute;left:70px;right:70px;font-size:90px;line-height:1.04;letter-spacing:-1px;text-shadow:0 4px 18px rgba(0,30,10,.55)}
.mo{color:#FCE27A}.card{position:absolute;left:70px;right:70px;background:#fff;border-radius:36px;color:#1F2A22;padding:26px 40px;box-shadow:0 30px 60px rgba(0,30,10,.35)}
.row{display:flex;align-items:center;justify-content:space-between;font-size:36px;padding:16px 0;border-bottom:2px solid #EEF3EC}.row:last-child{border:0}.row b{color:#00913E}
.noche{position:absolute;inset:0;background:radial-gradient(1100px 900px at 50% 25%,#1f7a3f 0%,#0E5A2C 55%,#083a1c 100%)}`;
const tabla = (c, r, st, montos = c.ej) => `<div class="card" style="${st}">${montos.map((n) => `<div class="row"><span>${amtA(c, n)}</span><b>${recv(c, r, n)}</b></div>`).join("")}</div>`;

// NVA1 · mañana: el regalo con la etiqueta de la tasa
export const NVA1 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1920, CSS, `<div class="noche"></div>${luces(150)}
${copos([[880, 250, 64], [80, 560, 56, .7], [100, 1100, 48, .6], [900, 1180, 80, .5]])}${logo(250)}
<div class="tit" style="top:360px;text-align:center">Esta Navidad, <span class="mo">que llegue a casa</span></div>
${regalo(250, 640, 580, 560)}
<div style="position:absolute;left:560px;top:690px;width:400px;background:#FFF9EC;color:#0E5A2C;border-radius:18px;padding:22px 26px;transform:rotate(8deg);box-shadow:0 16px 30px rgba(0,0,0,.35)">
<div style="font-size:24px;color:#5c6a60">Para: mi familia en Venezuela</div><div class="num" style="font-size:78px;line-height:1.1">${rateTxt(x.Rs.CLVE)} <span style="font-size:36px">Bs</span></div><div style="font-size:24px">por 1 CLP · tasa de las ${x.hh}</div></div>
<div style="position:absolute;left:0;right:0;top:1260px;text-align:center;font-size:40px">Con <b class="mo">${amtA(c, 100000)}</b> reciben <b class="mo">${recv(c, r, 100000)}</b></div>
${cta(1380)}${legal(x.hh)}`); };

// NVA2 · mediodía: árbol con bolas de banderas, aguinaldo a Colombia
export const NVA2 = (x) => { const c = CORR.CLCO, r = x.R.CLCO; return page(1080, 1920, CSS, `<div style="position:absolute;inset:0;background:#FFF9EC"></div>
${logo(240, "verde")}<div style="position:absolute;right:70px;top:240px">${chip(x, c)}</div>
<div class="tit" style="top:360px;color:#0E5A2C">Tu aguinaldo <span style="color:#E0302B">viaja a Colombia</span></div>
${arbol(300, 560, 480)}${bola(150, 720, 150, "#DEA503", sqFlag("CO", 92))}${bola(790, 680, 150, "#E0302B", sqFlag("CL", 92))}
<div class="card" style="top:1180px;background:#0E5A2C;color:#fff;text-align:center"><div style="font-size:30px;opacity:.85">1 CLP =</div>
<div class="num" style="font-size:96px;color:#FCE27A">${rateTxt(x.Rs.CLCO)} <span style="font-size:40px">COP</span></div>
<div style="font-size:32px">${amtA(c, 100000)} → <b class="mo">${recv(c, r, 100000)}</b></div></div>
${cta(1500)}${legal(x.hh, "#5c6a60")}`); };

// NVA3 · cierre: cuenta regresiva a Navidad + hora de cierre
export const NVA3 = (x) => { const c = CORR.CLVE, r = x.R.CLVE, f = faltan(x.d); return page(1080, 1920, CSS, `<div class="noche"></div>${luces(150)}
${copos([[90, 300, 60], [920, 330, 70], [60, 1100, 50, .6], [960, 1050, 56, .6]])}${logo(250)}
<div style="position:absolute;left:290px;top:380px;width:500px;height:520px;background:#fff;border-radius:40px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.4);text-align:center;color:#0E5A2C">
<div style="background:#E0302B;color:#fff;font-size:40px;padding:22px 0">${f > 1 ? "Faltan" : f === 1 ? "Falta" : "¡Feliz"}</div>
<div class="num" style="font-size:${f > 0 ? 250 : 120}px;line-height:1.1;margin-top:${f > 0 ? 10 : 80}px">${f > 0 ? f : "Navidad!"}</div><div style="font-size:44px">${f > 1 ? "días para Navidad" : f === 1 ? "día para Navidad" : ""}</div></div>
${gorro(700, 330, 170, 22)}
<div class="tit" style="top:980px;font-size:72px;text-align:center">Hoy enviamos hasta las <span class="mo">${cierre(x.d)}</span></div>
<div class="card" style="top:1180px;display:flex;justify-content:space-between;align-items:center"><div>${chip(x, c)}<div style="font-size:30px;color:#5c6a60;margin-top:10px">${amtA(c, 100000)} → <b style="color:#0E5A2C">${recv(c, r, 100000)}</b></div></div><div class="num" style="font-size:80px;color:#00913E">${rateTxt(x.Rs.CLVE)}</div></div>
${cta(1450)}${legal(x.hh)}`); };

// NVB1 · mañana: postal navideña con sello
export const NVB1 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1920, CSS, `<div style="position:absolute;inset:0;background:#E0302B"></div>
${copos([[60, 260, 80, .5], [930, 300, 64, .5], [80, 1500, 70, .4], [940, 1450, 90, .4], [500, 230, 50, .4]])}
<div style="position:absolute;left:80px;right:80px;top:330px;height:1060px;background:#FFF9EC;border-radius:30px;transform:rotate(-2deg);box-shadow:0 30px 60px rgba(0,0,0,.35);color:#0E5A2C;padding:60px 56px">
<img src="assets/logos/tipo_verde.png" style="height:60px"><div style="position:absolute;right:50px;top:50px;width:170px;height:200px;border:6px dashed #E0302B;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;transform:rotate(6deg)">${sqFlag("CL", 64)}${sqFlag("VE", 64)}</div>
<div style="font-size:84px;line-height:1.05;margin-top:90px">¡Feliz Navidad desde <span style="color:#E0302B">Chile</span>!</div>
<div style="font-size:34px;color:#5c6a60;margin-top:24px">Querida familia: este diciembre les mando un abrazo… y algo más.</div>
<div style="margin-top:44px;background:#0E5A2C;color:#fff;border-radius:24px;padding:26px 32px;display:flex;justify-content:space-between;align-items:center">
<div style="font-size:30px">Tasa de las ${x.hh}<br><span style="opacity:.8">${amtA(c, 100000)} → ${recv(c, r, 100000)}</span></div><div class="num" style="font-size:76px;color:#FCE27A">${rateTxt(x.Rs.CLVE)}</div></div></div>
${bola(820, 1240, 140, "#DEA503")}${cta(1470)}${legal(x.hh)}`); };

// NVB2 · mediodía: bola gigante con la bandera de Colombia y la tasa
export const NVB2 = (x) => { const c = CORR.CLCO, r = x.R.CLCO; return page(1080, 1920, CSS, `<div class="noche"></div>${luces(150)}
${copos([[880, 250, 60], [80, 600, 56, .7], [940, 1000, 60, .6]])}${logo(250)}
<div class="tit" style="top:360px;text-align:center;font-size:80px">Navidad en <span class="mo">Colombia</span></div>
<div style="position:absolute;left:538px;top:470px;width:4px;height:120px;background:#DEA503"></div>
${bola(240, 580, 600, "#DEA503", `<div style="text-align:center;color:#0E5A2C"><div style="display:flex;justify-content:center;gap:10px">${sqFlag("CL", 70)}${sqFlag("CO", 70)}</div><div class="num" style="font-size:110px;line-height:1.1">${rateTxt(x.Rs.CLCO)}</div><div style="font-size:34px">COP por 1 CLP</div></div>`)}
${tabla(c, r, "top:1290px;padding:12px 40px", [50000, 100000])}
${cta(1540)}${legal(x.hh)}`); };

// NVB3 · cierre: ruta navideña Santiago → Caracas (como el avión, que rindió bien) + hallacas
export const NVB3 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1920, CSS, `<div class="noche"></div>
${copos([[880, 250, 60], [100, 1000, 50, .5], [940, 980, 60, .5]])}${logo(250)}
<div class="tit" style="top:360px;font-size:78px">Para las hallacas <span class="mo">de diciembre</span></div>
<svg style="position:absolute;left:0;top:560px" width="1080" height="420"><path d="M150 360 C350 60 700 40 920 300" fill="none" stroke="#FCE27A" stroke-width="7" stroke-dasharray="4 24" stroke-linecap="round"/></svg>
<div style="position:absolute;left:90px;top:900px;text-align:center">${sqFlag("CL", 110)}<div style="font-size:30px;margin-top:8px">Santiago</div></div>
<div style="position:absolute;left:860px;top:840px;text-align:center">${sqFlag("VE", 110)}<div style="font-size:30px;margin-top:8px">Caracas</div></div>
${regalo(470, 560, 150, 150)}${gorro(500, 520, 110, -10)}
<div class="card" style="top:1090px;text-align:center"><div style="font-size:32px;color:#5c6a60">Hoy enviamos hasta las <b style="color:#E0302B">${cierre(x.d)}</b></div>
<div class="num" style="font-size:100px;color:#00913E;line-height:1.1">${rateTxt(x.Rs.CLVE)} <span style="font-size:42px">Bs</span></div><div style="font-size:32px">${amtA(c, 100000)} → <b style="color:#0E5A2C">${recv(c, r, 100000)}</b></div></div>
${cta(1470)}${legal(x.hh)}`); };

// NVF1 · feed (Chile → Venezuela)
export const NVF1 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1350, CSS, `<div class="noche"></div>${luces(80)}
${copos([[940, 140, 50], [80, 1050, 40, .5]])}<img style="position:absolute;left:70px;top:150px;height:60px" src="assets/logos/tipo_blanco.png">
<div class="tit" style="top:240px;font-size:84px">La tasa de <span class="mo">Navidad</span></div>
${arbol(720, 400, 270)}
<div style="position:absolute;left:70px;top:430px">${chip(x, c)}<div class="num" style="font-size:150px;line-height:1.05;margin-top:16px">${rateTxt(x.Rs.CLVE)}</div><div style="font-size:36px">bolívares por cada 1 CLP</div></div>
${tabla(c, r, "top:800px;right:70px;padding:10px 40px")}
${legal(x.hh, "rgba(255,255,255,.75)", 40)}`); };

// NVF2 · feed de tres corredores (martes, jueves y sábado)
export const NVF2 = (x) => page(1080, 1350, CSS, `<div style="position:absolute;inset:0;background:#E0302B"></div>
${copos([[60, 120, 60, .5], [960, 140, 56, .5], [100, 1180, 50, .4], [940, 1150, 70, .4]])}
<div style="position:absolute;left:70px;right:70px;top:110px;bottom:150px;background:#FFF9EC;border-radius:36px;box-shadow:0 30px 60px rgba(0,0,0,.3);color:#0E5A2C;padding:50px 50px">
<img src="assets/logos/tipo_verde.png" style="height:56px"><div style="font-size:78px;line-height:1.05;margin:28px 0 10px">Tasas de <span style="color:#E0302B">Navidad</span></div>
<div style="font-size:30px;color:#5c6a60;margin-bottom:26px">Tasa de las ${x.hh} · por cada 1 CLP</div>
${["CLVE", "CLCO", "CLPE"].map((k) => { const c = CORR[k]; return `<div style="display:flex;align-items:center;justify-content:space-between;border-top:3px dashed #E0302B;padding:26px 0"><div style="display:flex;align-items:center;gap:14px;font-size:38px">${sqFlag(c.a, 60)}→${sqFlag(c.b, 60)} ${c.bn}</div><div style="text-align:right"><div class="num" style="font-size:64px;color:#00913E">${rateTxt(x.Rs[k])} <span style="font-size:30px">${c.ub}</span></div><div style="font-size:26px;color:#5c6a60">${fmt(100000)} CLP → ${recv(c, x.R[k], 100000)}</div></div></div>`; }).join("")}</div>
${gorro(820, 40, 200, 16)}${regalo(60, 1080, 170, 170)}${legal(x.hh, "#fff", 40)}`);

export const STORIES_NAV = { NVA1, NVA2, NVA3, NVB1, NVB2, NVB3 };
export const FEEDS_NAV = { NVF1, NVF2 };

// ───────── Versión con fotos reales (04-12-2026, pedido de Francisco: "más humano, más de familia") ─────────
// NH* = Navidad (7 al 24 de diciembre), alternando A y B por día · NF* = fin de año (26 al 31) · PNAV / PANO = posts de saludo (no son de tasa).
// Fotos: assets/fotos/navidad (Unsplash, créditos en assets/fotos/CREDITOS.txt).
const fotoN = (f, pos = "center", st = "") => `<div style="position:absolute;inset:0;background:url(assets/fotos/navidad/${f}.jpg) ${pos}/cover no-repeat;${st}"></div>`;
const veloN = (h = 1050, c = "14,90,44") => `<div style="position:absolute;left:0;right:0;bottom:0;height:${h + 200}px;background:linear-gradient(180deg,rgba(${c},0) 0%,rgba(${c},.55) 18%,rgba(${c},.94) 38%,rgb(${c}) 100%)"></div>`;
const cintaN = (t, st = "") => `<div style="position:absolute;background:#E0302B;color:#fff;font-size:38px;padding:14px 30px 18px;border-radius:22px;transform:rotate(-4deg);box-shadow:0 12px 26px rgba(0,0,0,.3);${st}">${t}</div>`;
const tasaN = (x, c, k, top, extra = "") => { const r = x.R[k]; return `<div style="position:absolute;left:70px;right:70px;top:${top}px">${chip(x, c)}
<div class="num" style="font-size:150px;line-height:1;letter-spacing:-3px;margin-top:20px">${rateTxt(x.Rs[k])}<span style="font-size:58px"> ${c.ub}</span></div>
<div style="font-size:38px;margin-top:16px">${extra || `Con <b class="mo">${amtA(c, 100000)}</b> reciben <b class="mo">${recv(c, r, 100000)}</b>`}</div></div>`; };
const faltanAno = (d) => Math.round((Date.UTC(d.getUTCFullYear() + 1, 0, 1) - Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())) / 86400000);

// mañana · cena de Nochebuena
export const NHA1 = (x) => page(1080, 1920, CSS, `${fotoN("cena_nochebuena", "50% 30%")}${veloN(1000)}${logo(240)}${copos([[900, 250, 60, .7]])}
<div class="tit" style="top:880px;font-size:84px">Que en esa mesa <span class="mo">no falte nada</span></div>
${tasaN(x, CORR.CLVE, "CLVE", 1090)}${cta(1490)}${legal(x.hh)}`);
// mediodía · decorando el árbol (Colombia)
export const NHA2 = (x) => page(1080, 1920, CSS, `${fotoN("decorando_arbol", "40% 40%")}${veloN(1000)}${logo(240)}
${cintaN("Aguinaldo", "right:70px;top:250px")}
<div class="tit" style="top:880px;font-size:80px">Tu aguinaldo <span class="mo">viaja a Colombia</span></div>
${tasaN(x, CORR.CLCO, "CLCO", 1090)}${cta(1490)}${legal(x.hh)}`);
// cierre · abrazo frente al árbol + cuenta regresiva
export const NHA3 = (x) => { const f = faltan(x.d); return page(1080, 1920, CSS, `${fotoN("abrazo_arbol", "50% 40%")}${veloN(1050)}${logo(240)}
<div style="position:absolute;right:70px;top:240px;width:240px;background:#fff;border-radius:28px;overflow:hidden;text-align:center;color:#0E5A2C;box-shadow:0 16px 30px rgba(0,0,0,.35)">
<div style="background:#E0302B;color:#fff;font-size:28px;padding:10px 0">${f > 1 ? "Faltan" : f === 1 ? "Falta" : "Hoy es"}</div><div class="num" style="font-size:${f > 0 ? 110 : 44}px;line-height:1.15;padding:${f > 0 ? 0 : 24}px 0">${f > 0 ? f : "Navidad"}</div><div style="font-size:24px;padding-bottom:14px">${f > 0 ? (f === 1 ? "día para Navidad" : "días para Navidad") : ""}</div></div>
<div class="tit" style="top:860px;font-size:78px">Hoy enviamos hasta las <span class="mo">${cierre(x.d)}</span></div>
${tasaN(x, CORR.CLVE, "CLVE", 1070)}${cta(1490)}${legal(x.hh)}`); };
// mañana B · foto del árbol con el celular (para mandársela a la familia)
export const NHB1 = (x) => page(1080, 1920, CSS, `${fotoN("celular_arbol", "50% 35%")}${veloN(1000)}${logo(240)}${copos([[880, 260, 56, .7]])}
<div class="tit" style="top:870px;font-size:82px">¡Feliz Navidad <span class="mo">desde Chile!</span></div>
${tasaN(x, CORR.CLVE, "CLVE", 1080)}${cta(1490)}${legal(x.hh)}`);
// mediodía B · regalos bajo el árbol (Colombia)
export const NHB2 = (x) => page(1080, 1920, CSS, `${fotoN("regalos_arbol", "50% 40%")}${veloN(1000)}${logo(240)}
<div class="tit" style="top:870px;font-size:80px">El mejor regalo <span class="mo">llega a Colombia</span></div>
${tasaN(x, CORR.CLCO, "CLCO", 1080)}${cta(1490)}${legal(x.hh)}`);
// cierre B · familia junto al árbol + hallacas
export const NHB3 = (x) => page(1080, 1920, CSS, `${fotoN("familia_arbol", "50% 40%")}${veloN(1050)}${logo(240)}
${cintaN(`Hoy hasta las ${cierre(x.d)}`, "right:70px;top:250px")}
<div class="tit" style="top:880px;font-size:80px">Para las hallacas <span class="mo">de diciembre</span></div>
${tasaN(x, CORR.CLVE, "CLVE", 1080)}${cta(1490)}${legal(x.hh)}`);
// fin de año · mañana: brindis
export const NFA1 = (x) => page(1080, 1920, CSS, `${fotoN("brindis", "50% 30%")}${veloN(1000)}${logo(240)}
<div class="tit" style="top:880px;font-size:82px">Cerremos el año <span class="mo">en familia</span></div>
${tasaN(x, CORR.CLVE, "CLVE", 1080)}${cta(1490)}${legal(x.hh)}`);
// fin de año · mediodía: mamá e hija (Colombia)
export const NFA2 = (x) => page(1080, 1920, CSS, `${fotoN("mama_hija_arbol", "60% 30%")}${veloN(1000)}${logo(240)}
<div class="tit" style="top:880px;font-size:78px">Un año más <span class="mo">cuidando a los tuyos</span></div>
${tasaN(x, CORR.CLCO, "CLCO", 1080)}${cta(1490)}${legal(x.hh)}`);
// fin de año · cierre: bengalas + cuenta regresiva al año nuevo
export const NFA3 = (x) => { const f = faltanAno(x.d), y = x.d.getUTCFullYear() + 1; return page(1080, 1920, CSS, `${fotoN("bengalas_ano_nuevo", "50% 40%")}${veloN(1050, "8,58,28")}${logo(240)}
<div style="position:absolute;right:70px;top:240px;width:250px;background:#DEA503;border-radius:28px;text-align:center;color:#0E5A2C;padding:14px 0;box-shadow:0 16px 30px rgba(0,0,0,.35)">
<div style="font-size:28px">${f > 1 ? "Faltan" : "Falta"}</div><div class="num" style="font-size:110px;line-height:1.05">${f}</div><div style="font-size:26px">${f === 1 ? "día" : "días"} para el ${y}</div></div>
<div class="tit" style="top:860px;font-size:76px">Hoy enviamos hasta las <span class="mo">${cierre(x.d)}</span></div>
${tasaN(x, CORR.CLVE, "CLVE", 1070)}${cta(1490)}${legal(x.hh)}`); };

// posts de saludo (1080×1350, sin tasa): Navidad y Año Nuevo
export const PNAV = () => page(1080, 1350, CSS, `${fotoN("familia_arbol", "50% 45%")}${veloN(760)}<img style="position:absolute;left:70px;top:60px;height:64px" src="assets/logos/tipo_blanco.png">
${copos([[900, 80, 70, .8], [80, 380, 50, .6]])}
<div class="tit" style="top:760px;font-size:96px">¡Feliz <span class="mo">Navidad!</span></div>
<div style="position:absolute;left:70px;right:70px;top:890px;font-size:38px;line-height:1.4">Para los que celebran lejos y para los que esperan en casa. Gracias por confiarnos lo más importante: tu familia.</div>
<div style="position:absolute;left:70px;top:1150px;font-size:32px;opacity:.9">— El equipo de Súper Envíos Today</div>`);
export const PANO = (x) => { const y = (x?.d ?? new Date()).getUTCFullYear() + 1; return page(1080, 1350, CSS, `${fotoN("abrazo_fuegos", "50% 30%")}${veloN(760, "8,58,28")}<img style="position:absolute;left:70px;top:60px;height:64px" src="assets/logos/tipo_blanco.png">
<div class="tit" style="top:740px;font-size:96px">¡Feliz <span class="mo">${y}!</span></div>
<div style="position:absolute;left:70px;right:70px;top:870px;font-size:36px;line-height:1.4">Gracias por cada envío de este año: detrás de cada uno había una familia. Al que viene lo esperamos con ganas, y que nos encuentre más cerca de los que queremos.</div>
<div style="position:absolute;left:70px;top:1150px;font-size:32px;opacity:.9">— El equipo de Súper Envíos Today</div>`); };

export const STORIES_NAVFOTO = { NHA1, NHA2, NHA3, NHB1, NHB2, NHB3, NFA1, NFA2, NFA3 };
export const POSTS_SALUDO = { PNAV, PANO };

// ───────── Fin de año con íconos (NVY*) y posts diarios de temporada (03-12-2026) ─────────
// Pedido de Francisco: historias mezcladas (un día 2 de fotos + 1 de íconos, al otro 2 de íconos + 1 de fotos) y TODOS los posts
// diarios de tasa con aire de Navidad desde el viernes 4; desde el 26, fin de año (gracias por el año que se va + ganas del que viene).
const confeti = (n = 40, seed = 7, h = 1920) => { let s = seed, o = ""; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280); const cols = ["#DEA503", "#FCE27A", "#fff", "#E0302B", "#56CBFF"];
  for (let i = 0; i < n; i++) { const x = r() * 1080, y = r() * h, w = 10 + r() * 14, c = cols[i % 5]; o += `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w * 0.45}px;background:${c};border-radius:3px;transform:rotate(${r() * 180}deg);opacity:${0.55 + r() * 0.4}"></div>`; } return o; };
const copa = (rot, dx) => `<g transform="translate(${dx} 0) rotate(${rot} 100 190)"><path d="M70 20 h60 l-8 80 a22 22 0 0 1 -44 0z" fill="#FCE27A" stroke="#fff" stroke-width="6"/><path d="M76 45 h48" stroke="#fff" stroke-width="4" opacity=".7"/><rect x="96" y="118" width="8" height="70" fill="#fff"/><rect x="72" y="184" width="56" height="10" rx="5" fill="#fff"/>
<circle cx="88" cy="70" r="5" fill="#fff" opacity=".8"/><circle cx="108" cy="58" r="4" fill="#fff" opacity=".8"/><circle cx="100" cy="86" r="3" fill="#fff" opacity=".8"/></g>`;
const copas = (x, y, w) => `<svg style="position:absolute;left:${x}px;top:${y}px" width="${w}" height="${w * 0.8}" viewBox="0 0 300 240">${copa(-14, 30)}${copa(14, 70)}
<g stroke="#FCE27A" stroke-width="6" stroke-linecap="round"><line x1="150" y1="0" x2="150" y2="22"/><line x1="118" y1="8" x2="128" y2="28"/><line x1="182" y1="8" x2="172" y2="28"/></g></svg>`;
const anoN = (d) => d.getUTCFullYear(), proxAno = (d) => d.getUTCFullYear() + 1;

// NVY1 · mañana (Chile → Venezuela): brindis de gracias
export const NVY1 = (x) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1920, CSS, `<div class="noche"></div>${confeti(46, 11)}${logo(250)}
<div class="tit" style="top:360px;text-align:center">Gracias por este <span class="mo">año juntos</span></div>
${copas(240, 600, 600)}
<div class="card" style="top:1120px;text-align:center"><div style="display:flex;justify-content:center">${chip(x, c)}</div>
<div class="num" style="font-size:110px;color:#00913E;line-height:1.1;margin-top:10px">${rateTxt(x.Rs.CLVE)} <span style="font-size:44px">Bs</span></div>
<div style="font-size:32px">${amtA(c, 100000)} → <b style="color:#0E5A2C">${recv(c, r, 100000)}</b></div></div>
${cta(1470)}${legal(x.hh)}`); };

// NVY2 · mediodía (Chile → Colombia): la hoja del calendario que cambia de año
export const NVY2 = (x) => { const c = CORR.CLCO, r = x.R.CLCO, y = proxAno(x.d); return page(1080, 1920, CSS, `<div style="position:absolute;inset:0;background:#FFF9EC"></div>${confeti(30, 5)}
${logo(240, "verde")}<div style="position:absolute;right:70px;top:240px">${chip(x, c)}</div>
<div class="tit" style="top:360px;color:#0E5A2C;text-shadow:none">Un ${y} más cerca <span style="color:#E0302B">de Colombia</span></div>
<div style="position:absolute;left:470px;top:600px;width:380px;height:440px;background:#fff;border-radius:30px;box-shadow:0 24px 50px rgba(0,40,10,.2);transform:rotate(8deg);overflow:hidden;text-align:center;color:#0E5A2C">
<div style="background:#00913E;color:#fff;font-size:40px;padding:20px 0">Enero ${y}</div><div class="num" style="font-size:220px;line-height:1.3">1</div></div>
<div style="position:absolute;left:200px;top:620px;width:380px;height:440px;background:#fff;border-radius:30px;box-shadow:0 24px 50px rgba(0,40,10,.25);transform:rotate(-6deg);overflow:hidden;text-align:center;color:#0E5A2C">
<div style="background:#E0302B;color:#fff;font-size:40px;padding:20px 0">Diciembre ${anoN(x.d)}</div><div class="num" style="font-size:220px;line-height:1.3">31</div></div>
<div class="card" style="top:1150px;background:#0E5A2C;color:#fff;text-align:center"><div style="font-size:30px;opacity:.85">1 CLP =</div>
<div class="num" style="font-size:96px;color:#FCE27A">${rateTxt(x.Rs.CLCO)} <span style="font-size:40px">COP</span></div>
<div style="font-size:32px">${amtA(c, 100000)} → <b class="mo">${recv(c, r, 100000)}</b></div></div>
${cta(1490)}${legal(x.hh, "#5c6a60")}`); };

// NVY3 · cierre (Chile → Venezuela): cuenta regresiva al año nuevo + hora de cierre
export const NVY3 = (x) => { const c = CORR.CLVE, r = x.R.CLVE, f = faltanAno(x.d), y = proxAno(x.d); return page(1080, 1920, CSS, `<div class="noche"></div>${confeti(46, 23)}${logo(250)}
<div style="position:absolute;left:290px;top:380px;width:500px;height:520px;background:#DEA503;border-radius:40px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.4);text-align:center;color:#0E5A2C">
<div style="background:#0E5A2C;color:#FCE27A;font-size:40px;padding:22px 0">${f > 1 ? "Faltan" : "Falta"}</div>
<div class="num" style="font-size:250px;line-height:1.1;margin-top:10px">${f}</div><div style="font-size:44px">${f === 1 ? "día" : "días"} para el ${y}</div></div>
<div class="tit" style="top:980px;font-size:72px;text-align:center">Hoy enviamos hasta las <span class="mo">${cierre(x.d)}</span></div>
<div class="card" style="top:1180px;display:flex;justify-content:space-between;align-items:center"><div>${chip(x, c)}<div style="font-size:30px;color:#5c6a60;margin-top:10px">${amtA(c, 100000)} → <b style="color:#0E5A2C">${recv(c, r, 100000)}</b></div></div><div class="num" style="font-size:80px;color:#00913E">${rateTxt(x.Rs.CLVE)}</div></div>
${cta(1450)}${legal(x.hh)}`); };

// ── posts diarios de temporada (1080×1350). El título y la foto salen del calendario (navidad.mjs) ──
// PFU foto + Chile → Venezuela · PFT foto + 3 corredores · IFU íconos + Chile → Venezuela · IFT íconos + 3 corredores · IYT fin de año, íconos + 3 corredores
const filas3 = (x, borde = "#EEF3EC", pad = 22, big = false) => ["CLVE", "CLCO", "CLPE"].map((k) => { const c = CORR[k]; return `<div style="display:flex;align-items:center;justify-content:space-between;border-top:3px ${borde === "#EEF3EC" ? "solid" : "dashed"} ${borde};padding:${pad}px 0"><div style="display:flex;align-items:center;gap:14px;font-size:${big ? 40 : 36}px">${sqFlag(c.a, big ? 66 : 56)}→${sqFlag(c.b, big ? 66 : 56)} ${c.bn}</div><div style="text-align:right"><div class="num" style="font-size:${big ? 72 : 60}px;color:#00913E">${rateTxt(x.Rs[k])} <span style="font-size:28px">${c.ub}</span></div><div style="font-size:${big ? 27 : 24}px;color:#5c6a60">${fmt(100000)} CLP → ${recv(c, x.R[k], 100000)}</div></div></div>`; }).join("");
const logoF = (col = "blanco") => `<img style="position:absolute;left:70px;top:60px;height:60px" src="assets/logos/tipo_${col}.png">`;
const legalF = (x, col = "rgba(255,255,255,.8)") => legal(x.hh, col, 34);

export const PFU = (x, p) => { const c = CORR.CLVE, r = x.R.CLVE; return page(1080, 1350, CSS, `${fotoN(p.foto, p.pos || "50% 35%")}${veloN(760, p.ano ? "8,58,28" : undefined)}${logoF()}
<div style="position:absolute;left:70px;right:70px;bottom:150px;display:flex;flex-direction:column;gap:26px">
<div class="tit" style="position:static;font-size:${p.fs ?? 72}px">${p.tit}</div>
<div>${chip(x, c)}<div class="num" style="font-size:136px;line-height:1;letter-spacing:-3px;margin-top:16px">${rateTxt(x.Rs.CLVE)}<span style="font-size:54px"> Bs</span></div>
<div style="font-size:36px;margin-top:12px">Con <b class="mo">${amtA(c, 100000)}</b> reciben <b class="mo">${recv(c, r, 100000)}</b></div></div></div>
${legalF(x)}`); };

export const PFT = (x, p) => page(1080, 1350, CSS, `${fotoN(p.foto, p.pos || "50% 30%", "bottom:auto;height:760px")}${veloN(800, p.ano ? "8,58,28" : undefined)}${logoF()}
<div class="tit" style="top:${p.top ?? 440}px;font-size:${p.fs ?? 70}px">${p.tit}</div>
<div class="card" style="top:${(p.top ?? 440) + 190}px;padding:6px 40px">${filas3(x).replace("border-top:3px solid #EEF3EC", "border-top:0")}</div>
<div style="position:absolute;left:0;right:0;top:${(p.top ?? 440) + 680}px;text-align:center;font-size:28px">Tasa de las ${x.hh} · por cada 1 CLP</div>
${legalF(x)}`);

export const IFU = (x, p) => { const c = CORR.CLVE, r = x.R.CLVE, f = faltan(x.d); return page(1080, 1350, CSS, `<div class="noche"></div>${luces(80)}
${copos([[940, 150, 50], [80, 1050, 40, .5]])}<img style="position:absolute;left:70px;top:150px;height:60px" src="assets/logos/tipo_blanco.png">
<div class="tit" style="top:240px;font-size:${p.fs ?? 78}px;right:${f > 0 ? 330 : 70}px">${p.tit}</div>
${f > 0 ? `<div style="position:absolute;right:70px;top:230px;width:220px;background:#fff;border-radius:24px;overflow:hidden;text-align:center;color:#0E5A2C;box-shadow:0 14px 28px rgba(0,0,0,.35)"><div style="background:#E0302B;color:#fff;font-size:24px;padding:8px 0">${f === 1 ? "Falta" : "Faltan"}</div><div class="num" style="font-size:90px;line-height:1.1">${f}</div><div style="font-size:22px;padding-bottom:10px">${f === 1 ? "día" : "días"} para Navidad</div></div>` : ""}
${arbol(740, 520, 250)}
<div style="position:absolute;left:70px;top:500px">${chip(x, c)}<div class="num" style="font-size:150px;line-height:1.05;margin-top:16px">${rateTxt(x.Rs.CLVE)}</div><div style="font-size:36px">bolívares por cada 1 CLP</div></div>
${tabla(c, r, "top:870px;right:70px;padding:6px 40px", [50000, 100000])}
${legalF(x)}`); };

export const IFT = (x, p) => page(1080, 1350, CSS, `<div style="position:absolute;inset:0;background:#E0302B"></div>
${copos([[60, 120, 60, .5], [960, 140, 56, .5], [100, 1180, 50, .4], [940, 1150, 70, .4]])}
<div style="position:absolute;left:70px;right:70px;top:110px;bottom:150px;background:#FFF9EC;border-radius:36px;box-shadow:0 30px 60px rgba(0,0,0,.3);color:#0E5A2C;padding:46px 50px">
<img src="assets/logos/tipo_verde.png" style="height:56px"><div style="font-size:${p.fs ?? 70}px;line-height:1.05;margin:24px 0 8px">${p.tit.replace(/class="mo"/g, 'style="color:#E0302B"')}</div>
<div style="font-size:28px;color:#5c6a60;margin-bottom:18px">Tasa de las ${x.hh} · por cada 1 CLP</div>
${filas3(x, "#E0302B", 34, true)}<div style="position:absolute;left:50px;right:50px;bottom:40px;display:flex;justify-content:space-between;align-items:center;font-size:26px;color:#5c6a60"><span class="pill" style="font-size:30px">Envía en superenvios.app</span><span>De 15 minutos a 2 horas</span></div></div>
${gorro(820, 40, 200, 16)}${legalF(x, "#fff")}`);

export const IYT = (x, p) => page(1080, 1350, CSS, `<div class="noche"></div>${confeti(40, 31, 1350)}
<div style="position:absolute;left:70px;right:70px;top:110px;bottom:150px;background:#FFF9EC;border-radius:36px;box-shadow:0 30px 60px rgba(0,0,0,.35);color:#0E5A2C;padding:46px 50px">
<img src="assets/logos/tipo_verde.png" style="height:56px"><div style="font-size:${p.fs ?? 70}px;line-height:1.05;margin:24px 0 8px;max-width:700px">${p.tit.replace(/class="mo"/g, 'style="color:#B8860B"')}</div>
<div style="font-size:28px;color:#5c6a60;margin-bottom:18px">Tasa de las ${x.hh} · por cada 1 CLP</div>
${filas3(x, "#DEA503", 34, true)}<div style="position:absolute;left:50px;right:50px;bottom:40px;display:flex;justify-content:space-between;align-items:center;font-size:26px;color:#5c6a60"><span class="pill" style="font-size:30px">Envía en superenvios.app</span><span>De 15 minutos a 2 horas</span></div></div>
${copas(760, 60, 260)}${legalF(x, "#fff")}`);

export const FEEDS_TEMPORADA = { PFU, PFT, IFU, IFT, IYT };
export const STORIES_NAVANO = { NVY1, NVY2, NVY3 };
export { luces, copos, confeti, copas, arbol, regalo, CSS as CSS_NAV };
