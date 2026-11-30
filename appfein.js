/* easyplay: Feinschliff der App-Ansicht (Handy und iPad, body.ep-app), 26.10.
   Lädt als letztes Skript. Nur CSS-Überschreibungen und kleine Eingriffe nach dem Zeichnen:
   Begrüssung «Hoi Name» ohne Logo, Ton und Sprache ganz rechts, Karussell kleiner, Startseite ohne Scrollen,
   Grafiken nicht per langem Drücken speicherbar, Entdecken- und Themen-Grafiken, Impressum nur im Profil,
   Bibliothek ohne Scrollen, schönere Stufenwahl, kompakte Zeitreise, Politik und Training/Test. */
(function(){
"use strict";
const app = () => document.body.classList.contains("ep-app");
const G = "img/app2/";

/* ---------- Stil ---------- */
const css = document.createElement("style"); css.id = "ep-appfein";
css.textContent = `
/* Grafiken: kein Speichern per langem Drücken, kein Ziehen */
body.ep-app img,body.ep-app .ap-held,body.ep-app .ap-karu{-webkit-touch-callout:none!important;-webkit-user-select:none!important;user-select:none!important;-webkit-user-drag:none!important}
body.ep-app .ap img,body.ep-app .ap-held img,body.ep-app .st-kids,body.ep-app .ap-libkids img,body.ep-app #epTabs img,body.ep-app .x-app img,body.ep-app .wk2-kids,body.ep-app button img{pointer-events:none}

/* Impressum und Datenschutz nur im Profil */
html body.ep-app footer.eplegal{display:none!important}

/* ---- Startseite: Begrüssung, Ton und Sprache rechts ---- */
html body.ep-app .ap-heute{position:relative;overflow:hidden!important;overscroll-behavior:none}
/* Nie Text abschneiden (Dejan 04.11.): Themen-Chips dürfen zweizeilig werden statt «…», Bibliothek-Kachel am iPad quer über die ganze Breite */
html body.ep-app .ap-ber .apc .apcn{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:normal;hyphens:manual;line-height:1.12!important}
@media (min-width:1000px) and (orientation:landscape){html body.ep-app .ap-unten > .ap-bibk{grid-column:1/-1}}
html body.ep-app .ap-heute.af-karu-eng .ap-held .apht h1{font-size:20px!important;line-height:1.1!important}html body.ep-app .ap-heute.af-karu-eng .ap-held .apht .apzahlen{font-size:11.5px!important}html body.ep-app .ap-heute.af-karu-eng .ap-held .apht .aphoi{display:none!important}
html body.ep-app .ap-heute .ap-gruss .ap-logo{display:none!important}
html body.ep-app .ap-heute .ap-gruss > span{display:none!important}
html body.ep-app .ap-heute .ap-gruss > b{padding-right:110px!important;white-space:nowrap;overflow:hidden!important;text-overflow:ellipsis;font-size:32px}
html body.ep-app .ap-heute > .xs-knopf,html body.ep-app .ap-heute > .xui-knopf{position:absolute!important;left:auto!important;top:2px!important;visibility:visible!important;margin:0!important}
html body.ep-app .ap-heute > .xui-knopf{right:4px!important}
html body.ep-app .ap-heute > .xs-knopf{right:54px!important}
@media (min-width:700px){html body.ep-app .ap-heute .ap-gruss > b{font-size:44px}html body.ep-app .ap-heute > .xs-knopf,html body.ep-app .ap-heute > .xui-knopf{top:8px!important}}

/* ---- Karussell: Text und Knopf kleiner, nichts wird abgeschnitten ---- */
html body.ep-app .ap-held .apht{width:58%;gap:4px;justify-content:center;min-height:0;overflow:hidden}
html body.ep-app .ap-held2 .apht{width:62%}
html body.ep-app .ap-held.hs-start .apht{width:50%}
html body.ep-app .ap-held h1{font-size:clamp(24px,7vw,46px)!important;line-height:1.02!important}
html body.ep-app .ap-held .aph-klein{font-size:clamp(17px,5vw,30px)!important;line-height:1.1!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
html body.ep-app .ap-held .aphoi{font-size:12px!important;line-height:1.2;display:flex!important;align-items:center;gap:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body.ep-app .ap-held .aph-ic{flex:none;transform:scale(.85);transform-origin:left center}
html body.ep-app .ap-held .apzahlen,html body.ep-app .ap-held .aph-text{font-size:12.5px!important;line-height:1.25!important;display:block!important;-webkit-line-clamp:none!important;line-clamp:none!important;overflow:visible!important}
html body.ep-app .ap-held .ap-weissbtn{margin-top:6px!important;padding:7px 14px!important;min-height:0!important;height:auto!important;font-size:14px!important;line-height:1.2!important;border-radius:999px!important;gap:6px;box-shadow:0 4px 0 rgba(27,34,64,.25)!important;flex:none;white-space:nowrap}
html body.ep-app .ap-held .ap-weissbtn svg{width:14px;height:14px}
@media (min-width:700px){html body.ep-app .ap-held .ap-weissbtn{font-size:17px!important;padding:10px 20px!important}html body.ep-app .ap-held .aphoi{font-size:15px!important}html body.ep-app .ap-held .apzahlen,html body.ep-app .ap-held .aph-text{font-size:15px!important}}

/* ---- Entdecken mit neuer Grafik ---- */
html body.ep-app .ap-heute .x-app{background:url(${G}entdecken.webp) center/100% 100% no-repeat!important;border:0!important;box-shadow:0 14px 28px -16px rgba(80,40,200,.7)!important}
html body.ep-app .ap-heute .x-app::before,html body.ep-app .ap-heute .x-app::after{display:none!important}

/* ---- Themen: Grafiken der Bereiche ---- */
html body.ep-app .ap-themen .apb{background-color:transparent!important;background-position:center!important;background-size:100% 100%!important;background-repeat:no-repeat!important;border:0!important}
html body.ep-app .ap-themen .apb::before,html body.ep-app .ap-themen .apb::after{display:none!important}
html body.ep-app .ap-themen .apb .apwm{display:none!important}
html body.ep-app .ap-themen .apb[data-af="welt"]{background-image:url(${G}th-welt.webp)!important}
html body.ep-app .ap-themen .apb[data-af="natur"]{background-image:url(${G}th-natur.webp)!important}
html body.ep-app .ap-themen .apb[data-af="geld"]{background-image:url(${G}th-schweiz.webp)!important}
html body.ep-app .ap-themen .apb[data-af="alltag"]{background-image:url(${G}th-alltag.webp)!important}
html body.ep-app .ap-themen .ap-unten [data-x="mix"]{background:url(${G}th-mix.webp) center/100% 100% no-repeat!important;border:0!important}
html body.ep-app .ap-themen .ap-unten [data-x="lib"]{background:url(${G}th-lib.webp) center/100% 100% no-repeat!important;border:0!important}
html body.ep-app .ap-themen .ap-unten [data-x="mix"]::before,html body.ep-app .ap-themen .ap-unten [data-x="lib"]::before,html body.ep-app .ap-themen .ap-unten [data-x="mix"]::after,html body.ep-app .ap-themen .ap-unten [data-x="lib"]::after{display:none!important}
html body.ep-app .ap-themen .ap-unten [data-x="mix"] .apico,html body.ep-app .ap-themen .ap-unten [data-x="lib"] .apico{background:center/contain no-repeat!important;border:0!important;box-shadow:0 6px 12px -6px rgba(0,0,0,.45)!important;border-radius:12px!important}
html body.ep-app .ap-themen .ap-unten [data-x="mix"] .apico{background-image:url(${G}ic-wuerfel.webp)!important}
html body.ep-app .ap-themen .ap-unten [data-x="lib"] .apico{background-image:url(${G}ic-buch.webp)!important}
html body.ep-app .ap-themen .ap-unten [data-x="mix"] .apico svg,html body.ep-app .ap-themen .ap-unten [data-x="lib"] .apico svg{display:none!important}

/* ---- Stufenwahl (Themen) und Stufen-Regler (Unterseiten): gleiche, schönere Form ---- */
html body.ep-app .ap-stufen,html body.ep-app .sbar .sbtns{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:5px!important;padding:5px!important;border-radius:20px!important;background:rgba(22,14,78,.38)!important;border:1.5px solid rgba(255,255,255,.28)!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.18),0 10px 22px -14px rgba(27,20,90,.6)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);overflow:visible!important;width:100%!important;box-sizing:border-box!important;flex-wrap:nowrap!important}
html body.ep-app .ap-stufen > button,html body.ep-app .sbar .sbtns > button{all:unset;box-sizing:border-box;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-width:0!important;width:auto!important;min-height:52px;padding:6px 2px!important;border-radius:15px!important;text-align:center;cursor:pointer;color:#fff!important;font:800 13px/1.1 "Lexend","Fredoka",system-ui,sans-serif!important;letter-spacing:-.01em;background:transparent!important;box-shadow:none!important;transition:background .2s,color .2s,transform .15s,box-shadow .2s;-webkit-tap-highlight-color:transparent;white-space:normal!important;overflow:hidden}
html body.ep-app .ap-stufen > button:active,html body.ep-app .sbar .sbtns > button:active{transform:scale(.95)}
html body.ep-app .ap-stufen > button b{font:800 13px/1.1 "Lexend","Fredoka",system-ui,sans-serif!important;color:inherit!important;white-space:nowrap}
html body.ep-app .ap-stufen > button small{font:600 10px/1.15 "Lexend",system-ui,sans-serif!important;color:inherit!important;opacity:.8;white-space:nowrap}
html body.ep-app .ap-stufen > button .af-se,html body.ep-app .sbar .sbtns > button .ic{font-size:20px!important;line-height:1!important;display:block!important;margin:0 0 2px!important;width:auto!important;height:auto!important}
html body.ep-app .ap-stufen > button[aria-pressed="true"],html body.ep-app .sbar .sbtns > button[aria-pressed="true"]{background:linear-gradient(180deg,#fff,#EEE9FF)!important;color:#3D2AB8!important;box-shadow:0 4px 0 #B9ABFF,0 8px 16px -6px rgba(27,20,90,.55)!important;transform:translateY(-1px)}
html body.ep-app .ap-stufen > button[aria-pressed="true"] small{opacity:.75}
html body.ep-app .sbar{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:6px!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important}
html body.ep-app .sbar .sbtns > button{font-size:12.5px!important;min-height:50px}
html body.ep-app .sbar .sinfo{align-self:flex-start}
@media (max-width:360px){html body.ep-app .ap-stufen > button b,html body.ep-app .sbar .sbtns > button{font-size:11.5px!important}html body.ep-app .ap-stufen > button small{font-size:9px!important}}

/* ---- Bibliothek Startseite: grosser Titel, ohne Kinder, ohne Scrollen ---- */
html body.ep-app.ep-s-lib .ap-libkids{display:none!important}
html body.ep-app.ep-s-lib .ap-kz h1{font-size:28px!important;white-space:nowrap!important;hyphens:none!important;-webkit-hyphens:none!important;overflow:visible!important;line-height:1.05!important;letter-spacing:-.01em}
html body.ep-app.ep-s-lib{overflow:hidden!important;overscroll-behavior:none}
html.ep-af-lib,html.ep-af-lib body{overflow:hidden!important;height:100%}

/* ---- Geschichte: Zeitreise kompakt in zwei Spalten ---- */
html body.ep-app.ep-s-geschmenu .epochs{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}
html body.ep-app.ep-s-geschmenu .epochs .thema{min-height:0!important;padding:12px 10px 12px 12px!important;display:flex!important;flex-direction:row!important;align-items:center!important;gap:10px!important;text-align:left!important;border-radius:20px!important}
html body.ep-app.ep-s-geschmenu .epochs .thema .emo{width:42px!important;height:42px!important;min-width:42px;flex:none;margin:0!important;border-radius:13px!important;font-size:24px!important;display:grid!important;place-items:center}
html body.ep-app.ep-s-geschmenu .epochs .thema .emo .ic{font-size:24px!important}
html body.ep-app.ep-s-geschmenu .epochs .thema b{font-size:14px!important;line-height:1.15!important;display:block}
html body.ep-app.ep-s-geschmenu .epochs .thema .t{display:none!important}
html body.ep-app.ep-s-geschmenu .epochs .thema .n{font-size:11px!important;padding:2px 8px!important;margin-top:4px!important}
html body.ep-app.ep-s-geschmenu .epochs .thema .step{top:6px!important;right:9px!important;font-size:14px!important}
html body.ep-app.ep-s-geschmenu .epochs .thema > span:last-child{min-width:0}
html body.ep-app.ep-s-geschmenu p.label{margin:12px 0 8px!important;display:flex!important;align-items:baseline;gap:8px;flex-wrap:wrap}
html body.ep-app.ep-s-geschmenu p.label span{font-size:17px!important;padding:6px 14px!important}
html body.ep-app.ep-s-geschmenu p.label small{font-size:12px!important;padding:3px 10px!important;color:#1B2240!important;background:rgba(255,255,255,.9)!important}
html body.ep-app.ep-s-geschmenu .bereiche .bereich,html body.ep-app.ep-s-submenu #mixAll{min-height:0!important;padding:12px 14px!important;display:grid!important;grid-template-columns:44px 1fr auto;grid-template-areas:"e h c" "e p p";align-items:center;column-gap:12px;row-gap:2px;text-align:left!important;border-radius:20px!important}
html body.ep-app.ep-s-geschmenu .bereiche .bereich .emo,html body.ep-app.ep-s-submenu #mixAll .emo{grid-area:e;width:44px!important;height:44px!important;margin:0!important;font-size:24px!important;border-radius:13px!important;display:grid!important;place-items:center}
html body.ep-app.ep-s-geschmenu .bereiche .bereich h2,html body.ep-app.ep-s-submenu #mixAll h2{grid-area:h;font-size:17px!important;margin:0!important;line-height:1.15!important}
html body.ep-app.ep-s-geschmenu .bereiche .bereich p,html body.ep-app.ep-s-submenu #mixAll p{grid-area:p;font-size:12px!important;margin:0!important;line-height:1.25!important}
html body.ep-app.ep-s-geschmenu .bereiche .bereich .count-pill,html body.ep-app.ep-s-submenu #mixAll .count-pill{grid-area:c;position:static!important;font-size:11px!important;padding:3px 8px!important;margin:0!important}
html body.ep-app.ep-s-geschmenu .bereiche,html body.ep-app.ep-s-submenu .bereiche{margin-top:10px!important}

/* ---- Kopf der Unterseiten (Bereich, Politik, Geschichte, Training) kompakter ---- */
html body.ep-app.ep-s-geschmenu .bhead,html body.ep-app.ep-s-submenu .bhead,html body.ep-app.ep-s-mode .bhead{margin-bottom:8px!important}
html body.ep-app.ep-s-geschmenu .bhead h1,html body.ep-app.ep-s-submenu .bhead h1,html body.ep-app.ep-s-mode .bhead h1{font-size:22px!important;line-height:1.1!important}
html body.ep-app.ep-s-geschmenu .bhead .emo,html body.ep-app.ep-s-submenu .bhead .emo,html body.ep-app.ep-s-mode .bhead .emo{width:46px!important;height:46px!important;font-size:26px!important}
html body.ep-app.ep-s-submenu .themen{gap:8px!important}

/* ---- Training und gewerteter Test: auf einen Bildschirm ---- */
html body.ep-app.ep-s-mode #app .modes .modes{display:flex!important;flex-direction:column!important;gap:10px!important;margin-top:10px!important}
html body.ep-app.ep-s-mode #app .modes .mode{padding:14px 16px!important;text-align:left!important;border-radius:22px!important;display:grid!important;grid-template-columns:44px 1fr;column-gap:12px;align-items:center;min-height:0!important}
html body.ep-app.ep-s-mode #app .modes .mode > *{grid-column:1/-1}
html body.ep-app.ep-s-mode #app .modes .mode > .em{grid-column:1;grid-row:1/3;width:44px!important;height:44px!important;margin:0!important;font-size:24px!important;border-radius:13px!important;display:grid!important;place-items:center}
html body.ep-app.ep-s-mode #app .modes .mode > .em .ic{font-size:24px!important}
html body.ep-app.ep-s-mode #app .modes .mode > h2{grid-column:2;grid-row:1;font-size:19px!important;margin:0!important;line-height:1.1!important}
html body.ep-app.ep-s-mode #app .modes .mode > h2 + p{grid-column:2;grid-row:2;font-size:12.5px!important;line-height:1.3!important;margin:2px 0 0!important}
html body.ep-app.ep-s-mode #app .modes .mode .pick-lbl{display:none!important}
html body.ep-app.ep-s-mode #app .modes .mode .slider{margin:10px 0 0!important;display:grid!important;grid-template-columns:auto 1fr;align-items:center;column-gap:12px}
html body.ep-app.ep-s-mode #app .modes .mode .slider output{font-size:26px!important;min-width:42px;text-align:center;margin:0!important;line-height:1}
html body.ep-app.ep-s-mode #app .modes .mode .slider input{margin:0!important;width:100%}
html body.ep-app.ep-s-mode #app .modes .mode .slider .sl-scale,html body.ep-app.ep-s-mode #app .modes .mode .slider .help{display:none!important}
html body.ep-app.ep-s-mode #app .modes .mode .counts{display:flex!important;gap:6px!important;margin:8px 0 0!important;flex-wrap:nowrap!important}
html body.ep-app.ep-s-mode #app .modes .mode .counts .cnt{flex:1 1 0;min-width:0!important;height:34px!important;min-height:0!important;padding:0!important;font-size:14px!important}
html body.ep-app.ep-s-mode #app .modes .mode .big{margin-top:10px!important;min-height:0!important;padding:11px 14px!important;font-size:16px!important;width:100%;box-sizing:border-box}
html body.ep-app.ep-s-mode #app .modes .mode.test .punkteinfo{margin:8px 0 0!important;font-size:12.5px!important}
html body.ep-app.ep-s-mode #app .modes .mode.test .punkteinfo summary{padding:6px 10px!important}
html body.ep-app.ep-s-mode #app .modes .mode.test > p:not(:nth-of-type(1)){font-size:12px!important;margin:6px 0 0!important}
html body.ep-app.ep-s-mode .st-kopf{padding:12px 14px!important;margin-bottom:0!important}
html body.ep-app.ep-s-mode .st-kopf .st-kids{display:none!important}
html body.ep-app.ep-s-mode .st-kopf .bhead{margin-bottom:8px!important}
/* ---- Scrollen nur, wenn der Inhalt wirklich länger ist als der Bildschirm ---- */
html.af-fest,html.af-fest body{overflow:hidden!important;overscroll-behavior:none!important;height:100%!important}
html.af-fest body.ep-app{padding-bottom:0!important;min-height:0!important}
html.af-fest body.ep-app #app{min-height:0!important;padding-bottom:0!important}
html.af-fest body.ep-app .wrap{min-height:0!important}
html body.ep-app{box-sizing:border-box}
html body.ep-app #app > .ap-duell,html body.ep-app #app > .ap-profil{overflow:visible!important}

/* ---- Themenauswahl in einem Bereich: farbige Knöpfe, Symbol und Text mittig, 3 pro Reihe ---- */
html body.ep-app .ap-tp .ap-tpage{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:9px!important}
html body.ep-app .ap-tp .thema{all:unset;box-sizing:border-box;position:relative;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;text-align:center!important;gap:5px;min-height:104px;padding:12px 6px 10px!important;border-radius:20px!important;cursor:pointer;-webkit-tap-highlight-color:transparent;color:#fff!important;
  background:radial-gradient(120% 80% at 20% 0%,rgba(255,255,255,.28),transparent 55%),linear-gradient(160deg,color-mix(in srgb,var(--c,#5B6CFF) 82%,#fff),var(--c,#5B6CFF) 55%,color-mix(in srgb,var(--c,#5B6CFF) 78%,#000))!important;
  border:1.5px solid rgba(255,255,255,.45)!important;box-shadow:0 4px 0 color-mix(in srgb,var(--c,#5B6CFF) 60%,#000),0 12px 20px -12px rgba(20,15,60,.55)!important;transition:transform .12s}
html body.ep-app .ap-tp .thema:active{transform:translateY(2px) scale(.98)}
html body.ep-app .ap-tp .thema::before,html body.ep-app .ap-tp .thema::after{display:none!important}
html body.ep-app .ap-tp .thema .emo{all:unset;display:grid!important;place-items:center;width:44px!important;height:44px!important;border-radius:14px!important;background:rgba(255,255,255,.95)!important;box-shadow:0 4px 10px -4px rgba(0,0,0,.35)!important;font-size:24px!important;line-height:1;margin:0!important;flex:none}
html body.ep-app .ap-tp .thema .emo .ic{font-size:24px!important;line-height:1!important;margin:0!important}
html body.ep-app .ap-tp .thema .emo svg,html body.ep-app .ap-tp .thema .emo img{width:26px!important;height:26px!important}
html body.ep-app .ap-tp .thema > span:not(.emo){display:flex!important;flex-direction:column;align-items:center;gap:4px;min-width:0;width:100%}
html body.ep-app .ap-tp .thema b{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font:800 13px/1.15 "Lexend","Fredoka",system-ui,sans-serif!important;color:#fff!important;text-shadow:0 1px 2px rgba(0,0,0,.25);hyphens:auto;-webkit-hyphens:auto;overflow-wrap:anywhere;max-width:100%}
html body.ep-app .ap-tp .thema span.t,html body.ep-app .ap-tp .thema .step{display:none!important}
html body.ep-app .ap-tp .thema span.n{all:unset;font:700 10.5px/1 "Lexend",system-ui,sans-serif!important;color:#fff!important;padding:3px 8px!important;border-radius:999px!important;background:rgba(15,20,48,.28)!important;white-space:nowrap}
html body.ep-app .ap-tp.af-eng1 .thema{min-height:88px;padding:9px 5px 8px!important;gap:4px}
html body.ep-app .ap-tp.af-eng1 .thema .emo{width:36px!important;height:36px!important;font-size:20px!important;border-radius:12px!important}
html body.ep-app .ap-tp.af-eng1 .thema .emo .ic{font-size:20px!important}
html body.ep-app .ap-tp.af-eng2 .thema span.n{display:none!important}
html body.ep-app .ap-tp.af-eng2 .thema{min-height:76px}
@media (min-width:700px){html body.ep-app .ap-tp .ap-tpage{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:14px!important}html body.ep-app .ap-tp .thema{min-height:140px;gap:8px}html body.ep-app .ap-tp .thema .emo{width:60px!important;height:60px!important;font-size:32px!important;border-radius:18px!important}html body.ep-app .ap-tp .thema .emo .ic{font-size:32px!important}html body.ep-app .ap-tp .thema b{font-size:17px!important}html body.ep-app .ap-tp .thema span.n{font-size:12.5px!important}}
@media (max-width:359px){html body.ep-app .ap-tp .thema b{font-size:11.5px!important}}

/* ---- Kopf der Bereich-Seiten kompakter ---- */
html body.ep-app.ep-s-bereich .st-kopf,html body.ep-app.ep-s-submenu .st-kopf,html body.ep-app.ep-s-geschmenu .st-kopf,html body.ep-app.ep-s-chmenu .st-kopf{padding:12px 14px!important;margin-bottom:10px!important}
html body.ep-app.ep-s-bereich .st-kopf .st-kids,html body.ep-app.ep-s-submenu .st-kopf .st-kids,html body.ep-app.ep-s-geschmenu .st-kopf .st-kids,html body.ep-app.ep-s-chmenu .st-kopf .st-kids{display:none!important}
html body.ep-app.ep-s-bereich .bhead{margin-bottom:8px!important}
html body.ep-app.ep-s-bereich .bhead h1{font-size:22px!important;line-height:1.1!important}
html body.ep-app.ep-s-bereich .bhead .emo{width:46px!important;height:46px!important;font-size:26px!important}
html body.ep-app.ep-s-bereich .bdesc{display:none!important}

/* ---- Kleine Bildschirme (wenig Höhe): alles enger, damit nichts scrollt ---- */
@media (max-height:760px) and (max-width:699px){
  html body.ep-app .st-kopf{padding:8px 10px!important;margin-bottom:8px!important}
  html body.ep-app .st-kopf .bhead,html body.ep-app.ep-s-bereich .bhead{margin-bottom:6px!important}
  html body.ep-app .st-kopf .bhead h1,html body.ep-app.ep-s-bereich .bhead h1,html body.ep-app.ep-s-geschmenu .bhead h1,html body.ep-app.ep-s-submenu .bhead h1,html body.ep-app.ep-s-mode .bhead h1{font-size:18px!important}
  html body.ep-app .st-kopf .bhead .emo,html body.ep-app.ep-s-bereich .bhead .emo,html body.ep-app.ep-s-mode .bhead .emo{width:36px!important;height:36px!important;font-size:20px!important;border-radius:11px!important}
  html body.ep-app .sbar .sbtns > button,html body.ep-app .ap-stufen > button{min-height:40px!important;padding:4px 2px!important}
  html body.ep-app .sbar .sbtns > button .ic,html body.ep-app .ap-stufen > button .af-se{font-size:15px!important;margin:0!important}
  html body.ep-app .sbar .sinfo{display:none!important}
  html body.ep-app .ap-kz{min-height:0!important}
  html body.ep-app .ap-tp .ap-tpage{gap:7px!important}
  html body.ep-app .ap-tp .thema{min-height:84px;padding:8px 4px 7px!important;gap:4px;border-radius:16px!important}
  html body.ep-app .ap-tp .thema .emo{width:34px!important;height:34px!important;font-size:19px!important;border-radius:11px!important}
  html body.ep-app .ap-tp .thema .emo .ic{font-size:19px!important}
  html body.ep-app .ap-tp .thema b{font-size:11.5px!important}
  html body.ep-app .ap-tp.af-eng1 .thema{min-height:70px}
  html body.ep-app .ap-tp.af-eng1 .thema .emo{width:28px!important;height:28px!important;font-size:16px!important}
  html body.ep-app .ap-tp.af-eng1 .thema .emo .ic{font-size:16px!important}
  html body.ep-app .ap-tp.af-eng2 .thema{min-height:60px}
  /* Training und Test */
  html body.ep-app.ep-s-mode #app .modes .mode{padding:10px 12px!important}
  html body.ep-app.ep-s-mode #app .modes .mode > h2 + p{display:none!important}
  html body.ep-app.ep-s-mode #app .modes .mode > .em{grid-row:1;width:36px!important;height:36px!important;font-size:20px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .slider{margin-top:6px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .counts .cnt{height:30px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .big{padding:9px 12px!important;font-size:15px!important;margin-top:8px!important}
  html body.ep-app.ep-s-mode #app .modes .mode.test .punkteinfo{display:none!important}
  html body.ep-app.ep-s-mode #app .modes{gap:8px!important;margin-top:6px!important}
  /* Zeitreise */
  html body.ep-app.ep-s-geschmenu .epochs .thema{padding:8px!important}
  html body.ep-app.ep-s-geschmenu .epochs .thema .emo{width:34px!important;height:34px!important;min-width:34px;font-size:19px!important}
  html body.ep-app.ep-s-geschmenu .epochs .thema b{font-size:12.5px!important}
  html body.ep-app.ep-s-geschmenu p.label{margin:8px 0 6px!important}
  html body.ep-app.ep-s-geschmenu p.label small{display:none!important}
  /* Duell und Profil */
  html body.ep-app .ap-duell,html body.ep-app .ap-profil{gap:8px!important}
  html body.ep-app .ap-duell .ap-bereit{min-height:200px!important;padding:14px!important}
  html body.ep-app .ap-duell .ap-bereit p{display:none!important}
  html body.ep-app .ap-duell > .apf,html body.ep-app .ap-duell .ap-zwei > .apf{padding-top:10px!important;padding-bottom:10px!important}
  html body.ep-app .ap-duell .ap-zwei{min-height:0!important}
  html body.ep-app .ap-duell .ap-zwei > .apf{min-height:84px!important}
  html body.ep-app .ap-profil .ap-konto{min-height:0!important;padding:12px 14px!important}
  html body.ep-app .ap-profil .ap-konto p{font-size:12px!important}
  html body.ep-app .ap-profil .ap-stats > *{padding:8px 10px!important;min-height:0!important}
  html body.ep-app .ap-profil .ap-liste > *{padding-top:6px!important;padding-bottom:6px!important;min-height:0!important}
}

/* ---- 30.10.: Dejans neue Knopf-Grafiken auf dem Handy sauber skalieren ---- */
/* Quiz-Leiste: alle fünf Knöpfe passen in die Breite, Grafiken unverzerrt (gleiches Verhältnis der Ränder) */
html body.ep-app.ep-s-quiz #app .qnav{display:flex!important;align-items:center;gap:4px!important;padding:5px!important;flex-wrap:nowrap!important;overflow:hidden}
html body.ep-app.ep-s-quiz #app .qnav #qGrid,html body.ep-app.ep-s-quiz #app .qnav .abgabe:not(:has(.gki)){--gh:42px!important;flex:0 0 auto;min-width:0!important;gap:5px!important;font-size:14px!important}
html body.ep-app.ep-s-quiz #app .qnav #qGrid{flex:1 1 auto!important;min-width:0!important}
html body.ep-app.ep-s-quiz #app .qnav .abgabe:not(:has(.gki)){flex:0 1 auto!important}
html body.ep-app.ep-s-quiz #app .qnav .gki{width:22px!important;height:22px!important}
@media (max-width:440px){
  html body.ep-app.ep-s-quiz #app .qnav .abgabe .tlab,html body.ep-app.ep-s-quiz #app .qnav .abgabe > span:not(.gki){display:none!important}
  html body.ep-app.ep-s-quiz #app .qnav .abgabe:has(.gki){font-size:0!important;gap:0!important}
  html body.ep-app.ep-s-quiz #app .qnav .abgabe:not(:has(.gki)){font-size:13px!important}
  html body.ep-app.ep-s-quiz #app .qnav #qGrid .gki{display:none!important}
}
@media (max-width:370px){html body.ep-app.ep-s-quiz #app .qnav #qGrid,html body.ep-app.ep-s-quiz #app .qnav .abgabe:not(:has(.gki)){--gh:38px!important}}
/* Reiter Frage/Erklärung und 50:50 etwas niedriger */
html body.ep-app #app .card .tabs .tabbtn,html body.ep-app #app .card .tabs .tabbtn[aria-selected="true"]{--gh:46px!important;font-size:15px!important}
html body.ep-app #app .card .tabs .gki{width:28px!important;height:28px!important}
html body.ep-app #app .hlf-j{--gh:42px!important}

/* Köpfe mit Grafik (Bereich, Training/Test): Titel weicht der Grafik aus, Stufenwahl über die volle Breite */
html body.ep-app #app .st-kopf.ep-kopf-natur,html body.ep-app #app .st-kopf.ep-kopf-geld,html body.ep-app #app .st-kopf.ep-kopf-alltag,html body.ep-app #app .st-kopf.ep-kopf-welt{padding:12px!important;border-radius:20px!important}
html body.ep-app #app .st-kopf.ep-kopf-natur .bhead,html body.ep-app #app .st-kopf.ep-kopf-geld .bhead,html body.ep-app #app .st-kopf.ep-kopf-alltag .bhead{padding-right:34%!important;min-height:52px;margin-bottom:10px!important;box-sizing:border-box}
html body.ep-app #app .st-kopf .bhead h1{font-size:clamp(17px,5.2vw,24px)!important;line-height:1.1!important;overflow-wrap:normal;hyphens:manual}
html body.ep-app #app .st-kopf .sbar,html body.ep-app #app .st-kopf .sbar .sbtns{width:100%!important;max-width:100%!important}
html body.ep-app #app .st-kopf.ep-kopf-natur .sbar .sbtns,html body.ep-app #app .st-kopf.ep-kopf-geld .sbar .sbtns,html body.ep-app #app .st-kopf.ep-kopf-alltag .sbar .sbtns,html body.ep-app #app .st-kopf.ep-kopf-welt .sbar .sbtns{background:rgba(18,12,60,.62)!important;border-color:rgba(255,255,255,.35)!important}
html body.ep-app #app .st-kopf .sbar .sbtns > button{white-space:nowrap!important;font-size:12px!important}
@media (max-width:370px){html body.ep-app #app .st-kopf .sbar .sbtns > button{font-size:10.5px!important}}
@media (min-width:700px){html body.ep-app #app .st-kopf .bhead h1{font-size:28px!important}html body.ep-app #app .st-kopf.ep-kopf-natur .bhead,html body.ep-app #app .st-kopf.ep-kopf-geld .bhead,html body.ep-app #app .st-kopf.ep-kopf-alltag .bhead{padding-right:40%!important}}

/* Training/Test mit Dejans Wellen-Boxen: auf dem Handy auf einen Bildschirm (Ränder und goldene Knöpfe im gleichen Verhältnis kleiner) */
@media (max-width:699px){
  html body.ep-app #app .modes>.mode.mode.mode{border-image-width:22px!important;padding:6px 6px!important}
  html body.ep-app #app #startTrain,html body.ep-app #app .startlbl{--gh:48px!important;font-size:16px!important;margin-top:8px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .counts{margin-top:6px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .counts .cnt{height:32px!important}
  html body.ep-app.ep-s-mode #app .modes .mode.test .punkteinfo summary{padding:4px 10px!important;font-size:12px!important}
  html body.ep-app.ep-s-mode #app .modes .mode.test > p{margin:4px 0 0!important;font-size:12px!important;line-height:1.3!important}
  html body.ep-app.ep-s-mode #app .modes{gap:6px!important;margin-top:8px!important}
}
@media (max-width:699px) and (max-height:900px){
  html body.ep-app.ep-s-mode #app .modes .mode:not(.test) > h2 + p{display:none!important}
  html body.ep-app.ep-s-mode #app .modes .mode > .em{grid-row:1!important}
}
@media (max-width:699px) and (max-height:760px){
  html body.ep-app.ep-s-mode #app .modes .mode.test > h2 + p{display:none!important}
  html body.ep-app.ep-s-mode #app .st-kopf .bhead{min-height:40px!important;margin-bottom:6px!important}
}

/* ---- iPad: Platz nutzen statt halbleerer Bildschirm ---- */
@media (min-width:700px){
  html body.ep-app .ap-tp .thema{min-height:var(--af-th,140px)!important}
  html body.ep-app.ep-s-quiz #app .qnav #qGrid{flex:0 1 220px!important;margin:0 auto}
  html body.ep-app.ep-s-quiz #app .qnav{justify-content:space-between}
}
@media (min-width:700px) and (orientation:portrait){
  /* Training/Test untereinander und grösser */
  html body.ep-app.ep-s-mode #app .modes{display:flex!important;flex-direction:column!important;gap:22px!important;margin-top:18px!important}
  html body.ep-app.ep-s-mode #app .modes>.mode.mode.mode{padding:22px 26px!important;column-gap:18px!important;grid-template-columns:64px 1fr!important}
  html body.ep-app.ep-s-mode #app .modes .mode > .em{width:64px!important;height:64px!important;font-size:36px!important}
  html body.ep-app.ep-s-mode #app .modes .mode > h2{font-size:30px!important}
  html body.ep-app.ep-s-mode #app .modes .mode > h2 + p{display:block!important;font-size:17px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .slider{margin-top:16px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .slider output{font-size:38px!important;min-width:64px}
  html body.ep-app.ep-s-mode #app .modes .mode .counts{margin-top:14px!important;gap:12px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .counts .cnt{height:52px!important;font-size:20px!important}
  html body.ep-app #app #startTrain,html body.ep-app #app .startlbl{--gh:72px!important;font-size:22px!important;margin-top:16px!important}
  html body.ep-app.ep-s-mode #app .modes .mode.test .punkteinfo{display:block!important;font-size:16px!important;margin-top:12px!important}
  html body.ep-app.ep-s-mode #app .modes .mode.test > p{font-size:16px!important;margin-top:10px!important}
  /* Quiz grösser */
  html body.ep-app.ep-s-quiz #app .qtop,html body.ep-app.ep-s-quiz #app .qnav,html body.ep-app.ep-s-quiz #app .card{zoom:1.28}
  /* Zeitreise grösser */
  html body.ep-app.ep-s-geschmenu .epochs{gap:16px!important}
  html body.ep-app.ep-s-geschmenu .epochs .thema{min-height:150px!important;padding:18px!important;gap:16px!important}
  html body.ep-app.ep-s-geschmenu .epochs .thema .emo{width:72px!important;height:72px!important;min-width:72px;font-size:40px!important;border-radius:20px!important}
  html body.ep-app.ep-s-geschmenu .epochs .thema .emo .ic{font-size:40px!important}
  html body.ep-app.ep-s-geschmenu .epochs .thema b{font-size:21px!important}
  html body.ep-app.ep-s-geschmenu .epochs .thema .t{display:block!important;font-size:14px!important;margin-top:4px}
  html body.ep-app.ep-s-geschmenu .epochs .thema .n{font-size:14px!important;padding:4px 12px!important;margin-top:8px!important}
  html body.ep-app.ep-s-geschmenu p.label span{font-size:22px!important}
  html body.ep-app.ep-s-geschmenu .bereiche .bereich{min-height:110px!important;padding:20px 22px!important;grid-template-columns:64px 1fr auto!important}
  html body.ep-app.ep-s-geschmenu .bereiche .bereich .emo{width:64px!important;height:64px!important;font-size:36px!important}
  html body.ep-app.ep-s-geschmenu .bereiche .bereich h2{font-size:24px!important}
  html body.ep-app.ep-s-geschmenu .bereiche .bereich p{font-size:15px!important}
}
@media (min-width:1000px) and (orientation:landscape){
  html body.ep-app.ep-s-quiz #app .qtop,html body.ep-app.ep-s-quiz #app .qnav,html body.ep-app.ep-s-quiz #app .card{zoom:1.2}
  html body.ep-app.ep-s-mode #app .modes{gap:22px!important;margin-top:18px!important}
  html body.ep-app.ep-s-mode #app .modes>.mode.mode.mode{padding:22px 24px!important;grid-template-columns:60px 1fr!important;column-gap:16px!important;min-height:420px!important;align-content:center}
  html body.ep-app.ep-s-mode #app .modes .mode > .em{width:60px!important;height:60px!important;font-size:34px!important}
  html body.ep-app.ep-s-mode #app .modes .mode > h2{font-size:28px!important}
  html body.ep-app.ep-s-mode #app .modes .mode > h2 + p{font-size:16px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .slider{margin-top:18px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .slider output{font-size:34px!important;min-width:60px}
  html body.ep-app.ep-s-mode #app .modes .mode .counts{margin-top:16px!important;gap:10px!important}
  html body.ep-app.ep-s-mode #app .modes .mode .counts .cnt{height:50px!important;font-size:19px!important}
  html body.ep-app #app #startTrain,html body.ep-app #app .startlbl{--gh:68px!important;font-size:21px!important;margin-top:18px!important}
  html body.ep-app.ep-s-mode #app .modes .mode.test .punkteinfo{font-size:15px!important;margin-top:14px!important}
  html body.ep-app.ep-s-mode #app .modes .mode.test > p{font-size:15px!important;margin-top:12px!important}
}

/* Welt-Kopf: Deko-Grafik (Globus, Bücher, Kompass) auch in der App, rechts neben dem Titel wie bei den anderen drei Köpfen */
html body.ep-app #app .st-kopf.ep-kopf-welt{position:relative!important;border-image-width:24px!important}
html body.ep-app #app .st-kopf.ep-kopf-welt::after{display:block!important;content:""!important;position:absolute!important;right:10px!important;top:4px!important;bottom:auto!important;height:62%!important;width:44%!important;max-width:none!important;aspect-ratio:auto!important;z-index:0!important;pointer-events:none;background:url("img/grafik/kopf-welt-deko.webp?v=4") right top/contain no-repeat!important}
html body.ep-app #app .st-kopf.ep-kopf-welt .bhead{padding-right:40%!important;min-height:52px;margin-bottom:10px!important;box-sizing:border-box}
@media (min-width:700px){html body.ep-app #app .st-kopf.ep-kopf-welt::after{height:70%!important;width:40%!important;right:18px!important;top:6px!important}}

`;
document.head.appendChild(css);

/* lange Berührung auf Bildern: kein Menü zum Speichern */
document.addEventListener("contextmenu", e => { if(app() && e.target && (e.target.tagName === "IMG" || e.target.closest(".ap-held,.ap-karu,.x-app"))) e.preventDefault(); }, true);
document.addEventListener("dragstart", e => { if(app() && e.target && e.target.tagName === "IMG") e.preventDefault(); }, true);

/* ---------- nach dem Zeichnen ---------- */
const EMO = {1:"🌱", 2:"🚀", 3:"🏅", 4:"🌍"};
function gruss(){
  const b = document.querySelector("#app .ap-heute .ap-gruss > b"); if(!b) return;
  let n = ""; try{ n = (S.profil && S.profil.name) || ""; }catch(e){}
  const t = n ? "Hoi " + n : "Hoi!"; if(b.__epT !== t){ b.textContent = t; b.__epT = t; }   /* nicht mit dem (übersetzten) Text vergleichen, sonst Schleife mit i18n.js */
}
function heuteEinpassen(){
  const ap = document.querySelector("#app > .ap-heute"); if(!ap) return;
  ["ap-woche", "ap-weiter", "ap-fakt"].forEach(k => { const e = ap.querySelector(":scope > ." + k); if(e) e.style.display = ""; });
  ap.classList.remove("af-eng", "af-karu-eng");
  /* Karussell: passt der Inhalt jeder Folie (Titel, Text, Knopf) in ihre Höhe? Sonst würden Texte abgeschnitten.
     Den Abstand über dem Knopf nicht mitzählen: er ist margin-top:auto (stil.js) und füllt nur den freien Platz.
     Vorher galt so jede Folie als zu eng: Wochen-Challenge immer ausgeblendet, Titel klein (30.11.). */
  const karuEng = () => [...ap.querySelectorAll(".ap-karu .ap-held .apht")].some(t => {
    const cs = getComputedStyle(t), gap = parseFloat(cs.rowGap) || 0, kids = [...t.children].filter(k => getComputedStyle(k).display !== "none");
    const noetig = kids.reduce((n, k) => { const kc = getComputedStyle(k); return n + Math.max(k.scrollHeight, k.offsetHeight) + (k.classList.contains("ap-weissbtn") ? 0 : (parseFloat(kc.marginTop) || 0) + (parseFloat(kc.marginBottom) || 0)); }, 0) + gap * Math.max(0, kids.length - 1);
    return noetig > t.clientHeight + 1; });
  const zuViel = () => ap.scrollHeight > ap.clientHeight + 1 || karuEng();
  for(const k of ["ap-weiter", "ap-fakt", "ap-woche"]){ if(!zuViel()) break; const e = ap.querySelector(":scope > ." + k); if(e) e.style.display = "none"; }
  /* immer noch zu eng (sehr kleine Geräte): Folien-Text kompakter statt abschneiden */
  if(karuEng()) ap.classList.add("af-karu-eng");
  ap.scrollTop = 0;
}
function themen(){
  const t = document.querySelector("#app .ap-themen"); if(!t) return;
  t.querySelectorAll(".apb").forEach(b => { const k = b.querySelector(".apb-kopf"); if(k && k.dataset.b && b.dataset.af !== k.dataset.b) b.dataset.af = k.dataset.b; });
  t.querySelectorAll(".ap-stufen > button").forEach(b => { if(!b.querySelector(".af-se")){ const i = document.createElement("span"); i.className = "af-se"; i.setAttribute("aria-hidden", "true"); i.textContent = EMO[b.dataset.s] || ""; b.prepend(i); } });
}
function libSperre(){
  const an = app() && document.body.classList.contains("ep-s-lib");
  document.documentElement.classList.toggle("ep-af-lib", an);
  if(an) scrollTo(0, 0);
}

/* Scrollen sperren, wenn alles Platz hat; Themenknöpfe zuerst verkleinern, damit sie Platz haben */
function unten(){ const t = document.getElementById("epTabs"); let quer = false; try{ quer = matchMedia("(min-width: 1000px) and (orientation: landscape)").matches; }catch(e){}
  if(t && !quer && getComputedStyle(t).display !== "none" && !document.body.classList.contains("ep-ohne")){ const r = t.getBoundingClientRect(); if(r.height) return r.top - 8; }
  return innerHeight - 8; }
function inhaltEnde(){ const a = document.getElementById("app"); if(!a) return 0; let m = 0;
  const geh = el => { for(const k of el.children){ const c = getComputedStyle(k); if(c.display === "none" || c.position === "absolute" || c.position === "fixed") continue;
    const r = k.getBoundingClientRect(); if(r.height) m = Math.max(m, r.bottom + scrollY); } };
  geh(a); return m; }
function themenEinpassen(){
  const tp = document.querySelector("#app .ap-tp"); if(!tp) return;
  tp.classList.remove("af-eng1", "af-eng2");
  const platz = unten() + scrollY;
  if(inhaltEnde() > platz){ tp.classList.add("af-eng1"); if(inhaltEnde() > platz) tp.classList.add("af-eng2"); }
}
function kachelnFuellen(){
  const tp = document.querySelector("#app .ap-tp"); if(!tp) return;
  if(innerWidth < 700){ tp.style.removeProperty("--af-th"); return; }
  tp.style.removeProperty("--af-th");
  const pg = tp.querySelector(".ap-tpage"); const k = pg && pg.querySelector(".thema"); if(!k) return;
  const sp = Math.max(1, getComputedStyle(pg).gridTemplateColumns.split(" ").length), reihen = Math.ceil(pg.querySelectorAll(".thema").length / sp);
  const frei = unten() + scrollY - 12 - inhaltEnde(); if(frei <= 8) return;
  const h = k.getBoundingClientRect().height, neu = Math.min(230, Math.floor(h + frei / reihen));
  if(neu > h) tp.style.setProperty("--af-th", neu + "px");
}
/* Seiten, die nur ein wenig zu lang sind (bis 18 %), werden leicht verkleinert statt gescrollt (2.11., Dejans Wunsch:
   nirgends scrollen, wo man nicht muss). Nicht bei Lese- und Listenseiten, und nur wenn kein anderer Teil schon zoomt. */
const NIE_KLEINER = ["libseite", "libbuch", "libkapitel", "libartikel", "libthema", "board", "historie", "meinetests", "testergebnis", "suche", "done", "checkdone", "quiz", "check", "duellplay", "duellende", "duelllobby", "duellannahme", "duellresultat", "liveplay", "livehost"];
/* Duell (Spiel, Warten, Ende): Seite nie verkleinern und das Scrollen nicht ständig sperren und freigeben.
   Der Bot antwortet weiter und zeichnet das Ende neu, das Spiel ändert die Höhe bei jeder Antwort; das Hin und Her
   von zoom und overflow liess am iPhone den ganzen Bildschirm ruckeln und das Ende nur halb erscheinen (17.11.). */
const DUELL_RUHIG = ["duellplay", "duellende", "duelllobby", "duellannahme", "duellresultat"];
/* Zoom als Klasse mit !important: andere Teile setzen app.style.zoom beim Zeichnen zurück */
(function(){ const c = document.createElement("style"); c.id = "af-kleiner"; c.textContent = "html body.ep-app #app[data-afzoom]{zoom:var(--af-z)!important}"; document.head.appendChild(c); })();
const zoomWeg = a => { delete a.dataset.afzoom; a.style.removeProperty("--af-z"); };
function kleinerMachen(){
  const a = document.getElementById("app"); if(!a) return false;
  let sc = ""; try{ sc = S.screen; }catch(e){}
  if(NIE_KLEINER.includes(sc) || a.style.zoom || document.documentElement.classList.contains("ep-nofit-scroll")) return false;
  scrollTo(0, 0);
  const oben = a.getBoundingClientRect().top, platz = unten() - oben, noetig = inhaltEnde() - oben;
  if(platz <= 0 || noetig <= platz) return false;
  let z = platz / noetig; if(z < .82) return false;
  for(let i = 0; i < 4; i++){
    a.style.setProperty("--af-z", z.toFixed(3)); a.dataset.afzoom = "1";
    if(inhaltEnde() <= unten() + 1) return true;
    z -= .02; if(z < .82) break;
  }
  zoomWeg(a); return false;
}
function scrollWaechter(){
  const h = document.documentElement;
  if(!app() || document.getElementById("reels")){ h.classList.remove("af-fest"); return; }
  const a = document.getElementById("app");
  let sc0 = ""; try{ sc0 = S.screen; }catch(e){}
  if(DUELL_RUHIG.includes(sc0)){ h.classList.remove("af-fest"); if(a && a.dataset.afzoom) zoomWeg(a); return; }
  const y = scrollY; h.classList.remove("af-fest");
  if(a && a.dataset.afzoom) zoomWeg(a);
  try{ themenEinpassen(); }catch(e){}
  try{ kachelnFuellen(); }catch(e){}
  let passt = inhaltEnde() <= unten() + scrollY + 1;
  if(!passt){ try{ passt = kleinerMachen(); }catch(e){} }
  if(passt){ h.classList.add("af-fest"); if(scrollY) scrollTo(0, 0); } else if(y && scrollY !== y) scrollTo(0, y);
}
/* Stufenwahl: lange Bezeichnungen in anderen Sprachen («Tous les niveaux», «toutes les questions») so weit verkleinern,
   dass sie ganz in ihren Knopf passen (vorher abgeschnitten) */
function stufenEinpassen(){
  document.querySelectorAll("#app .ap-stufen > button, #app .sbar .sbtns > button").forEach(btn => {
    const cs = getComputedStyle(btn), frei = btn.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - 2;
    btn.querySelectorAll(":scope > b, :scope > small").forEach(el => {
      el.style.removeProperty("font-size"); el.style.removeProperty("white-space"); el.style.removeProperty("line-height");
      if(frei > 20 && el.scrollWidth > frei){ const fs = parseFloat(getComputedStyle(el).fontSize) || 13, soll = Math.floor(fs * frei / el.scrollWidth * 10) / 10;
        el.style.setProperty("font-size", Math.max(8, soll) + "px", "important");
        /* sehr kleine Handys: auch mit 8 px zu lang, dann auf zwei Zeilen */
        if(soll < 8){ el.style.setProperty("white-space", "normal", "important"); el.style.setProperty("line-height", "1.05", "important"); } }
    });
  });
}
/* Themen-Kacheln der Bereiche: die Fragenzahl («2473 questions», «2473 domande») ist in FR/IT/EN am Handy breiter als die Kachel
   und wurde links und rechts abgeschnitten (30.11.). Dann Innenabstand und Schrift so weit verkleinern, dass die Pille passt. */
function zahlEinpassen(){
  document.querySelectorAll("#app .thema .n").forEach(el => {
    const k = el.closest(".thema"); if(!k) return;
    ["font-size", "padding", "white-space", "line-height"].forEach(p => el.style.removeProperty(p));
    const frei = k.clientWidth - 4; if(frei < 24 || el.offsetWidth <= frei) return;
    el.style.setProperty("padding", "3px 6px", "important");
    const breit = el.offsetWidth; if(breit <= frei) return;
    const fs = parseFloat(getComputedStyle(el).fontSize) || 10.5, soll = Math.floor(fs * (frei - 12) / (breit - 12) * 10) / 10;
    el.style.setProperty("font-size", Math.max(8, soll) + "px", "important");
    if(soll < 8){ el.style.setProperty("white-space", "normal", "important"); el.style.setProperty("line-height", "1.1", "important"); }
  });
}
function alles(){
  if(!app()) { document.documentElement.classList.remove("ep-af-lib", "af-fest"); return; }
  try{ gruss(); }catch(e){}
  try{ stufenEinpassen(); }catch(e){}
  try{ zahlEinpassen(); }catch(e){}
  try{ themen(); }catch(e){}
  try{ libSperre(); }catch(e){}
  requestAnimationFrame(() => { try{ heuteEinpassen(); }catch(e){} try{ scrollWaechter(); }catch(e){} });
}
let zeit = 0;
const bald = () => { clearTimeout(zeit); zeit = setTimeout(alles, 60); };

const vorRender = window.render;
if(typeof vorRender === "function"){
  window.render = function(){ const r = vorRender.apply(this, arguments); try{ alles(); bald(); setTimeout(alles, 400); }catch(e){} return r; };
}
const appEl = document.getElementById("app");
if(appEl){ new MutationObserver(() => { bald(); queueMicrotask(() => { try{ zahlEinpassen(); }catch(e){} }); }).observe(appEl, {childList:true}); try{ new ResizeObserver(() => { clearTimeout(zeit); zeit = setTimeout(() => { try{ zahlEinpassen(); }catch(e){} try{ scrollWaechter(); }catch(e){} }, 80); }).observe(appEl); }catch(e){} }
addEventListener("resize", bald);
addEventListener("orientationchange", bald);
document.addEventListener("ep:sprache", () => setTimeout(alles, 300));   /* übersetzte Texte sind oft länger (Fragenzahl, Stufen) */
try{ alles(); setTimeout(alles, 500); }catch(e){}
})();

