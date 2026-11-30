/* easyplay: Startseite am iPad hochkant (App-Ansicht), kompakter nach Dejans Wahl vom 30.11.
   Karussell rund 390 statt 600 px hoch (iPad Air), grosser Titel mit dem goldenen Knopf direkt darunter,
   Entdecken und Wochen-Challenge nebeneinander als Glanz-Kacheln, alles ohne Scrollen.
   Eigene Datei, damit stil.js unverändert bleibt. Gilt nur für #app > .ap-heute
   unter @media (min-width:700px) and (orientation:portrait); Handy und iPad quer bleiben, wie sie sind.
   Die Zusätze (Knopf «Öffnen»/«Mitmachen», Kind, Titel der Woche) sind sonst unsichtbar. */
(function(){
"use strict";
const E = "img/grafik/entdecken/", K = "img/kids/";
const P = "html:root body.ep-app #app > .ap-heute";
const KARTE = `${P} > :is(.x-app,.ap-woche,.ap-fakt)`;
const css = document.createElement("style"); css.id = "ep-ipadstart-css";
css.textContent = `
.ap-heute .ips-los,.ap-heute .ips-kind,.ap-heute .ips-titel{display:none}
@media (min-width:700px) and (orientation:portrait){
/* Raster: Begrüssung, Karussell, «Dein Tag», Kacheln, zwei Karten. Karussell und Karten teilen sich den Rest. */
${P}{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto auto minmax(0,.94fr);gap:14px 16px}
${P} > *{grid-column:1/-1;min-width:0}
${KARTE}{grid-column:auto;grid-row:5}
${P}:not(:has(> .ap-woche)) > :is(.x-app,.ap-fakt),${P}:not(:has(> :is(.x-app,.ap-fakt))) > .ap-woche{grid-column:1/-1}
${P}:not(:has(> :is(.x-app,.ap-woche,.ap-fakt))){grid-template-rows:auto minmax(0,1fr) auto auto}
${P} > .ap-gruss{margin:0!important;align-self:start}
${P} > .ap-karu{margin:0!important;min-height:0!important}

/* Karussell: Inhalt mittig, Knopf direkt unter dem Text, alles etwas grösser */
${P} .ap-karu .ap-held .apht{justify-content:center!important}
${P} .ap-karu .ap-held h1{font-size:clamp(40px,5.8vw,60px)!important;line-height:1.02!important}
${P} .ap-karu .ap-held .aph-klein{font-size:clamp(30px,4.2vw,42px)!important;line-height:1.08!important}
${P} .ap-karu .ap-held :is(.apzahlen,.aph-text){font-size:17px!important;line-height:1.3!important}
${P} .ap-karu .ap-held .aphoi{font-size:15px!important}
${P} .ap-karu .ap-held .ap-weissbtn{margin-top:16px!important;height:56px!important;border-width:15px 26px!important;border-image-width:15px 26px!important;font-size:19px!important;gap:8px!important}
${P} .ap-karu .ap-held .ap-weissbtn svg{width:18px;height:18px}

/* Zwei Karten nebeneinander auf Dejans Glanz-Kacheln: Entdecken violett, Wochen-Challenge rot */
${KARTE}{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:0!important;
  height:auto!important;min-height:0!important;margin:0!important;padding:4px 6px!important;box-sizing:border-box!important;overflow:visible!important;
  background:none!important;border:0 solid transparent!important;border-width:26px!important;border-radius:30px!important;
  border-image:url("${E}kachel-06.webp?v=3") 46 fill / 26px stretch!important;box-shadow:0 16px 26px -16px rgba(40,20,110,.65)!important;
  color:#fff!important;text-align:left!important;animation:none!important;filter:none!important}
${P} > .ap-woche{border-image-source:url("${E}kachel-02.webp?v=3")!important}
${KARTE}::before,${KARTE}::after{display:none!important;content:none!important}
${KARTE} > svg{display:none!important}
${KARTE} :is(.x-a-txt,.aptx){position:relative;z-index:2;display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:10px!important;flex:1 1 auto!important;min-height:0!important;width:100%!important;max-width:none!important;height:auto!important}
${KARTE} :is(.x-a-txt,.aptx) > small{display:inline-block!important;width:auto!important;margin:0!important;padding:5px 12px!important;border-radius:999px!important;background:rgba(255,255,255,.24)!important;
  color:#fff!important;font:800 12px/1.2 Lexend,system-ui,sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase!important;text-shadow:none!important;white-space:nowrap}
${P} > .x-app .x-a-txt > b,${P} > .ap-woche .ips-titel{display:block!important;margin:0!important;color:#fff!important;font:700 clamp(30px,4.3vw,44px)/1.05 Fredoka,system-ui,sans-serif!important;
  text-shadow:0 2px 8px rgba(20,8,60,.35)!important;overflow-wrap:break-word;hyphens:auto}
${P} > .ap-woche .ips-titel{font-size:clamp(26px,3.7vw,38px)!important;display:-webkit-box!important;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;max-width:100%}
${P} > .ap-woche .aptx > b:not(.ips-titel){display:none!important}
${P} > .x-app .x-a-emo{display:flex!important;flex-wrap:nowrap;gap:6px!important;width:100%;max-width:100%}
${P} > .x-app .x-a-emo i{flex:0 0 auto;width:min(40px,calc((100% - 36px) / 7))!important;height:auto!important;aspect-ratio:1}
@supports not (aspect-ratio:1){${P} > .x-app .x-a-emo i{width:34px!important;height:34px!important}}
${P} > .ap-woche .apbar{display:block;width:62%!important;height:10px!important;border-radius:5px!important;background:rgba(255,255,255,.28)!important;margin:2px 0 0!important}
${P} > .ap-woche .apz{max-width:100%;font:600 14px/1.35 Lexend,system-ui,sans-serif!important;color:#fff!important}
${KARTE} .ips-los{display:inline-flex!important;align-items:center;gap:6px;margin-top:auto!important;padding:10px 18px;border-radius:999px;background:#fff;color:#2B1A73!important;
  font:700 17px/1 Fredoka,system-ui,sans-serif;text-shadow:none!important;box-shadow:0 3px 0 rgba(20,8,60,.2);white-space:nowrap}
${KARTE} .ips-los::after{content:"›";font-size:20px;line-height:.8}
${KARTE} > img:not(.ips-kind){display:none!important}
${KARTE} > .ips-kind{display:block!important;position:absolute!important;right:-12px!important;bottom:-16px!important;left:auto!important;top:auto!important;z-index:1;
  height:56%!important;width:auto!important;max-width:52%!important;object-fit:contain;object-position:bottom right;pointer-events:none;filter:drop-shadow(0 8px 12px rgba(30,10,80,.3))}
${KARTE}:active{transform:translateY(2px)}
}`;
document.head.appendChild(css);

/* Zusätze in die Karten (bleiben ausserhalb vom iPad hochkant unsichtbar). Deutscher Text, i18n.js übersetzt ihn. */
/* loading="lazy": auf Handy und iPad quer bleibt das Bild unsichtbar und wird so gar nicht geladen */
function bild(datei){ const i = document.createElement("img"); i.className = "ips-kind"; i.loading = "lazy"; i.src = K + datei; i.alt = ""; i.draggable = false; i.setAttribute("aria-hidden", "true"); return i; }
function los(text){ const s = document.createElement("span"); s.className = "ips-los"; s.setAttribute("aria-hidden", "true"); s.textContent = text; return s; }
function zusaetze(){
  const ap = document.querySelector("#app > .ap-heute"); if(!ap) return;
  const x = ap.querySelector(":scope > .x-app");
  if(x && !x.querySelector(".ips-los")){ (x.querySelector(".x-a-txt") || x).appendChild(los("Öffnen")); x.appendChild(bild("duo-winken.webp")); }
  const w = ap.querySelector(":scope > .ap-woche");
  if(w && !w.querySelector(".ips-los")){
    const t = w.querySelector(".aptx") || w;
    /* Titel nur mit dem Thema (ohne «Thema der Woche:»), Ersatz: der bisherige Text */
    let name = ""; try{ const d = window.EP_START && EP_START.woche(); name = d && d.thema ? d.thema.name : ""; }catch(e){}
    const alt = t.querySelector(":scope > b");
    const b = document.createElement("b"); b.className = "ips-titel"; b.textContent = name || (alt ? alt.textContent : "");
    const s = t.querySelector(":scope > small"); if(s) s.after(b); else t.prepend(b);
    t.appendChild(los("Mitmachen")); w.appendChild(bild("lumi-zeigen.webp"));
  }
}
const app = document.getElementById("app");
if(app) new MutationObserver(() => { try{ zusaetze(); }catch(e){} }).observe(app, {childList:true, subtree:true});
try{ zusaetze(); }catch(e){}
})();
