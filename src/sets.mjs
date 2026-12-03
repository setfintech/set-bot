// sets.mjs — juegos de diseños por día de publicación. Cada juego = 10 historias (en orden de corredor) + 1 post de feed.
// Orden de corredores de las 10 historias: CLVE, CLVE, CLPE, CLVE, CLCO, PEVE, CLVE, COVE, TODOS, CLVE.
// 6 juegos fijos, uno por día de la semana (config.json → setsPorDia: lun E · mar F · mié A · jue B · vie C · sáb D), que se repiten cada semana.
import "./tramos_pos.mjs"; // agrega los tramos de Chile → Venezuela a los diseños antes de armar los juegos
import { STORIES, FEEDS } from "./disenos.mjs";
import { STORIES_B } from "./disenos_b.mjs";
import { STORIES_C, FEEDS_C } from "./disenos_c.mjs";
import { STORIES_D, FEEDS_D } from "./disenos_d.mjs";
import { STORIES_E, FEEDS_E } from "./disenos_e.mjs";
import { STORIES_F, FEEDS_F } from "./disenos_f.mjs";
import { STORIES_N, FEEDS_N } from "./disenos_n.mjs";

export const CORRIDOR_ORDER = ["CLVE", "CLVE", "CLPE", "CLVE", "CLCO", "PEVE", "CLVE", "COVE", "TODOS", "CLVE"];
export const SETS = {
  A: { stories: ["S01", "S02", "S03", "S04", "S05", "S06", "S07", "S08", "S09", "S10"].map((k) => STORIES[k]), feed: FEEDS.F1, feedTipo: "uno" },
  F: { stories: ["F01", "F02", "F03", "F04", "F05", "F06", "F07", "F08", "F09", "F10"].map((k) => STORIES_F[k]), feed: FEEDS_F.F6, feedTipo: "tres", conGraficos: true }, // martes (gráficos de bolsa)
  E: { stories: ["E01", "E02", "E03", "E04", "E05", "E06", "E07", "E08", "E09", "E10"].map((k) => STORIES_E[k]), feed: FEEDS_E.F5, feedTipo: "uno" }, // lunes
  D: { stories: ["D01", "D02", "D03", "D04", "D05", "D06", "D07", "D08", "D09", "D10"].map((k) => STORIES_D[k]), feed: FEEDS_D.F4, feedTipo: "tres" }, // sábado
  C: { stories: ["C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08", "C09", "C10"].map((k) => STORIES_C[k]), feed: FEEDS_C.F3, feedTipo: "uno" }, // viernes
  N: { stories: ["N01", "N02", "N03", "N04", "N05", "N06", "N07", "N08", "N09", "N10"].map((k) => STORIES_N[k]), feed: FEEDS_N.F7, feedTipo: "uno" }, // piloto SET × VezMoney (02-12-2026), aún sin día asignado
  B: { stories: ["B01", "B02", "B03", "B04", "B05", "B06", "B07", "B08", "B09", "B10"].map((k) => STORIES_B[k]), feed: FEEDS.F2, feedTipo: "tres" }, // jueves
};
// ── Reorganización del 03-12-2026 (pedido de Francisco: sin diseños nuevos, solo reordenar) ──
// Semanas 1 y 3 del mes (días 1–7, 15–21 y 29–31): cada día usa sus diseños, pero los que rindieron bajo en Metricool
// (más salidas y menos toques hacia atrás, 27-10 al 1-12) se reemplazan por los que mejor rindieron EN EL MISMO CORREDOR.
// El martes (ex juego F de gráficos) se arma con los mejores, sobre todo los del viernes, que es el día más lejano.
// Semanas 2 y 4 (días 8–14 y 22–28): el juego N (SET × VezMoney) todos los días, con su feed F7.
const ALL = { ...STORIES, ...STORIES_B, ...STORIES_C, ...STORIES_D, ...STORIES_E, ...STORIES_N };
const armar = (ids) => ids.map((k) => ALL[k]);
export const SEMANA13 = {
  E: ["B01", "E02", "E03", "E04", "E05", "E06", "C07", "E08", "S09", "C02"], // lunes  (fuera E01, E07, E09, E10)
  T: ["C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08", "S09", "B01"], // martes (los mejores)
  A: ["S01", "S02", "S03", "S04", "S05", "S06", "S07", "S08", "S09", "C04"], // miércoles (fuera S10)
  B: ["B01", "S02", "B03", "C04", "E05", "E06", "C07", "B08", "S09", "C02"], // jueves (fuera B02, B04, B05, B06, B07, B09, B10)
  C: ["C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08", "S09", "E02"], // viernes (fuera C09, C10)
  D: ["D01", "D02", "D03", "D04", "D05", "D06", "D07", "D08", "S09", "C02"], // sábado (fuera D09, D10)
};
for (const [k, ids] of Object.entries(SEMANA13)) SETS[`${k}13`] = { ...(SETS[k] || SETS.B), stories: armar(ids) };
SETS.T13.feed = SETS.B.feed; SETS.T13.feedTipo = "tres"; // martes: feed de tres corredores (Venezuela + Colombia + Perú)

export const listo = (k) => !!(SETS[k] && SETS[k].stories && SETS[k].stories.every(Boolean) && SETS[k].feed);