/* Gewerteter Test: Hinweis «Registriere dich zuerst» gleich eingerückt wie der übrige Text */
(function(){ const c=document.createElement("style"); c.textContent=`html body.ep-app .ep-regtipp{padding:0 6px 0 56px;margin:6px 0 10px;font-size:13px;line-height:1.35}`; document.head.appendChild(c); })();

/* Handy und iPad: Dejans neue Knöpfe wie am Computer. «Nächste Frage» goldener Grafik-Knopf, «Erklärung» und
   «Zurück» weisse Grafik-Pille (img/grafik/knopf-gold.webp, knopf-zurueck.webp, Neun-Teile-Bild). */
(function(){ const c=document.createElement("style"); c.id="af-neue-knoepfe";
const Q="html.qq-an body.ep-app #app > .card";
c.textContent=`${Q} #next,${Q} #toExplain{all:unset;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;flex:1 1 0;height:54px!important;min-height:0!important;padding:0 4px!important;cursor:pointer;text-align:center;
  background:none!important;border:0 solid transparent!important;border-width:16px 26px!important;border-radius:0!important;box-shadow:none!important;line-height:1.05!important;filter:drop-shadow(0 4px 6px rgba(20,20,60,.3));transition:transform .12s}
${Q} #next{border-image:url("img/grafik/knopf-gold.webp?v=1") 52 87 fill / 16px 26px stretch!important;color:#3A1C00!important;font:700 17px Fredoka,Lexend,system-ui,sans-serif!important;text-shadow:0 1px 0 rgba(255,255,255,.5)}
${Q} #toExplain{border-image:url("img/grafik/knopf-zurueck.webp?v=1") 70 118 fill / 16px 26px stretch!important;color:#28304A!important;font:800 14px Lexend,system-ui,sans-serif!important;white-space:nowrap!important;letter-spacing:-.2px}
${Q} #next:active,${Q} #toExplain:active{transform:translateY(2px)}
${Q} .feedback .row{display:flex!important;gap:10px!important;width:100%;align-items:center}
@media (min-width:700px){${Q} #next,${Q} #toExplain{height:64px!important;border-width:19px 31px!important}
  ${Q} #next{border-image-width:19px 31px!important;font-size:20px!important}${Q} #toExplain{border-image-width:19px 31px!important;font-size:17px!important}}
html body.ep-app #app .ap-kz h1{overflow:visible!important;white-space:normal!important;text-overflow:clip!important;line-height:1.08!important;overflow-wrap:normal}
html body #app .qnav button#qGrid{background-color:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
html body.ep-app .ap-zbtn{height:48px!important;padding:0 6px!important;background:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;border:0 solid transparent!important;border-width:14px 24px!important;border-radius:0!important;
  border-image:url("img/grafik/knopf-zurueck.webp?v=1") 70 118 fill / 14px 24px stretch!important;color:#28304A!important;font:800 15px Lexend,system-ui,sans-serif!important;filter:drop-shadow(0 3px 5px rgba(10,10,40,.35));box-sizing:border-box}
html body.ep-app .ap-zbtn svg{color:#28304A!important;stroke:currentColor}`;
document.head.appendChild(c); })();

