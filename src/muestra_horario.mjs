// muestra_horario.mjs — renderiza los avisos del horario de fin de año → preview/horario/
import fs from "node:fs";
import { renderPage, closeBrowser } from "./render.mjs";
import { HCAL, HHOY, HCER, HVOL } from "./disenos_horario.mjs";
export const PLAN = {
  "2026-12-21": [HCAL, { tema: "nav", kick: "Horario de Navidad", tit: "Esta Navidad cerramos antes", sub: "Anota los días y envía con tiempo." }],
  "2026-12-22": [HCAL, { tema: "nav", kick: "Faltan 2 días", tit: "El 24 cerramos a las 18:00", sub: "Y el 25 descansamos en familia." }],
  "2026-12-23": [HCAL, { tema: "nav", kick: "Mañana es 24", tit: "Último día para enviar antes de Navidad", sub: "Mañana jueves atendemos hasta las 18:00." }],
  "2026-12-24": [HHOY, { tema: "nav", fecha: "jueves 24", manana: "viernes 25", vuelve: "sábado 26", motivo: "Navidad" }],
  "2026-12-25": [HCER, { tema: "nav", saludo: "¡Feliz Navidad!", vuelve: "mañana sábado 26" }],
  "2026-12-26": [HVOL, { tema: "nav", tit: "¡Volvimos!", sub: "Ya estamos atendiendo. Y anota el horario de Año Nuevo: el 31 cerramos a las 18:00 y el 1 de enero no atendemos." }],
  "2026-12-28": [HCAL, { tema: "ano", kick: "Horario de Año Nuevo", tit: "Fin de año: cerramos antes", sub: "Anota los días y envía con tiempo." }],
  "2026-12-29": [HCAL, { tema: "ano", kick: "Faltan 2 días", tit: "El 31 cerramos a las 18:00", sub: "Y el 1 de enero descansamos." }],
  "2026-12-30": [HCAL, { tema: "ano", kick: "Mañana es 31", tit: "Último día para enviar este año", sub: "Mañana jueves atendemos hasta las 18:00." }],
  "2026-12-31": [HHOY, { tema: "ano", fecha: "jueves 31", manana: "viernes 1", vuelve: "sábado 2", motivo: "Año Nuevo" }],
  "2027-01-01": [HCER, { tema: "ano", saludo: "¡Feliz 2027!", vuelve: "mañana sábado 2" }],
  "2027-01-02": [HVOL, { tema: "ano", tit: "¡Volvimos!", sub: "Primer día de envíos del 2027. Ya estamos atendiendo." }],
};
if (import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const out = "preview/horario"; fs.mkdirSync(out, { recursive: true });
  for (const [date, [fn, p]] of Object.entries(PLAN)) {
    await renderPage(fn({ ...p, h: 1350 }), { width: 1080, height: 1350, out: `${out}/post_${date}.jpg` });
    await renderPage(fn({ ...p, h: 1920 }), { width: 1080, height: 1920, out: `${out}/hist_${date}.jpg` });
  }
  await closeBrowser(); console.log("listo");
}
