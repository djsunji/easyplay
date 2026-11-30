// Beim Bau des Docker-Abbilds (und von app/www-bauen.py): Fragen nach Stufe aufteilen, damit die Website
// zuerst nur die Fragen der gewählten Stufe laden muss und den Rest im Hintergrund holt (index.html, ladeFragenStufen).
// Aufruf: node server/fragenstufen.js <wurzel>   (liest <wurzel>/fragen-*.json und welten/i18n/<sprache>/q-*.json)
// Ergebnis in <wurzel>/stufen/: fragen-index.json (Liste der Teile), fragen-<stufe>-<n>.json (deutsch, Liste wie fragen-*.json)
// und fragen-<sprache>-<stufe>-<n>.json (Übersetzungen, Objekt Nummer → Übersetzung wie q-*.json).
// Die Teile werden nicht ins Repo eingecheckt (.gitignore), sie entstehen immer neu aus den Quelldateien.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const WURZEL = process.argv[2] || ".";
const ZIEL = join(WURZEL, "stufen");
const TEIL = 3_000_000;   // Zielgrösse eines Teils (Bytes, ungepackt): kurz genug zum Einlesen ohne Ruckeln
const STUFEN = [1, 2, 3];

/* Dieselbe Liste wie die Website (config.js, fragenDateien), sonst alle fragen-<n>.json */
function quellDateien() {
  try {
    const cfg = readFileSync(join(WURZEL, "config.js"), "utf8");
    const m = /fragenDateien\s*:\s*\[([^\]]*)\]/.exec(cfg);
    if (m) { const l = [...m[1].matchAll(/"([^"]+\.json)"/g)].map(x => x[1]); if (l.length) return l; }
  } catch (e) {}
  return readdirSync(WURZEL).filter(n => /^fragen-\d+\.json$/.test(n)).sort((a, b) => parseInt(a.slice(7)) - parseInt(b.slice(7)));
}
/* Gleiche Prüfung wie die Website beim Laden */
const gueltig = f => f && f.t && f.q && Array.isArray(f.a) && f.a.length === 4 && f.l >= 1 && f.l <= 3;

/* Liste in Teile von höchstens TEIL Bytes schneiden (JSON-Text je Eintrag schon fertig) */
function teilen(texte, offen, zu) {
  const teile = []; let akt = [], gr = 2;
  for (const t of texte) {
    const b = Buffer.byteLength(t) + 1;
    if (akt.length && gr + b > TEIL) { teile.push(offen + akt.join(",") + zu); akt = []; gr = 2; }
    akt.push(t); gr += b;
  }
  if (akt.length) teile.push(offen + akt.join(",") + zu);
  return teile;
}
const index = { v: 1, anzahl: {}, n: {}, de: {} };   // anzahl: deutsche Fragen je Stufe, n: Übersetzungen je Sprache
const summe = createHash("sha1");
let dateien = 0, bytes = 0;
function schreiben(name, text) { writeFileSync(join(ZIEL, name), text); summe.update(name).update(text); dateien++; bytes += Buffer.byteLength(text); }

if (existsSync(ZIEL)) rmSync(ZIEL, { recursive: true, force: true });
mkdirSync(ZIEL, { recursive: true });

/* 1. Deutsch: Reihenfolge der Quelldateien bleibt erhalten (aufsteigende Nummern) */
const stufeVon = new Map();          // Nummer → Stufe (für die Übersetzungen)
const nachStufe = { 1: [], 2: [], 3: [] };
const quellen = quellDateien();
let gesamt = 0, ungueltig = 0;
for (const q of quellen) {
  const liste = JSON.parse(readFileSync(join(WURZEL, q), "utf8"));
  if (!Array.isArray(liste)) throw new Error(q + " ist keine Liste");
  for (const f of liste) {
    if (!gueltig(f)) { ungueltig++; continue; }
    nachStufe[f.l].push(JSON.stringify(f)); gesamt++;
    if (f.nr != null) stufeVon.set(+f.nr, f.l);
  }
}
if (gesamt < 1000) throw new Error("zu wenige Fragen gefunden: " + gesamt);
for (const l of STUFEN) {
  index.anzahl[l] = nachStufe[l].length;
  index.de[l] = teilen(nachStufe[l], "[", "]").map((t, i) => { const n = `fragen-${l}-${i + 1}.json`; schreiben(n, t); return n; });
  nachStufe[l] = null;
}

/* 2. Übersetzungen (welten/i18n/index.json): gleiche Aufteilung nach der Stufe der deutschen Frage.
   Nummern ohne deutsche Frage kommen in «x» und werden mit dem Rest geladen. */
let i18n = {};
try { i18n = JSON.parse(readFileSync(join(WURZEL, "welten/i18n/index.json"), "utf8")); } catch (e) {}
const meldung = [];
for (const sp of Object.keys(i18n).filter(k => /^[a-z]{2}$/.test(k) && Array.isArray(i18n[k]))) {
  const eimer = { 1: [], 2: [], 3: [], x: [] };
  let n = 0;
  for (const d of i18n[sp]) {
    if (!/^[a-z0-9_\-]+\.json$/i.test(d)) continue;
    let obj; try { obj = JSON.parse(readFileSync(join(WURZEL, "welten/i18n", sp, d), "utf8")); } catch (e) { throw new Error(`welten/i18n/${sp}/${d}: ${e.message}`); }
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) continue;
    for (const k of Object.keys(obj)) {
      const x = obj[k]; if (!x || typeof x.q !== "string" || !Array.isArray(x.a) || x.a.length < 2) continue;   // gleiche Prüfung wie i18n.js
      const l = stufeVon.get(+k); (eimer[l] || eimer.x).push(JSON.stringify(k) + ":" + JSON.stringify(x)); n++;
    }
  }
  index[sp] = {}; index.n[sp] = n;
  for (const l of [...STUFEN, "x"]) {
    if (!eimer[l].length) continue;
    index[sp][l] = teilen(eimer[l], "{", "}").map((t, i) => { const nm = `fragen-${sp}-${l}-${i + 1}.json`; schreiben(nm, t); return nm; });
  }
  meldung.push(`${sp} ${n} (ohne deutsche Frage: ${eimer.x.length})`);
}

index.stand = summe.digest("hex").slice(0, 12);
writeFileSync(join(ZIEL, "fragen-index.json"), JSON.stringify(index));
console.log(`Fragen nach Stufe: ${gesamt} Fragen (${STUFEN.map(l => "Stufe " + l + ": " + index.anzahl[l]).join(", ")}${ungueltig ? ", " + ungueltig + " ungültig" : ""}), ` +
  `Übersetzungen ${meldung.join(", ") || "keine"}; ${dateien} Teile, ${(bytes / 1e6).toFixed(1)} MB, Stand ${index.stand}`);