/* Handy und iPad: Quiz passt immer auf einen Bildschirm (Frage, Antworten und nach der Antwort auch
   «Erklärung» und «Nächste Frage»). Verkleinert #app mit zoom, Platz für die Rückmeldung ist schon vor der
   Antwort eingerechnet, damit nichts springt. Im Browser bleibt unten Platz für die schwebende Adressleiste. */
(function(){
  const app = document.getElementById("app"); if(!app) return;
  let fbHoehe = 140, fbDuell = 64, schluessel = "", z = 1, laeuft = false;
  function frei(){ try{ if(window.EP_NATIV || navigator.standalone || matchMedia("(display-mode: standalone)").matches) return 8; }catch(e){} return /iPhone|iPad|Android/.test(navigator.userAgent) ? 78 : 12; }
  function einpassen(neu){
    if(laeuft || document.hidden) return; laeuft = true;   /* im Hintergrund meldet iOS falsche Grössen: dann nicht messen */
    try{
      const an = document.body.classList.contains("ep-app") && typeof S !== "undefined" && (S.screen === "quiz" || S.screen === "duellplay") && app.querySelector(".answers");   /* Duell: auch einpassen, sonst ragt die Rückmeldung am iPhone unter die Adressleiste (18.11.) */
      if(!an){ if(app.dataset.qfit){ app.style.zoom = ""; delete app.dataset.qfit; z = 1; } schluessel = ""; return; }   /* nur den eigenen Zoom zurücksetzen (Duell und Themen zoomen selbst) */
      const q = (app.querySelector("h2.question") || {}).textContent || "";
      const duell = S.screen === "duellplay";
      const fb = app.querySelector(duell ? ".dufb" : ".card .feedback");
      if(q === schluessel && !neu && !fb) return;
      app.style.zoom = "";
      const oben = app.getBoundingClientRect().top + scrollY;
      const t0 = app.getBoundingClientRect().top; let unten = 0;
      for(const k of app.children){ if(getComputedStyle(k).position === "fixed") continue; const r = k.getBoundingClientRect(); if(r.height) unten = Math.max(unten, r.bottom); }
      let noetig = Math.max(200, unten - t0 + 10);
      if(fb){ if(duell) fbDuell = Math.max(50, fb.getBoundingClientRect().height + 10); else fbHoehe = Math.max(80, fb.getBoundingClientRect().height + 12); } else noetig += duell ? fbDuell : fbHoehe;
      const hoch = Math.max(window.visualViewport ? visualViewport.height : 0, innerHeight);
      if(hoch < 320) return;                                     /* unplausibel klein (App wechselt gerade): nichts ändern */
      const platz = hoch - oben - frei();
      let w = Math.min(1, platz / noetig); w = Math.max(.55, Math.floor(w * 100) / 100);
      if(q === schluessel && fb && !neu) w = Math.min(w, z);    /* nach der Antwort nur noch kleiner, nie springen */
      z = w; schluessel = q;
      if(w < 1){ app.style.zoom = String(w); app.dataset.qfit = "1"; } else delete app.dataset.qfit;
    }catch(e){} finally{ laeuft = false; }
  }
  new MutationObserver(() => requestAnimationFrame(() => einpassen(false))).observe(app, {childList:true, subtree:true});
  addEventListener("resize", () => einpassen(true));
  if(window.visualViewport) visualViewport.addEventListener("resize", () => einpassen(true));
  /* zurück in die App: neu messen, als wäre die Frage neu (sonst bliebe eine im Hintergrund gemessene, zu kleine Grösse) */
  const zurueck = () => { if(document.hidden) return; [60, 350, 900].forEach(ms => setTimeout(() => { z = 1; einpassen(true); }, ms)); };
  document.addEventListener("visibilitychange", zurueck); addEventListener("pageshow", zurueck); addEventListener("focus", zurueck);
})();

