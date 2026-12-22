// Tema: "acik" (varsayılan), "sistem" (prefers-color-scheme), "koyu". aa2:tema'da saklanır.
// Eski sitenin ayar-tema anahtarı yalnız eski cam/sade temaları tutuyordu; yeni sitede karşılığı yok, sistem kabul edilir.
import { oku, yaz } from "./durum.js";

export const TEMALAR = [
  { id: "sistem", ad: "Sistem", ikon: "oto" },
  { id: "acik", ad: "Açık", ikon: "gunes" },
  { id: "koyu", ad: "Koyu", ikon: "ay" },
];

export const tema = () => {
  const secim = oku("tema", "acik");
  return TEMALAR.some((t) => t.id === secim) ? secim : "acik";
};
export function temaUygula(t = tema()) {
  if (t === "acik" || t === "koyu") document.documentElement.dataset.tema = t;
  else delete document.documentElement.dataset.tema;
}
export function temaSec(t) { yaz("tema", t); temaUygula(t); }
