// programar_horario.mjs — programa en Metricool los avisos del horario de fiestas (aprobados por Francisco el 21-12-2026)
import fs from "node:fs";
for (const l of fs.readFileSync(".env", "utf8").split(/\r?\n/)) { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*)$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2]; }
const { createPost } = await import("./metricool.mjs");
const URL = (f) => `https://raw.githubusercontent.com/setfintech/set-bot/main/out/horario/${f}`;
const NAV = "🟡 Jueves 24: de 9:00 a 18:00\n🔴 Viernes 25: cerrado por Navidad\n🟢 Sábado 26: horario normal, de 9:00 a 15:30";
const ANO = "🟡 Jueves 31: de 9:00 a 18:00\n🔴 Viernes 1 de enero: cerrado por Año Nuevo\n🟢 Sábado 2: horario normal, de 9:00 a 15:30";
const PIE = "Lo que llegue después del cierre se procesa el siguiente día hábil.\n\n👉 Envía en superenvios.app (link en el perfil)";
const TAG = "#SuperEnviosToday #Remesas #EnviarDinero #VenezolanosEnChile";
const D = {
  "2026-12-21": ["12:30", `Esta Navidad cerramos antes 🎄\n\nAnota el horario de estos días:\n${NAV}\n\nSi tu familia espera algo para la cena del 24, envía con tiempo 💚\n\n${PIE}\n\n${TAG} #Navidad`],
  "2026-12-22": ["11:00", `Faltan 2 días: el jueves 24 cerramos a las 18:00 🎄\n\nY el 25 descansamos en familia, como tú.\n${NAV}\n\n${PIE}\n\n${TAG} #Navidad`],
  "2026-12-23": ["11:00", `Mañana es 24 y atendemos hasta las 18:00 🎄\n\nHoy es el mejor día para enviar y que todo llegue antes de la cena.\n${NAV}\n\n${PIE}\n\n${TAG} #Nochebuena`],
  "2026-12-24": ["11:00", `Hoy jueves 24 cerramos a las 18:00 ⏰\n\nSi necesitas enviar, hazlo antes. Mañana 25 estamos cerrados y volvemos el sábado 26 de 9:00 a 15:30.\n\n${PIE}\n\n${TAG} #Nochebuena`],
  "2026-12-25": ["10:00", `¡Feliz Navidad! 🎄💚\n\nHoy estamos cerrados para compartir con los nuestros. Volvemos mañana sábado 26 de 9:00 a 15:30.\n\nLo que nos envíes hoy se procesa el sábado 26 desde las 9:00.\n\n${TAG} #FelizNavidad`],
  "2026-12-26": ["11:00", `¡Volvimos! Hoy sábado atendemos de 9:00 a 15:30 💚\n\nY anota el horario de Año Nuevo:\n${ANO}\n\n👉 Envía en superenvios.app (link en el perfil)\n\n${TAG}`],
  "2026-12-28": ["11:00", `Fin de año: cerramos antes ✨\n\nAnota el horario de estos días:\n${ANO}\n\n${PIE}\n\n${TAG} #AñoNuevo`],
  "2026-12-29": ["11:00", `Faltan 2 días: el jueves 31 cerramos a las 18:00 ✨\n\nY el 1 de enero descansamos.\n${ANO}\n\n${PIE}\n\n${TAG} #AñoNuevo`],
  "2026-12-30": ["11:00", `Mañana es 31 y atendemos hasta las 18:00 ✨\n\nHoy es el último día completo para enviar este año.\n${ANO}\n\n${PIE}\n\n${TAG} #AñoNuevo`],
  "2026-12-31": ["11:00", `Hoy jueves 31 cerramos a las 18:00 ⏰\n\nSi necesitas enviar, hazlo antes. Mañana 1 de enero estamos cerrados y volvemos el sábado 2 de 9:00 a 15:30.\n\n${PIE}\n\n${TAG} #AñoNuevo`],
  "2027-01-01": ["10:00", `¡Feliz 2027! ✨💚\n\nHoy estamos cerrados. Volvemos mañana sábado 2 de 9:00 a 15:30.\n\nLo que nos envíes hoy se procesa el sábado 2 desde las 9:00. Gracias por confiar en nosotros.\n\n${TAG} #FelizAñoNuevo`],
  "2027-01-02": ["11:00", `¡Volvimos! Primer día de envíos del 2027 💚\n\nHoy sábado atendemos de 9:00 a 15:30. Desde el lunes, de lunes a viernes de 9:00 a 18:45.\n\n👉 Envía en superenvios.app (link en el perfil)\n\n${TAG}`],
};
const CERR = ["2026-12-25", "2027-01-01"], tz = "America/Santiago", log = [];
for (const [d, [hora, text]] of Object.entries(D)) {
  const jobs = [["POST", `${d}T${hora}:00`, `post_${d}.jpg`, text]];
  const hs = CERR.includes(d) ? ["10:00"] : d === "2026-12-21" ? ["12:30", "16:30"] : ["11:30", "16:30"];
  for (const h of hs) jobs.push(["STORY", `${d}T${h}:00`, `hist_${d}.jpg`, ""]);
  for (const [type, when, f, t] of jobs) for (const network of ["instagram", "facebook"]) {
    try { const r = await createPost({ imageUrl: URL(f), type, when, timezone: tz, text: t, network }); log.push(`OK ${when} ${network} ${type} ${r.id}`); }
    catch (e) { log.push(`ERROR ${when} ${network} ${type} ${e.message.slice(0, 200)}`); }
  }
}
console.log(log.join("\n"));
