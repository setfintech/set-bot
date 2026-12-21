// navidad.mjs — temporada de Navidad y fin de año (pedido de Francisco, 03-12-2026). Se activa en config.json → navidad.
// Historias: reemplaza 3 al día (posiciones 0 = primera de la mañana, 4 = mediodía, 9 = la última).
//   Días alternos: "fotos" = 2 de fotos reales + 1 de íconos · "íconos" = 2 de íconos + 1 de fotos. Las variantes A y B también rotan.
//   4 al 24 de diciembre: Navidad (NH* fotos / NV* íconos) · 26 al 31: fin de año (NF* fotos / NVY* íconos).
// Post de tasa del día: todos de temporada, según el calendario de abajo (título, foto y primera línea del texto).
// El tipo (uno = Chile → Venezuela / tres = Venezuela + Colombia + Perú) lo sigue fijando el día de la semana.
import * as N from "./disenos_navidad.mjs";

const mo = (t) => `<span class="mo">${t}</span>`;
// fecha → [tipo de diseño, foto, título, primera línea del texto]. foto = null en los de íconos.
export const CALENDARIO = {
  "2026-12-04": ["foto", "videollamada", `Diciembre se vive en familia, ${mo("aunque sea a distancia")}`, "Diciembre se vive en familia, aunque sea a distancia 🎄"],
  "2026-12-05": ["icono", null, `Llegó ${mo("diciembre")}`, "Llegó diciembre y con él, las ganas de estar cerca 🎄"],
  "2026-12-07": ["icono", null, `La tasa de ${mo("Navidad")}`, "Empieza la semana con la tasa de Navidad 🎄"],
  "2026-12-08": ["foto", "reunidos_arbol", `Que este año ${mo("nadie falte en la mesa")}`, "Que este año nadie falte en la mesa 🎄"],
  "2026-12-09": ["icono", null, `Un regalo que ${mo("llega a casa")}`, "El mejor regalo es el que llega a casa 🎁"],
  "2026-12-10": ["foto", "nino_regalo", `La emoción de lo que ${mo("viene de lejos")}`, "No hay emoción como abrir algo que viene de lejos 🎁"],
  "2026-12-11": ["icono", null, `El aguinaldo ${mo("también viaja")}`, "El aguinaldo también viaja: que llegue a los tuyos 🎄"],
  "2026-12-12": ["foto", "foto_familia_arbol", `Navidad es ${mo("estar cerca")}`, "Navidad es estar cerca, aunque haya kilómetros de por medio 💚"],
  "2026-12-14": ["foto", "nina_regalo", `Lo mejor de diciembre ${mo("se comparte")}`, "Lo mejor de diciembre se comparte 🎁"],
  "2026-12-15": ["icono", null, `Tasas de ${mo("Navidad")}`, "Ya se siente la Navidad 🎄"],
  "2026-12-16": ["foto", "abrazo_arbol", `Ese abrazo ${mo("también se envía")}`, "Ese abrazo también se envía 💚"],
  "2026-12-17": ["icono", null, `Se acerca la ${mo("Nochebuena")}`, "Se acerca la Nochebuena: ¿ya está todo listo en casa? 🎄"],
  "2026-12-18": ["foto", "regalos_arbol", `Que bajo el árbol ${mo("haya tranquilidad")}`, "Que bajo el árbol también haya tranquilidad 🎁"],
  "2026-12-19": ["icono", null, `Último sábado ${mo("antes de Navidad")}`, "Último sábado antes de Navidad (hoy atendemos hasta las 15:30) 🎄"],
  "2026-12-21": ["icono", null, `Semana de ${mo("Navidad")}`, "Llegó la semana de Navidad 🎄"],
  "2026-12-22": ["foto", "cena_nochebuena", `Para la cena de ${mo("Nochebuena")}`, "Para que en la cena de Nochebuena no falte nada 🎄"],
  "2026-12-23": ["foto", "celular_arbol", `Mañana es ${mo("Nochebuena")}`, "Mañana es Nochebuena 🎄"],
  "2026-12-24": ["icono", null, `¡Hoy es ${mo("Nochebuena")}!`, "¡Hoy es Nochebuena! Hoy atendemos hasta las 18:00 y mañana 25 estamos cerrados 🎄"],
  // fin de año: gracias por el año que se va + ganas del que viene
  "2026-12-26": ["icono", null, `Gracias por ${mo("este 2026")}`, "Gracias por acompañarnos este 2026 💚"],
  "2026-12-28": ["foto", "brindis", `Gracias por este año, ${mo("y por lo que viene")}`, "Cada envío de este año tuvo detrás a una familia. Gracias por confiar en nosotros 💚"],
  "2026-12-29": ["icono", null, `2027, ${mo("te esperamos con ganas")}`, "Al 2027 lo esperamos con ganas ✨"],
  "2026-12-30": ["foto", "fuegos_artificiales", `Despedimos el año, ${mo("recibimos uno nuevo")}`, "Despedimos el año y recibimos uno nuevo, más cerca de los que queremos ✨"],
  "2026-12-31": ["icono", null, `Último día ${mo("del 2026")}`, "Último día del año: hoy atendemos hasta las 18:00 y mañana 1 de enero estamos cerrados. ¡Feliz 2027! ✨"],
};

const DIA = 86400000;
const utc = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };

// devuelve lo que cambia ese día (o null si no es temporada / está desactivado)
export function temporada(date, cfg, opts = {}) {
  if (!cfg?.activa || date < cfg.desde || date > cfg.hasta) return null;
  // índice de días con publicación (sin domingos ni el 25), para que la alternancia no se repita tras un día cerrado
  let idx = -1;
  for (let u = utc(cfg.desde); u <= utc(date); u += DIA) { const dd = new Date(u); if (dd.getUTCDay() !== 0 && dd.toISOString().slice(5, 10) !== "12-25") idx++; }
  const fin = Number(date.slice(8)) >= 26 && date.slice(5, 7) === "12";
  const conFotos = idx % 2 === 0; // día de 2 fotos + 1 íconos
  const v = Math.floor(idx / 2) % 2 ? "B" : "A";
  const H = fin ? [N.NFA1, N.NFA2, N.NFA3] : v === "A" ? [N.NHA1, N.NHA2, N.NHA3] : [N.NHB1, N.NHB2, N.NHB3];
  const I = fin ? [N.NVY1, N.NVY2, N.NVY3] : v === "A" ? [N.NVB1, N.NVB2, N.NVB3] : [N.NVA1, N.NVA2, N.NVA3]; // íconos en la variante contraria a las fotos
  const pick = conFotos ? [H, I, H] : [I, H, I];
  const stories = cfg.historias === false ? {} : { 0: pick[0][0], 4: pick[1][1], 9: pick[2][2] };
  const etiqueta = `${fin ? "fin de año" : "Navidad"} · ${conFotos ? "2 fotos + 1 íconos" : "2 íconos + 1 fotos"}`;
  const cal = cfg.posts === false ? null : CALENDARIO[date];
  let feed = null, linea = null;
  if (cal) {
    const [tipo, foto, tit, cap] = cal;
    const wd = new Date(utc(date)).getUTCDay();
    const tres = [2, 4, 6].includes(wd) && !opts.uno; // opts.uno: la tasa de Perú está vieja → post solo Chile → Venezuela
    const p = { foto, tit, ano: fin };
    const T = tipo === "foto" ? (tres ? N.PFT : N.PFU) : fin ? (tres ? N.IYT : N.PFU) : tres ? N.IFT : N.IFU;
    feed = (x) => T(x, p);
    linea = cap;
  }
  return { stories, feed, linea, etiqueta };
}
