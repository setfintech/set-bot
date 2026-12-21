// muestra_horario.mjs — renderiza los avisos del horario de fin de año → preview/horario/
import fs from "node:fs";
import { renderPage, closeBrowser } from "./render.mjs";
import { HCAL, HHOY, HCER, HVOL } from "./disenos_horario.mjs";
export const PLAN = {
  "2026-12-21": [HCAL, { foto: "familia_arbol", pos: "center 40%", tema: "nav", kick: "Horario de Navidad", tit: "Esta Navidad cerramos antes", sub: "Anota los días y envía con tiempo." }],
  "2026-12-22": [HCAL, { foto: "pareja_chocolate_arbol", pos: "center 30%", tema: "nav", kick: "Faltan 2 días", tit: "El 24 cerramos a las 18:00", sub: "Y el 25 descansamos en familia." }],
  "2026-12-23": [HCAL, { foto: "videollamada", pos: "center 30%", tema: "nav", kick: "Mañana es 24", tit: "Último día para enviar antes de Navidad", sub: "Mañana jueves atendemos hasta las 18:00." }],
  "2026-12-24": [HHOY, { foto: "cena_nochebuena", pos: "center 30%", tema: "nav", fecha: "jueves 24", manana: "viernes 25", vuelve: "sábado 26", motivo: "Navidad" }],
  "2026-12-25": [HCER, { foto: "abrazo_arbol", pos: "center 35%", tema: "nav", saludo: "¡Feliz Navidad!", vuelve: "mañana sábado 26" }],
  "2026-12-26": [HVOL, { foto: "nino_regalo", pos: "center 35%", tema: "nav", tit: "¡Volvimos!", sub: "Ya estamos atendiendo. Y anota el horario de Año Nuevo: el 31 cerramos a las 18:00 y el 1 de enero no atendemos." }],
  "2026-12-28": [HCAL, { foto: "foto_familia_arbol", pos: "center 30%", tema: "ano", kick: "Horario de Año Nuevo", tit: "Fin de año: cerramos antes", sub: "Anota los días y envía con tiempo." }],
  "2026-12-29": [HCAL, { foto: "familia_pijamas", pos: "center 55%", tema: "ano", kick: "Faltan 2 días", tit: "El 31 cerramos a las 18:00", sub: "Y el 1 de enero descansamos." }],
  "2026-12-30": [HCAL, { foto: "mama_hija_arbol", pos: "center 30%", tema: "ano", kick: "Mañana es 31", tit: "Último día para enviar este año", sub: "Mañana jueves atendemos hasta las 18:00." }],
  "2026-12-31": [HHOY, { foto: "brindis", pos: "center 30%", tema: "ano", fecha: "jueves 31", manana: "viernes 1", vuelve: "sábado 2", motivo: "Año Nuevo" }],
  "2027-01-01": [HCER, { foto: "reunidos_arbol", pos: "center 40%", tema: "ano", saludo: "¡Feliz 2027!", vuelve: "mañana sábado 2" }],
  "2027-01-02": [HVOL, { foto: "bengalas_ano_nuevo", pos: "center 45%", tema: "ano", tit: "¡Volvimos!", sub: "Primer día de envíos del 2027. Ya estamos atendiendo." }],
};
if (import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const out = "preview/horario"; fs.mkdirSync(out, { recursive: true });
  for (const [date, [fn, p]] of Object.entries(PLAN)) {
    await renderPage(fn({ ...p, h: 1350 }), { width: 1080, height: 1350, out: `${out}/post_${date}.jpg` });
    await renderPage(fn({ ...p, h: 1920 }), { width: 1080, height: 1920, out: `${out}/hist_${date}.jpg` });
  }
  await closeBrowser(); console.log("listo");
}