/* Zurück in die App (Handy/iPad): alle Einpass-Regeln (Startseite, Duell, Profil, Themen, Verkleinern) nochmals rechnen lassen,
   weil iOS die Bildschirmgrösse beim Zurückkehren nicht immer neu meldet. */
(function(){
  let t = []; const neu = () => { if(document.hidden) return; t.forEach(clearTimeout); t = [250, 900].map(ms => setTimeout(() => { try{ dispatchEvent(new Event("resize")); }catch(e){} }, ms)); };
  document.addEventListener("visibilitychange", neu); addEventListener("pageshow", neu);
})();

/* Quiz am Handy kompakter, damit weniger verkleinert werden muss: Hinweis zur Vorlesestimme aus,
   Vorlesen-Knopf auf der Zeile des 50:50-Jokers, Abstände enger. */
(function(){ const c=document.createElement("style"); c.id="af-quiz-kompakt";
const Q="html.qq-an body.ep-app #app > .card";
c.textContent=`@media (max-width:700px){
${Q} > .hlf-hinweis{display:none!important}
${Q} > .hlf-joker{justify-content:flex-start!important;margin-top:8px!important}
${Q} > .hlf-joker + .hlf-vlrow{margin-top:-42px!important}
${Q} > .hlf-vlrow{margin-top:6px!important;margin-bottom:0!important}
${Q} > .tabs{margin-bottom:6px!important}
${Q} .answers{gap:7px!important}
${Q} .feedback{margin-top:8px!important;padding:8px 10px!important}
${Q} .feedback p{margin:0 0 6px!important}}
@media (max-width:700px) and (max-height:900px){
html body.ep-app.ep-app #app h2.question.question.af-ganz{margin-left:86px!important;min-height:118px!important;font-size:22px!important;padding-top:12px!important;padding-bottom:12px!important}
html body.ep-app.ep-app #app h2.question.question.af-ganz > .ep-blase-kind{left:-90px!important;width:76px!important;height:132px!important;bottom:-12px!important}
html.qq-an body.ep-app.ep-app #app .answers .ans.ans{font-size:17px!important}
html.qq-an body.ep-app.ep-app #app .answers{gap:6px!important}}`;
document.head.appendChild(c); })();

