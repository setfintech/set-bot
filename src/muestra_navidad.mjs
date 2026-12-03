// muestra_navidad.mjs — renderiza el calendario de temporada (posts de cada día + historias de algunos días) → preview/nav/
import fs from "node:fs";
import { getAll } from "./data.mjs";
import { renderPage, closeBrowser } from "./render.mjs";
import { temporada } from "./navidad.mjs";
import { PNAV, PANO } from "./disenos_navidad.mjs";
const all = await getAll();
const R = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, v.rate]));
const Rs = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, v.raw]));
const cfg = { activa: true, desde: "2026-12-04", hasta: "2026-12-31" };
const HH = { 0: "09:00", 4: "13:00", 9: "18:00" };
const out = "preview/nav"; fs.mkdirSync(out, { recursive: true });
const diasHist = process.argv.includes("--historias") ? ["2026-12-04", "2026-12-05", "2026-12-07", "2026-12-08", "2026-12-28", "2026-12-29"] : [];
for (let t = Date.UTC(2026, 11, 4); t <= Date.UTC(2026, 11, 31); t += 86400000) {
  const d = new Date(t), date = d.toISOString().slice(0, 10);
  if (d.getUTCDay() === 0 || date === "2026-12-25") continue;
  const nav = temporada(date, cfg);
  const hhS = d.getUTCDay() === 6 ? { 0: "09:00", 4: "11:00", 9: "14:00" } : HH;
  if (nav.feed) await renderPage(nav.feed({ d, hh: "09:00", R, Rs }), { width: 1080, height: 1350, out: `${out}/post_${date}.jpg` });
  if (diasHist.includes(date)) for (const [pos, fn] of Object.entries(nav.stories)) await renderPage(fn({ d, hh: hhS[pos], R, Rs }), { width: 1080, height: 1920, out: `${out}/hist_${date}_${pos}.jpg` });
}
await renderPage(PNAV(), { width: 1080, height: 1350, out: `${out}/saludo_2026-12-24.jpg` });
await renderPage(PANO({ d: new Date(Date.UTC(2026, 11, 31)) }), { width: 1080, height: 1350, out: `${out}/saludo_2026-12-31.jpg` });
await closeBrowser();
console.log("listo");