/* Rückmeldung nach der Antwort («Richtig!» / «Nicht ganz.»): gross und mittig, auf allen Geräten */
(function(){ const c=document.createElement("style"); c.id="af-rueckmeldung";
const F="html body #app > .card .feedback.feedback > p:first-child";
c.textContent=`${F}{display:flex!important;width:100%!important;align-self:stretch!important;box-sizing:border-box;align-items:center!important;justify-content:center!important;flex-wrap:wrap;gap:8px!important;text-align:center!important;
  font:800 22px/1.2 Fredoka,Lexend,system-ui,sans-serif!important;margin:2px 0 10px!important;letter-spacing:.2px}
${F} .ic,${F} svg,${F} img{width:26px!important;height:26px!important;flex:none}
${F} b{font-size:17px!important}
@media (min-width:700px){${F}{font-size:26px!important}${F} .ic,${F} svg,${F} img{width:30px!important;height:30px!important}}`;
document.head.appendChild(c); })();

/* Qeels: Knöpfe rechts (Gefällt mir, Kommentare, Erklärung, Teilen, Vorlesen) immer sichtbar, 2.11.
   Die Knöpfe liegen als Kopie in der festen Ebene #rrailfest (index.html, rlRailFest). Auf dem iPhone kam diese
   Kopie manchmal nicht zustande oder lag ausserhalb des Bildschirms, dann fehlte das Menü ganz. Ein Wächter prüft
   alle 0,5 s, ob die Kopie zum sichtbaren Qeel passt und auf dem Bildschirm liegt, und baut sie sonst neu.
   Klappt das nicht, zeigt jedes Qeel wieder seine eigenen Knöpfe (Klasse af-rail-ok fehlt). Gilt überall. */
(function(){
"use strict";
const st = document.createElement("style"); st.id = "af-qeels-rail";
st.textContent = `#reels:not(.af-rail-ok) .reel > .rrail{visibility:visible!important;pointer-events:auto!important}
#reels:not(.af-rail-ok) #rrailfest{display:none!important}`;
document.head.appendChild(st);
let letzte = "";
function sichtbar(el){
  if(!el || !el.children.length) return false;
  const r = el.getBoundingClientRect();
  return r.width > 10 && r.height > 10 && r.right > 8 && r.left < innerWidth - 8 && r.bottom > 40 && r.top < innerHeight - 40;
}
function pruefen(){
  const o = document.getElementById("reels");
  if(!o || o.hidden || !document.body.classList.contains("reelsauf")) return;
  try{
    const f = document.getElementById("rfeed"); if(!f) return;
    const r = f.getBoundingClientRect(), mass = [r.left, r.top, r.width, r.height].map(Math.round).join(",");
    if(mass !== letzte && typeof rlRailPlatz === "function"){ letzte = mass; rlRailPlatz(); if(typeof rlRailKopie === "function") rlRailKopie(); }
    const akt = typeof rlAktiv === "function" ? rlAktiv() : null;
    if(akt && typeof RL !== "undefined" && RL.railSec !== akt && typeof rlRailFest === "function") rlRailFest();
    let k = document.querySelector("#rrailfest > .rrail");
    if(akt && !sichtbar(k) && typeof rlRailKopie === "function"){ o.classList.add("af-rail-ok"); try{ RL.railOben = null; }catch(x){} rlRailKopie(); k = document.querySelector("#rrailfest > .rrail"); }
    o.classList.toggle("af-rail-ok", sichtbar(k));
  }catch(e){ o.classList.remove("af-rail-ok"); }
}
setInterval(pruefen, 500);
})();

/* Anmelden/Registrieren in der App-Ansicht: Google, Apple und Microsoft in einer Reihe statt 2 + 1, 2.11. */
(function(){ const c=document.createElement("style"); c.id="af-anbieter";
c.textContent=`html body.ep-app #app .provbtns:has(> .sbtn:nth-child(3)):not(:has(> .sbtn:nth-child(4))){grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}
html body.ep-app #app .provbtns:has(> .sbtn:nth-child(3)) .sbtn{font-size:.8rem!important;gap:5px!important;padding:0 4px!important;min-height:42px}
html body.ep-app #app .provbtns:has(> .sbtn:nth-child(3)) .sbtn svg{width:17px!important;height:17px!important}
@media (min-width:700px){html body.ep-app #app .provbtns:has(> .sbtn:nth-child(3)) .sbtn{font-size:.95rem!important;gap:8px!important}}`;
document.head.appendChild(c); })();
