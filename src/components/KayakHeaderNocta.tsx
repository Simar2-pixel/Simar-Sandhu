// @ts-nocheck
/**
 * KayakHeaderNocta — KayakHeaderNocta
 * 100% self-contained: one file, React 18 + the imports below. Fonts load from
 * Google Fonts; images/media load from cdn.header.design.
 *
 *
 */
'use client'
import { gsap } from 'gsap'
import * as THREE from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { useEffect, useRef, useState } from 'react'


const FONTS = ["https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=IBM+Plex+Mono:wght@400;500&display=swap"]

const CSS = String.raw`
.hd-nocta { position: relative; min-height: 100vh; }
.hd-nocta {
  --ink: #020a0c;          
  --ink-2: #071a1f;
  --sea: #123038;          
  --mist: #b9d8d0;         
  --paper: #eef4ef;        
  --neon: #12e3b2;         
  --neon-soft: rgba(18, 227, 178, .16);
  --lamp: #ffb35c;         
  --line: rgba(238, 244, 239, .32);
  --display: "Archivo", system-ui, sans-serif;   
  --mono: "IBM Plex Mono", ui-monospace, monospace;
  --ease: cubic-bezier(.22, 1, .36, 1);
  --gut: clamp(18px, 3.4vw, 48px);
}
.hd-nocta, .hd-nocta * { box-sizing: border-box; margin: 0; padding: 0; }
.hd-nocta { background: var(--ink); }
.hd-nocta {
  position: relative; height: 100vh; height: 100svh;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--display);
  overflow: clip;
  cursor: none;
  -webkit-font-smoothing: antialiased;
}
@media (pointer: coarse) {
.hd-nocta { cursor: auto; }
}
.hd-nocta button { font: inherit; color: inherit; background: none; border: 0; cursor: none; }
.hd-nocta a { color: inherit; text-decoration: none; cursor: none; }
@media (pointer: coarse) {
.hd-nocta button, .hd-nocta a { cursor: pointer; }
}
.hd-nocta .bay { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: pan-y; }
.hd-nocta .vignette {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(1, 6, 8, .55) 100%),
    linear-gradient(180deg, rgba(2, 10, 12, .35) 0%, transparent 18%, transparent 70%, rgba(2, 10, 12, .55) 100%);
}
.hd-nocta .bay-fallback { display: none; }
.hd-nocta.no-gl .bay { display: none; }
.hd-nocta.no-gl .bay-fallback {
  display: grid; place-items: center; position: absolute; inset: 0;
  background: linear-gradient(180deg, #02080a 0%, #0a2228 46%, #123038 50%, #031012 54%, #010506 100%);
  font: 900 18vw/0.8 var(--display); font-stretch: 100%; letter-spacing: .01em;
}
.hd-nocta.no-gl .bay-fallback span {
  grid-area: 1 / 1; transform: translateY(-38%);
  color: transparent; -webkit-text-stroke: 2px rgba(160, 255, 228, .75);
  background: linear-gradient(180deg, rgba(150, 255, 225, .55), rgba(18, 227, 178, .12));
  -webkit-background-clip: text; background-clip: text;
  text-shadow: 0 0 40px rgba(18, 227, 178, .25);
}
.hd-nocta.no-gl .bay-fallback .mirror { transform: translateY(38%) scaleY(-1); opacity: .35; filter: blur(2px); }
.hd-nocta .top {
  position: absolute; left: 0; right: 0; top: 0; z-index: 5;
  display: flex; align-items: center; gap: 28px;
  padding: var(--gut) var(--gut) 0;
}
.hd-nocta .logo { display: flex; align-items: center; gap: 12px; }
.hd-nocta .logo-mark {
  width: 34px; height: 34px; border-radius: 50%; border: 1.5px solid var(--paper);
  display: grid; place-items: center; transition: border-color .4s;
}
.hd-nocta .logo-mark i {
  width: 8px; height: 8px; border-radius: 50%; background: var(--lamp);
  box-shadow: 0 0 12px var(--lamp); transition: transform .5s var(--ease);
}
.hd-nocta .logo:hover .logo-mark { border-color: var(--neon); }
.hd-nocta .logo:hover .logo-mark i { transform: scale(1.6); }
.hd-nocta .logo-word { font-weight: 800; font-stretch: 125%; font-size: 22px; letter-spacing: .02em; }
.hd-nocta .top-note {
  font: 400 11px/1.45 var(--mono); color: var(--mist); letter-spacing: .02em;
  padding-left: 28px; border-left: 1px solid var(--line);
}
.hd-nocta .pills { margin-left: auto; display: flex; gap: 10px; }
.hd-nocta .pill {
  height: 46px; padding: 0 22px; border-radius: 99px; border: 1px solid var(--line);
  display: inline-flex; align-items: center; gap: 10px;
  font-weight: 600; font-stretch: 125%; font-size: 12px; letter-spacing: .1em; text-transform: uppercase;
  background: rgba(2, 10, 12, .18); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  transition: border-color .4s, background .4s, color .4s;
}
.hd-nocta .pill:hover { border-color: var(--paper); background: rgba(238, 244, 239, .08); }
.hd-nocta .pill-icon { width: 46px; padding: 0; justify-content: center; }
.hd-nocta .pill-icon svg { width: 22px; height: 12px; overflow: visible; }
.hd-nocta .pill-icon path { fill: none; stroke: var(--paper); stroke-width: 1.4; stroke-linecap: round; }
.hd-nocta .pill-icon[aria-pressed="true"] { border-color: var(--neon); }
.hd-nocta .pill-icon[aria-pressed="true"] path { stroke: var(--neon); }
.hd-nocta .pill-cta { background: var(--neon); color: var(--ink); border-color: var(--neon); }
.hd-nocta .cta-short { display: none; }
.hd-nocta .pill-cta em { font-style: normal; display: inline-block; transition: transform .5s var(--ease); }
.hd-nocta .pill-cta:hover { background: var(--paper); border-color: var(--paper); }
.hd-nocta .pill-cta:hover em { transform: translateX(4px); }
.hd-nocta .copy {
  position: absolute; left: var(--gut); bottom: calc(var(--gut) * .9); z-index: 4;
  pointer-events: none;
}
.hd-nocta .eyebrow {
  font: 500 11px/1 var(--mono); letter-spacing: .42em; text-transform: uppercase; color: var(--mist);
  margin-bottom: 16px; display: flex; align-items: center; gap: 14px;
}
.hd-nocta .eyebrow::before { content: ""; width: 28px; height: 1px; background: var(--neon); }
.hd-nocta .headline {
  font-weight: 900; font-stretch: 125%; text-transform: uppercase;
  font-size: 96px; 
  line-height: .86; letter-spacing: -.01em;
}
.hd-nocta .hl-row { display: block; overflow: hidden; padding-bottom: .04em; }
.hd-nocta .hl-in { display: inline-block; white-space: nowrap; }
.hd-nocta .headline b {
  font-weight: inherit; color: transparent;
  -webkit-text-stroke: 1.5px var(--neon);
  text-shadow: 0 0 28px rgba(18, 227, 178, .35);
}
.hd-nocta .readout {
  position: absolute; right: var(--gut); bottom: calc(var(--gut) * .9); z-index: 4;
  width: 248px; padding: 16px 18px 0;
  border: 1px solid var(--line); border-radius: 14px;
  background: rgba(2, 12, 14, .42); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  font-family: var(--mono); font-size: 11px; color: var(--mist);
}
.hd-nocta .ro-head { display: flex; justify-content: space-between; text-transform: uppercase; letter-spacing: .16em; }
.hd-nocta .ro-glow { margin: 14px 0 12px; }
.hd-nocta .ro-label { text-transform: uppercase; letter-spacing: .16em; font-size: 10px; }
.hd-nocta .ro-val {
  font: 800 44px/1 var(--display); font-stretch: 125%; color: var(--paper);
  margin-top: 6px; font-variant-numeric: tabular-nums;
}
.hd-nocta .ro-bar { height: 3px; margin-top: 10px; background: rgba(238, 244, 239, .12); border-radius: 2px; overflow: hidden; }
.hd-nocta .ro-bar i { display: block; height: 100%; width: 100%; transform-origin: left; transform: scaleX(.05); background: var(--neon); box-shadow: 0 0 10px var(--neon); }
.hd-nocta .ro-rows { border-top: 1px dashed var(--line); padding: 10px 0; }
.hd-nocta .ro-rows div { display: flex; justify-content: space-between; padding: 3px 0; }
.hd-nocta .ro-rows dd { color: var(--paper); font-variant-numeric: tabular-nums; white-space: nowrap; }
.hd-nocta .ro-stub {
  margin: 0 -18px; padding: 10px 18px; display: flex; justify-content: space-between; align-items: center;
  border-top: 1px dashed var(--line); text-transform: uppercase; letter-spacing: .16em; position: relative;
}
.hd-nocta .ro-stub::before, .hd-nocta .ro-stub::after {        
  content: ""; position: absolute; top: -7px; width: 14px; height: 14px; border-radius: 50%;
  background: var(--ink); border: 1px solid var(--line);
}
.hd-nocta .ro-stub::before { left: -8px; clip-path: inset(0 0 0 50%); }
.hd-nocta .ro-stub::after { right: -8px; clip-path: inset(0 50% 0 0); }
.hd-nocta .ro-stub b { font: 800 16px var(--display); font-stretch: 125%; color: var(--lamp); }
.hd-nocta .hint {
  position: absolute; left: 50%; top: calc(var(--gut) + 74px); transform: translateX(-50%); z-index: 4;
  font: 400 11px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; color: var(--mist);
  white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .8s;
}
.hd-nocta .hint.on { opacity: .85; }
.hd-nocta .hint-touch { display: none; }
@media (pointer: coarse) {
.hd-nocta .hint-desk { display: none; }
.hd-nocta .hint-touch { display: inline; }
}
.hd-nocta .cursor-dot, .hd-nocta .cursor-ring {
  position: fixed; left: 0; top: 0; z-index: 30; pointer-events: none; border-radius: 50%;
  mix-blend-mode: difference;
}
.hd-nocta .cursor-dot { width: 6px; height: 6px; margin: -3px 0 0 -3px; background: #fff; transition: scale .35s var(--ease); }
.hd-nocta .cursor-ring {
  width: 38px; height: 38px; margin: -19px 0 0 -19px; border: 1px solid rgba(255, 255, 255, .7);
  transition: width .4s var(--ease), height .4s var(--ease), margin .4s var(--ease), background .4s, border-color .4s;
}
.hd-nocta .cursor-ring.on-link { width: 70px; height: 70px; margin: -35px 0 0 -35px; background: rgba(255, 255, 255, .12); }
.hd-nocta .cursor-ring.on-cta { width: 60px; height: 60px; margin: -30px 0 0 -30px; border-color: rgba(255, 255, 255, .85); }
.hd-nocta .cursor-dot.on-cta { scale: 0; }
.hd-nocta .cursor-dot.off, .hd-nocta .cursor-ring.off { opacity: 0; }
.hd-nocta .cursor-ring.press { width: 26px; height: 26px; margin: -13px 0 0 -13px; }
@media (pointer: coarse) {
.hd-nocta .cursor-dot, .hd-nocta .cursor-ring { display: none; }
}
.hd-nocta.is-loading .intro-fade, .hd-nocta.is-loading .intro-drop { opacity: 0; }
@media (max-width: 1100px) {
.hd-nocta .top-note { display: none; }
}
@media (max-width: 800px) {
.hd-nocta .top { padding: 16px 16px 0; gap: 12px; }
.hd-nocta .pills .pill:not(.pill-cta):not(.pill-icon) { display: none; }
.hd-nocta .pill { height: 40px; padding: 0 16px; font-size: 11px; }
.hd-nocta .pill-icon { width: 40px; }
.hd-nocta .logo-mark { width: 30px; height: 30px; }
.hd-nocta .logo-word { font-size: 18px; }
.hd-nocta .copy { left: 16px; right: 16px; bottom: 190px; }
.hd-nocta .cta-long { display: none; }
.hd-nocta .cta-short { display: inline; }
.hd-nocta .eyebrow { letter-spacing: .28em; font-size: 10px; margin-bottom: 12px; }
.hd-nocta .readout {
    left: 16px; right: 16px; bottom: 16px; width: auto; padding: 12px 14px 0;
    display: grid; grid-template-columns: 1fr 1fr; column-gap: 16px;
  }
.hd-nocta .ro-head { grid-column: 1 / -1; }
.hd-nocta .ro-at { display: none; }
.hd-nocta .ro-glow { margin: 8px 0 8px; }
.hd-nocta .ro-val { font-size: 30px; }
.hd-nocta .ro-rows { border-top: 0; padding: 8px 0; }
.hd-nocta .ro-stub { grid-column: 1 / -1; margin: 0 -14px; padding: 8px 14px; }
.hd-nocta .hint { top: 70px; font-size: 10px; letter-spacing: .1em; }
}
`

/* static markup — the effect below brings it to life */
const MARKUP = String.raw`
<canvas class="bay" id="bay" aria-hidden="true"></canvas>
<div class="bay-fallback" aria-hidden="true"><span>NOCTA</span><span class="mirror">NOCTA</span></div>
<div class="vignette" aria-hidden="true"></div>
<header class="top">
  <button class="logo" id="logo" aria-label="NOCTA — replay">
    <span class="logo-mark"><i></i></span>
    <span class="logo-word">NOCTA</span>
  </button>
  <p class="top-note intro-fade">Night kayak tours<br>on a glowing bay · since 2014</p>
  <nav class="pills">
    <button class="pill pill-icon intro-drop" id="sound" aria-label="Sound" aria-pressed="false">
      <svg viewBox="0 0 28 12" aria-hidden="true"><path id="wavePath" d="M1 6 L27 6"/></svg>
    </button>
    <a class="pill intro-drop" href="#" data-hover="link">Tours</a>
    <a class="pill intro-drop" href="#" data-hover="link">The bay</a>
    <a class="pill pill-cta intro-drop" href="#" data-hover="cta"><span class="cta-long">Book a paddle</span><span class="cta-short">Book</span><em>→</em></a>
  </nav>
</header>
<section class="copy">
  <p class="eyebrow intro-fade" id="eyebrow">Bioluminescent bay · Night paddles</p>
  <h1 class="headline" id="headline">
    <span class="hl-row"><span class="hl-in">Paddle</span></span>
    <span class="hl-row"><span class="hl-in">through <b>light</b></span></span>
  </h1>
</section>
<aside class="readout intro-fade" id="readout" aria-label="Tonight on the bay">
  <div class="ro-head"><span>Tonight</span><span id="roDate">—</span></div>
  <div class="ro-glow">
    <div class="ro-label">Glow index</div>
    <div class="ro-val"><span id="roGlow">0.00</span></div>
    <div class="ro-bar"><i id="roBar"></i></div>
  </div>
  <dl class="ro-rows">
    <div><dt>Moon</dt><dd>New · 3%</dd></div>
    <div><dt>Water</dt><dd>27.4°C</dd></div>
    <div><dt>Next launch</dt><dd id="roLaunch">21:40</dd></div>
  </dl>
  <div class="ro-stub"><span>Seats left</span><b id="roSeats">06</b></div>
</aside>
<p class="hint" id="hint"><span class="hint-desk">Drag through the water — it glows · click to splash</span><span class="hint-touch">Swipe the water — it glows · tap to splash</span></p>
<div class="cursor-ring off" id="cursorRing"></div>
<div class="cursor-dot off" id="cursorDot"></div>
`

export default function KayakHeaderNocta() {
  // bumping the key remounts the hero, which replays its intro
  const [run, setRun] = useState(0)
  return <Scene key={run} onReplay={() => setRun((n) => n + 1)} />
}

function Scene({ onReplay }) {
  const ref = useRef(null)
  useEffect(() => {
    FONTS.forEach((href) => {
      if (document.querySelector(`link[href="${href}"]`)) return
      const l = document.createElement('link')
      l.rel = 'stylesheet'; l.href = href
      document.head.appendChild(l)
    })
    return runHero(ref.current, onReplay)
  }, [])
  return (
    <>
      <style>{CSS}</style>
      <div ref={ref} className="hd-nocta is-loading" dangerouslySetInnerHTML={{ __html: MARKUP }} />
    </>
  )
}

/* =====================================================================
   The hero's original scripts, run against this component only. `document`
   and `window` below are thin wrappers: queries stay inside the hero, the
   old <html>/<body> is this component's root, and every listener, timer and
   animation frame is released when the component unmounts.
   ===================================================================== */
function runHero(rootEl, onReplay) {
  let alive = true
  const cleanups = [], timers = new Set()
  const G = globalThis, D = G.document
  const __replay = () => { G.scrollTo(0, 0); onReplay() }
  const addEventListener = (t, f, o) => { G.addEventListener(t, f, o); cleanups.push(() => G.removeEventListener(t, f, o)) }
  const removeEventListener = (t, f, o) => G.removeEventListener(t, f, o)
  const requestAnimationFrame = (f) => (alive ? G.requestAnimationFrame(f) : 0)
  const cancelAnimationFrame = (id) => G.cancelAnimationFrame(id)
  const setTimeout = (f, ms, ...a) => { const id = G.setTimeout(() => { timers.delete(id); if (alive) f(...a) }, ms); timers.add(id); return id }
  const setInterval = (f, ms, ...a) => { const id = G.setInterval(() => { if (alive) f(...a) }, ms); timers.add(id); return id }
  const clearTimeout = (id) => { timers.delete(id); G.clearTimeout(id) }
  const clearInterval = (id) => { timers.delete(id); G.clearInterval(id) }
  const isRootSel = (s) => /^\s*(html|body|:root)\s*$/.test(s)
  const document = new Proxy(D, {
    get(t, k) {
      switch (k) {
        case 'documentElement': case 'body': return rootEl
        case 'querySelector': return (s) => (isRootSel(s) ? rootEl : rootEl.querySelector(s))
        case 'querySelectorAll': return (s) => rootEl.querySelectorAll(s)
        case 'getElementById': return (id) => rootEl.querySelector('#' + CSS_ESCAPE(id))
        case 'getElementsByClassName': return (c) => rootEl.getElementsByClassName(c)
        case 'getElementsByTagName': return (n) => rootEl.getElementsByTagName(n)
        case 'addEventListener': return (ty, f, o) => { t.addEventListener(ty, f, o); cleanups.push(() => t.removeEventListener(ty, f, o)) }
        case 'createElement': return (tag, o) => { const el = t.createElement(tag, o); if (String(tag).toLowerCase() === 'img') el.crossOrigin = 'anonymous'; return el }
      }
      const v = Reflect.get(t, k)
      return typeof v === 'function' ? v.bind(t) : v
    },
  })
  const LIBS = { gsap }
  const window = new Proxy(G, {
    get(t, k) {
      if (k in LIBS) return LIBS[k]
      switch (k) {
        case 'document': return document
        case 'addEventListener': return addEventListener
        case 'removeEventListener': return removeEventListener
        case 'requestAnimationFrame': return requestAnimationFrame
        case 'setTimeout': return setTimeout
        case 'setInterval': return setInterval
        case 'clearTimeout': return clearTimeout
        case 'clearInterval': return clearInterval
      }
      const v = Reflect.get(t, k)
      return typeof v === 'function' && /^[a-z]/.test(String(k)) ? v.bind(t) : v
    },
    set(t, k, v) { return Reflect.set(t, k, v) },
  })
  const self = window
  // CDN images are CORS-enabled: ask for it so canvases/WebGL can read them
  const Image = function (w, h) { const i = new G.Image(w, h); i.crossOrigin = 'anonymous'; return i }
  const CSS_ESCAPE = (s) => (G.CSS && G.CSS.escape ? G.CSS.escape(s) : s);
  ;

  /* classic (non-module) scripts share this scope, like globals on a page */

  ;
  const modules = [
      async () => {
        const __m_wordmark = (() => {
        /* NOCTA wordmark: Archivo (wdth 100, wght 900, tracking +70) outlined with fontTools.
         * Kept inline (not loaded as a file) so the hero is one self-contained bundle when embedded.
         * The same SVG is kept as nocta-wordmark.svg in the hero's asset folder; if the word changes, regenerate both. */
        const WORDMARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="74 -700 4141 712"><path d="M74 0V-688H262L476 -441Q485 -431 500.0 -412.0Q515 -393 530.5 -373.5Q546 -354 554 -342L559 -344Q558 -372 558.0 -399.5Q558 -427 558 -441V-688H759V0H572L331 -275Q314 -295 302.0 -311.5Q290 -328 279 -343L274 -341Q275 -322 275.0 -303.0Q275 -284 275 -275V0Z"/><path d="M1319.0 12Q1202.0 12 1119.0 -28.0Q1036.0 -68 992.0 -147.5Q948.0 -227 948.0 -344Q948.0 -462 992.0 -541.0Q1036.0 -620 1119.0 -660.0Q1202.0 -700 1319.0 -700Q1437.0 -700 1520.0 -660.0Q1603.0 -620 1647.0 -541.0Q1691.0 -462 1691.0 -344Q1691.0 -227 1647.0 -147.5Q1603.0 -68 1520.0 -28.0Q1437.0 12 1319.0 12ZM1319.0 -153Q1355.0 -153 1382.5 -164.5Q1410.0 -176 1428.5 -197.0Q1447.0 -218 1456.0 -247.5Q1465.0 -277 1465.0 -312V-376Q1465.0 -411 1456.0 -440.5Q1447.0 -470 1428.5 -491.0Q1410.0 -512 1382.5 -523.5Q1355.0 -535 1319.0 -535Q1283.0 -535 1255.5 -523.5Q1228.0 -512 1210.0 -491.0Q1192.0 -470 1183.0 -440.5Q1174.0 -411 1174.0 -376V-312Q1174.0 -277 1183.0 -247.5Q1192.0 -218 1210.0 -197.0Q1228.0 -176 1255.5 -164.5Q1283.0 -153 1319.0 -153Z"/><path d="M2208.0 12Q2091.0 12 2011.5 -28.0Q1932.0 -68 1891.5 -147.5Q1851.0 -227 1851.0 -344Q1851.0 -520 1941.5 -610.0Q2032.0 -700 2208.0 -700Q2308.0 -700 2382.5 -666.5Q2457.0 -633 2498.0 -567.0Q2539.0 -501 2539.0 -405H2328.0Q2328.0 -445 2314.0 -474.0Q2300.0 -503 2273.5 -519.0Q2247.0 -535 2207.0 -535Q2160.0 -535 2131.5 -515.0Q2103.0 -495 2090.0 -459.0Q2077.0 -423 2077.0 -376V-312Q2077.0 -265 2090.5 -229.0Q2104.0 -193 2132.0 -173.0Q2160.0 -153 2205.0 -153Q2249.0 -153 2277.5 -168.0Q2306.0 -183 2320.5 -211.5Q2335.0 -240 2335.0 -279H2539.0Q2539.0 -185 2500.0 -120.0Q2461.0 -55 2387.0 -21.5Q2313.0 12 2208.0 12Z"/><path d="M2903.0 0V-512H2677.0V-688H3349.0V-512H3124.0V0Z"/><path d="M3456.0 0 3707.0 -688H3964.0L4215.0 0H3981.0L3952.0 -97H3711.0L3682.0 0ZM3757.0 -251H3907.0L3874.0 -361Q3870.0 -373 3865.0 -390.0Q3860.0 -407 3855.0 -426.0Q3850.0 -445 3845.0 -463.5Q3840.0 -482 3836.0 -496H3828.0Q3824.0 -478 3817.5 -455.0Q3811.0 -432 3804.0 -407.5Q3797.0 -383 3790.0 -361Z"/></svg>`;

        return { WORDMARK_SVG };
        })();
        const __m_scene = (() => {
        /* NOCTA — the bay (three.js r160, also runs on r182).
         *
         * How it works
         *  - Letters: the wordmark SVG (wordmark.js) → SVGLoader shapes → ExtrudeGeometry, glass (transmission) with a
         *    neon rim + an "underglow" near the waterline. Both glows rise with how hard the water is stirred.
         *    They rise out of the water one by one: k = clamp((t − i·0.16) / 1.8), ease-out cubic, plus a small
         *    sin(kπ) overshoot. A rising letter pushes a swell into the sim around its footprint.
         *  - Water: a Reflector (mirror) plane with its own shader. Its height + glow come from a shallow-water
         *    simulation (256², stepped at 120 Hz) over a 24-unit patch in front of the letters. Texture channels:
         *      r = surface height η, gb = flow velocity, a = "churn" (how broken/stirred the water is)
         *    The letters' footprint at the waterline is painted into a mask (red) so they act as walls; everything
         *    the rest camera can't see is painted green and also counts as a wall, so plankton respawn on screen.
         *  - Hand: the pointer is ray-cast onto the water plane. Water within HAND_R is dragged toward the hand's
         *    velocity (clamped 2.6 u/s, lerp 0.5). A click shoves water outward and presses the surface down.
         *  - Bioluminescence: churn lights a lacy neon web in the water shader, and 65k plankton points ride the
         *    flow (advected in a float texture) and flare where the water moves fast.
         *  - Lighthouse: code-built on top of the T. Its beam turns toward your hand on the water (smoothing
         *    1 − e^(−4dt)), and sweeps slowly when you're idle. It lights an amber pool on the water.
         *  - Idle wake: if nobody has touched the water for a while, a "ghost kayak" paddles across the front,
         *    so the bay never sits dead.
         */







        const { WORDMARK_SVG } = __m_wordmark;

        const M = THREE.MathUtils;

        // ---- world constants (same scale as the reference scene) ----
        const CO = 6.3;          // wordmark width in world units
        const TALL = 1.32;       // vertical stretch: Archivo is wide, this keeps the letters monumental
        const SINK = 0.32;       // letters' resting depth below the waterline
        const DEPTH = 0.6;       // extrusion depth
        const SIM_W = 24;        // simulated patch size (world units)
        const HZ = 120;          // sim steps per second
        const H0 = 0.55;         // still-water depth for the shallow-water equations
        const HAND_R = 0.55;     // hand reach
        const T_INDEX = 3;       // the lighthouse stands on the T of N-O-C-T-A

        const PAL = {
          top: "#010407", mid: "#041218", hor: "#132d33", glow: "#7cc3b5", water: "#010405",
          neon: "#12e3b2", glass: "#a9f3e0", lamp: "#ffb35c",
        };

        const REST = { p: new THREE.Vector3(0, 1.9, 11.5), look: new THREE.Vector3(0, 0.25, 0) };
        // intro glide: from looking down at the water to the rest view (catmull-rom through these keys)
        const PATH = [
          { k: 0, p: [0, 4.2, 29], pitch: -40 },
          { k: 0.3, p: [0, 2.2, 22], pitch: -11 },
          { k: 0.65, p: [0, 1.7, 15], pitch: -7 },
          { k: 1, p: [0, 1.9, 11.5], pitch: null },
        ];

        // ---------------------------------------------------------------- shared GLSL
        const NOISE = /* glsl */ `
          float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(hh(i), hh(i+vec2(1,0)), f.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), f.x), f.y); }`;
        const SKY = /* glsl */ `
          uniform vec3 uTop, uMid, uHor, uGlow;
          vec3 skyCol(vec3 d){
            float up = max(d.y, 0.0);
            float a = smoothstep(0.0, 0.12, up), b = smoothstep(0.1, 0.5, up);
            vec3 c = mix(mix(uHor, uMid, a), uTop, b);
            float az = atan(d.x, -d.z);
            c += uGlow * exp(-az * az * 0.5) * exp(-up * 10.0) * 0.22;   // moon haze low on the horizon
            return c;
          }`;
        const skyUniforms = () => ({
          uTop: { value: new THREE.Color(PAL.top) }, uMid: { value: new THREE.Color(PAL.mid) },
          uHor: { value: new THREE.Color(PAL.hor) }, uGlow: { value: new THREE.Color(PAL.glow) },
        });
        const QUAD_VS = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
        const SIM_COMMON = /* glsl */ `
          uniform sampler2D tS, tMask; uniform float uTexel, uDx, uDt;
          varying vec2 vUv;
          float wall(vec2 uv){ vec2 m = texture2D(tMask, uv).rg; return step(0.5, max(m.r, m.g)); }
          float bump(float d){ return 0.5 + 0.5 * cos(min(d, 1.0) * 3.14159265); }`;

        function skyMaterial(withStars) {
          return new THREE.ShaderMaterial({
            side: THREE.BackSide, depthWrite: false, fog: false,
            uniforms: { ...skyUniforms(), uT: { value: 0 } },
            vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",
            fragmentShader: `${SKY} ${NOISE} uniform float uT; varying vec3 vD;
              void main(){
                vec3 d = normalize(vD);
                vec3 c = skyCol(d);
                ${withStars ? `
                // a scatter of stars
                // new moon: no disc, only a faint glow where it sits below the haze
                vec3 md = normalize(vec3(-0.5, 0.115, -1.0));
                c += uGlow * pow(max(dot(d, md), 0.0), 600.0) * 0.18;
                float up = max(d.y, 0.0);
                vec2 sp = d.xz / (d.y + 0.35) * 260.0;
                float s = hh(floor(sp));
                float tw = 0.6 + 0.4 * sin(uT * (1.0 + s * 3.0) + s * 40.0);
                c += vec3(0.85, 0.95, 1.0) * step(0.9965, s) * smoothstep(0.06, 0.3, up) * tw * 0.55;` : ""}
                gl_FragColor = vec4(c, 1.0);
              }`,
          });
        }

        // ---------------------------------------------------------------- shallow-water sim
        function createSim(renderer, size, mask) {
          const opts = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
          const rts = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(size, size, opts));
          const base = () => ({ tS: { value: null }, tMask: { value: mask }, uTexel: { value: 1 / size }, uDx: { value: SIM_W / size }, uDt: { value: 1 / HZ } });
          const flow = new THREE.ShaderMaterial({
            uniforms: { ...base(), uHand: { value: new THREE.Vector4() }, uHandV: { value: new THREE.Vector2() }, uPush: { value: new THREE.Vector4() } },
            vertexShader: QUAD_VS, depthTest: false, depthWrite: false,
            fragmentShader: `${SIM_COMMON}
              uniform vec4 uHand; uniform vec2 uHandV; uniform vec4 uPush;
              void main(){
                vec2 dx = vec2(uTexel, 0.0), dy = vec2(0.0, uTexel);
                vec4 c = texture2D(tS, vUv);
                vec4 L = texture2D(tS, vUv - dx), R = texture2D(tS, vUv + dx), D = texture2D(tS, vUv - dy), U = texture2D(tS, vUv + dy);
                float wL = wall(vUv - dx), wR = wall(vUv + dx), wD = wall(vUv - dy), wU = wall(vUv + dy);
                if (wall(vUv) > 0.5) { gl_FragColor = vec4((L.r + R.r + D.r + U.r) * 0.25, 0.0, 0.0, (L.a + R.a + D.a + U.a) * 0.25); return; }
                vec4 a = texture2D(tS, vUv - c.gb * uDt * uTexel / uDx);          // advect along the current
                vec2 v = a.gb; float churn = a.a;
                float eL = mix(L.r, c.r, wL), eR = mix(R.r, c.r, wR), eD = mix(D.r, c.r, wD), eU = mix(U.r, c.r, wU);
                v -= 9.81 * uDt * vec2(eR - eL, eU - eD) / (2.0 * uDx);           // downhill along the slope
                vec2 vAvg = (L.gb * (1.0 - wL) + R.gb * (1.0 - wR) + D.gb * (1.0 - wD) + U.gb * (1.0 - wU)) * 0.25;
                v = mix(v, vAvg, 0.03) * 0.9985;                                   // viscosity + drag
                float h = bump(length(vUv - uHand.xy) / uHand.z) * uHand.w;        // the hand drags water along
                v = mix(v, uHandV, h);
                vec2 dp = vUv - uPush.xy;                                          // a click shoves it outward
                v += normalize(dp + 1e-6) * bump(length(dp) / uPush.z) * uPush.w;
                if (wL > 0.5) v.x = max(v.x, 0.0);
                if (wR > 0.5) v.x = min(v.x, 0.0);
                if (wD > 0.5) v.y = max(v.y, 0.0);
                if (wU > 0.5) v.y = min(v.y, 0.0);
                v *= mix(0.95, 1.0, smoothstep(0.0, 0.12, vUv.y));                // open far side calms down
                float sp = length(v); if (sp > 4.0) v *= 4.0 / sp;
                if (any(isnan(v)) || any(isinf(v))) v = vec2(0.0);      // half-float safety
                gl_FragColor = vec4(c.r, v, churn);
              }`,
          });
          const surf = new THREE.ShaderMaterial({
            uniforms: { ...base(), uH0: { value: H0 }, uPush: { value: new THREE.Vector4() }, uRise: { value: new THREE.Vector4() }, uTap: { value: new THREE.Vector4(0, 0, 0.01, 0) } },
            vertexShader: QUAD_VS, depthTest: false, depthWrite: false,
            fragmentShader: `${SIM_COMMON}
              uniform float uH0; uniform vec4 uPush, uRise, uTap;
              void main(){
                vec2 dx = vec2(uTexel, 0.0), dy = vec2(0.0, uTexel);
                vec4 c = texture2D(tS, vUv);
                if (wall(vUv) > 0.5) { gl_FragColor = c; return; }
                vec4 L = texture2D(tS, vUv - dx), R = texture2D(tS, vUv + dx), D = texture2D(tS, vUv - dy), U = texture2D(tS, vUv + dy);
                float wL = wall(vUv - dx), wR = wall(vUv + dx), wD = wall(vUv - dy), wU = wall(vUv + dy);
                float hC = uH0 + c.r, hL = uH0 + L.r, hR = uH0 + R.r, hD = uH0 + D.r, hU = uH0 + U.r;
                float uR = 0.5 * (c.g + R.g) * (1.0 - wR), uL = 0.5 * (L.g + c.g) * (1.0 - wL);
                float uU = 0.5 * (c.b + U.b) * (1.0 - wU), uD = 0.5 * (D.b + c.b) * (1.0 - wD);
                float fR = uR * (uR > 0.0 ? hC : hR), fL = uL * (uL > 0.0 ? hL : hC);
                float fU = uU * (uU > 0.0 ? hC : hU), fD = uD * (uD > 0.0 ? hD : hC);
                float eta = c.r - uDt * ((fR - fL) + (fU - fD)) / uDx;
                float eAvg = (mix(L.r, c.r, wL) + mix(R.r, c.r, wR) + mix(D.r, c.r, wD) + mix(U.r, c.r, wU)) * 0.25;
                eta = mix(eta, eAvg, 0.015);
                eta -= bump(length(vUv - uPush.xy) / uPush.z) * uPush.w * 0.02;   // a click presses the water down
                float lm = texture2D(tMask, vUv).r;                                // a rising letter lifts a swell
                float nearL = (texture2D(tMask, vUv + dx * 2.0).r + texture2D(tMask, vUv - dx * 2.0).r + texture2D(tMask, vUv + dy * 2.0).r + texture2D(tMask, vUv - dy * 2.0).r) * 0.25;
                if (uRise.x != 0.0 && vUv.x > uRise.y && vUv.x < uRise.z) eta += max(nearL - lm, 0.0) * uRise.x;
                eta *= mix(0.97, 1.0, smoothstep(0.0, 0.12, vUv.y));
                eta = clamp(eta, -uH0 * 0.85, 1.5);
                if (isnan(eta) || isinf(eta)) eta = 0.0;
                // churn: stirred fast, converging, slamming into a letter, or heaped up
                float conv = -((uR - uL) + (uU - uD)) / uDx;
                float nearWall = max(max(max(wL, wR), max(wD, wU)), step(0.05, nearL));
                float speed = length(c.gb);
                float churn = c.a * 0.986;
                churn += smoothstep(0.35, 1.3, speed) * 0.014 + smoothstep(2.5, 7.0, conv) * 0.03
                       + nearWall * smoothstep(0.5, 1.4, speed) * 0.06 + smoothstep(0.22, 0.36, eta) * 0.015;
                churn += bump(length(vUv - uTap.xy) / uTap.z) * uTap.w;            // a tap lights the water (phones)
                churn = clamp(churn, 0.0, 1.2); if (isnan(churn)) churn = 0.0;
                gl_FragColor = vec4(eta, c.g, c.b, churn);
              }`,
          });
          const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
          const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), flow);
          quad.frustumCulled = false;
          const qs = new THREE.Scene(); qs.add(quad);
          let i = 0;
          const api = {
            texture: rts[0].texture, flow: flow.uniforms, surface: surf.uniforms,
            clear() {
              const prev = renderer.getRenderTarget(), cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha();
              renderer.setClearColor(0x000000, 0);
              for (const rt of rts) { renderer.setRenderTarget(rt); renderer.clear(true, false, false); }
              renderer.setClearColor(cc, ca); renderer.setRenderTarget(prev);
            },
            step() {
              const a = rts[i], b = rts[(i + 1) % 3], c = rts[(i + 2) % 3];
              quad.material = flow; flow.uniforms.tS.value = a.texture; renderer.setRenderTarget(b); renderer.render(qs, quadCam);
              quad.material = surf; surf.uniforms.tS.value = b.texture; renderer.setRenderTarget(c); renderer.render(qs, quadCam);
              i = (i + 2) % 3; api.texture = c.texture;
            },
          };
          return api;
        }

        // ---------------------------------------------------------------- plankton
        function createPlankton(renderer, n, mask, simC) {
          const floatOK = renderer.capabilities.isWebGL2 && renderer.extensions.has("EXT_color_buffer_float");
          const opts = { type: floatOK ? THREE.FloatType : THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false };
          const rts = [new THREE.WebGLRenderTarget(n, n, opts), new THREE.WebGLRenderTarget(n, n, opts)];
          const seed = new Float32Array(n * n * 4);
          for (let k = 0; k < n * n; k++) seed.set([Math.random(), Math.random(), 0, Math.random()], k * 4);
          const seedTex = new THREE.DataTexture(seed, n, n, THREE.RGBAFormat, THREE.FloatType);
          seedTex.needsUpdate = true;
          const stepMat = new THREE.ShaderMaterial({
            uniforms: { tP: { value: seedTex }, tS: { value: null }, tMask: { value: mask }, uDt: { value: 0 }, uT: { value: 0 }, uS: { value: SIM_W } },
            vertexShader: QUAD_VS, depthTest: false, depthWrite: false,
            fragmentShader: `uniform sampler2D tP, tS, tMask; uniform float uDt, uT, uS; varying vec2 vUv;
              float h1(float n){ return fract(sin(n) * 43758.5453); }
              void main(){
                vec4 P = texture2D(tP, vUv);
                vec4 s = texture2D(tS, P.xy);
                vec2 j = vec2(h1(P.w * 917.0 + uT * 13.1), h1(P.w * 311.0 + uT * 7.7)) - 0.5;
                P.xy += s.gb / uS * uDt + j * 0.0075 * uDt;                       // ride the current, wander a little
                float speed = length(s.gb);
                P.z = max(P.z * exp(-uDt * 1.3), smoothstep(0.2, 1.1, speed) * 0.9) + s.a * uDt * 0.5;  // flare when shaken
                P.z = min(P.z, 1.6);
                vec2 m = texture2D(tMask, P.xy).rg;
                if (any(lessThan(P.xy, vec2(0.0))) || any(greaterThan(P.xy, vec2(1.0))) || max(m.r, m.g) > 0.5)
                  P = vec4(h1(P.w * 71.0 + uT), h1(P.w * 37.0 + uT * 1.7), 0.0, P.w);
                gl_FragColor = P;
              }`,
          });
          const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
          const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), stepMat); quad.frustumCulled = false;
          const qs = new THREE.Scene(); qs.add(quad);
          const ref = new Float32Array(n * n * 2);
          for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) ref.set([(x + 0.5) / n, (y + 0.5) / n], (y * n + x) * 2);
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * n * 3), 3));
          geo.setAttribute("ref", new THREE.BufferAttribute(ref, 2));
          const points = new THREE.Points(geo, new THREE.ShaderMaterial({
            transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
            uniforms: { tP: { value: seedTex }, tS: { value: null }, uSim: { value: new THREE.Vector3(simC.x, simC.y, SIM_W) }, uScale: { value: 800 }, uT: { value: 0 }, uOn: { value: 1 } },
            vertexShader: `uniform sampler2D tP, tS; uniform vec3 uSim; uniform float uScale, uT; attribute vec2 ref;
              varying float vA; varying float vSeed;
              void main(){
                vec4 P = texture2D(tP, ref);
                float eta = texture2D(tS, P.xy).r;
                vec3 wp = vec3(uSim.x + (P.x - 0.5) * uSim.z, eta + 0.012, uSim.y + (P.y - 0.5) * uSim.z);
                vec4 mv = viewMatrix * vec4(wp, 1.0);
                float tw = 0.5 + 0.5 * sin(uT * (1.5 + P.w * 2.0) + P.w * 60.0);
                vA = P.z + 0.07 * tw * tw;
                vA *= smoothstep(0.0, 0.3, min(min(P.x, P.y), min(1.0 - P.x, 1.0 - P.y))) * smoothstep(26.0, 11.0, -mv.z);
                vSeed = P.w;
                gl_PointSize = clamp((0.011 + P.z * 0.014) * uScale / max(-mv.z, 0.1), 1.0, 18.0);
                gl_Position = projectionMatrix * mv;
              }`,
            fragmentShader: `uniform float uOn; varying float vA; varying float vSeed;
              void main(){
                float d = length(gl_PointCoord - 0.5);
                float core = pow(smoothstep(0.5, 0.0, d), 2.2), halo = smoothstep(0.5, 0.1, d) * 0.35;
                // sea-glass green, some leaning cyan; white-hot core on the brightest
                vec3 col = mix(vec3(0.07, 0.95, 0.66), vec3(0.18, 0.86, 1.0), step(0.65, vSeed));
                col = mix(col, vec3(0.86, 1.0, 0.95), smoothstep(0.8, 1.4, vA) * core);
                vec3 o = col * (core + halo) * vA * 2.4 * uOn;
                gl_FragColor = vec4((any(isnan(o)) || any(isinf(o))) ? vec3(0.0) : o, 1.0);
              }`,
          }));
          points.frustumCulled = false;
          let i = 0;
          return {
            points,
            step(simTex, dt, t) {
              stepMat.uniforms.tS.value = simTex; stepMat.uniforms.uDt.value = dt; stepMat.uniforms.uT.value = t;
              renderer.setRenderTarget(rts[i]); renderer.render(qs, quadCam);
              stepMat.uniforms.tP.value = rts[i].texture;
              points.material.uniforms.tP.value = rts[i].texture;
              points.material.uniforms.tS.value = simTex;
              points.material.uniforms.uT.value = t;
              i = 1 - i;
            },
          };
        }

        // ---------------------------------------------------------------- water shader (for the Reflector)
        function waterShader(simC) {
          return {
            name: "BayWater",
            uniforms: {
              color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null },
              tH: { value: null }, uSim: { value: new THREE.Vector3(simC.x, simC.y, SIM_W) }, uTexel: { value: 1 / 256 }, uT: { value: 0 },
              uDeep: { value: new THREE.Color(PAL.water) }, uNeon: { value: new THREE.Color(PAL.neon) },
              uLamp: { value: new THREE.Color(PAL.lamp) }, uBeam: { value: new THREE.Vector4(0, 4, 1, 0) },
              ...skyUniforms(),
            },
            vertexShader: /* glsl */ `
              uniform mat4 textureMatrix; uniform sampler2D tH; uniform vec3 uSim; uniform float uT;
              varying vec4 vUv; varying vec3 vWP; varying vec2 vSim;
              void main(){
                vec3 p = position;
                vec2 wxz = (modelMatrix * vec4(p, 1.0)).xz;
                vSim = (wxz - uSim.xy) / uSim.z + 0.5;
                float inside = smoothstep(0.0, 0.14, min(min(vSim.x, vSim.y), min(1.0 - vSim.x, 1.0 - vSim.y)));
                float h = texture2D(tH, clamp(vSim, 0.0, 1.0)).r * inside;
                h += sin(wxz.x * 0.3 + uT * 0.5) * 0.006 + sin(wxz.y * 0.45 - uT * 0.4 + wxz.x * 0.2) * 0.005;
                p.z += h;                                   // local +z is world up (plane laid flat)
                vUv = textureMatrix * vec4(p, 1.0);
                vec4 wp = modelMatrix * vec4(p, 1.0); vWP = wp.xyz;
                gl_Position = projectionMatrix * viewMatrix * wp;
              }`,
            fragmentShader: /* glsl */ `
              uniform sampler2D tDiffuse, tH; uniform vec3 uSim, uDeep, uNeon, uLamp; uniform vec4 uBeam; uniform float uTexel, uT;
              varying vec4 vUv; varying vec3 vWP; varying vec2 vSim;
              ${NOISE}
              ${SKY}
              void main(){
                float inside = smoothstep(0.0, 0.16, min(min(vSim.x, vSim.y), min(1.0 - vSim.x, 1.0 - vSim.y)));
                float tw = uTexel * uSim.z;
                vec4 s = texture2D(tH, clamp(vSim, 0.0, 1.0)) * inside;
                vec2 g = vec2(texture2D(tH, vSim + vec2(uTexel, 0.0)).r - texture2D(tH, vSim - vec2(uTexel, 0.0)).r,
                              texture2D(tH, vSim + vec2(0.0, uTexel)).r - texture2D(tH, vSim - vec2(0.0, uTexel)).r) / (2.0 * tw) * inside;
                vec2 q = vWP.xz; float e = 0.04;
                float speed = length(s.gb);
                vec2 o1 = uT * vec2(0.2, 0.08) + s.gb * 0.3;
                float r0 = vn(q * 3.0 + o1), rx = vn((q + vec2(e, 0.0)) * 3.0 + o1), rz = vn((q + vec2(0.0, e)) * 3.0 + o1);
                vec2 fine = vec2(rx - r0, rz - r0) / e * 0.005 * (1.0 + speed * 3.0);
                vec3 n = normalize(vec3(-(g.x + fine.x), 1.0, -(g.y + fine.y)));

                vec3 toCam = cameraPosition - vWP;
                vec3 v = normalize(toCam);
                float dist = length(toCam);
                float fres = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
                vec2 ruv = vUv.xy / vUv.w + n.xz * 0.3 * smoothstep(3.0, 9.0, dist) / (1.0 + dist * 0.12);
                vec3 refl = texture2D(tDiffuse, clamp(ruv, 0.002, 0.998)).rgb;
                vec3 col = mix(uDeep, refl, clamp(fres * 1.15 + 0.06, 0.0, 1.0));
                // moonlight on the crests
                col += uGlow * pow(max(dot(reflect(-v, n), normalize(vec3(-0.5, 0.115, -1.0))), 0.0), 60.0) * 0.35;
                // the lighthouse beam's pool: warm light where it lands, ruffled by the ripples
                vec2 bd = (vWP.xz - uBeam.xy) / uBeam.z;
                float pool = exp(-dot(bd, bd) * 1.6) * uBeam.w;
                col += uLamp * pool * (0.22 + 0.5 * pow(max(dot(reflect(-v, n), normalize(vec3(0.0, 1.0, 0.25))), 0.0), 8.0));
                // bioluminescence: stirred and breaking water lights a lacy neon web
                float web = vn(q * 4.0 + vec2(uT * 0.05, 0.0) - s.gb * 0.4) * 0.6 + vn(q * 11.0 - uT * 0.1) * 0.4;
                float lace = smoothstep(0.62 - s.a * 0.5, 0.82 - s.a * 0.4, web);
                float lit = clamp(s.a, 0.0, 1.2);
                vec3 glow = uNeon * (lace * lit * 3.2 + smoothstep(0.1, 0.6, lit) * lit * 0.35 + smoothstep(0.25, 1.2, speed) * 0.2);
                glow += vec3(0.8, 1.0, 0.94) * lace * smoothstep(0.6, 1.1, lit) * 1.2;
                col += glow;
                col = mix(col, skyCol(normalize(vec3(-toCam.x, 0.0, -toCam.z))), smoothstep(35.0, 220.0, dist));
                if (any(isnan(col)) || any(isinf(col))) col = uDeep;    // one bad texel would smear black through the bloom
                gl_FragColor = vec4(min(col, vec3(40.0)), 1.0);
                #include <tonemapping_fragment>
                #include <colorspace_fragment>
              }`,
          };
        }

        // water plane: dense in the middle (where the sim lives), stretched out to the horizon
        function waterGeometry(seg, inner, outer) {
          const g = new THREE.PlaneGeometry(2, 2, seg, seg), pos = g.attributes.position;
          const f = (v) => { const a = Math.abs(v), s = Math.sign(v); return a < 0.8 ? s * (a / 0.8) * inner : s * (inner + Math.pow((a - 0.8) / 0.2, 2.5) * (outer - inner)); };
          for (let i = 0; i < pos.count; i++) pos.setXY(i, f(pos.getX(i)), f(pos.getY(i)));
          g.computeBoundingSphere();
          return g;
        }

        // ---------------------------------------------------------------- lighthouse (code-built)
        function buildLighthouse() {
          const g = new THREE.Group();
          // banded tower: cream with two deep-teal bands and two little windows
          const cv = document.createElement("canvas"); cv.width = 128; cv.height = 256;
          const x = cv.getContext("2d");
          x.fillStyle = "#efe7d6"; x.fillRect(0, 0, 128, 256);
          x.fillStyle = "#0f3a3f"; x.fillRect(0, 64, 128, 44); x.fillRect(0, 168, 128, 40);
          x.fillStyle = "#0a1517"; x.fillRect(58, 124, 12, 22); x.fillRect(58, 22, 12, 20); x.fillRect(122, 128, 6, 18);
          const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
          const stone = new THREE.MeshStandardMaterial({ color: "#1b2a2c", roughness: 0.85, metalness: 0.1 });
          const iron = new THREE.MeshStandardMaterial({ color: "#0c1416", roughness: 0.45, metalness: 0.8 });
          const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.06, 40), stone);
          plinth.position.y = 0.03;
          const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.135, 0.64, 48, 1), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62 }));
          tower.position.y = 0.06 + 0.32; tower.rotation.y = -Math.PI / 2;
          const deck = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.11, 0.022, 40), iron);
          deck.position.y = 0.06 + 0.64 + 0.011;
          const rail = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.0035, 6, 48), iron);
          rail.rotation.x = Math.PI / 2; rail.position.y = deck.position.y + 0.045;
          const posts = new THREE.Group();
          for (let i = 0; i < 12; i++) {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.045, 4), iron);
            const a = (i / 12) * Math.PI * 2; p.position.set(Math.cos(a) * 0.118, deck.position.y + 0.023, Math.sin(a) * 0.118); posts.add(p);
          }
          const lampY = deck.position.y + 0.011 + 0.055;
          const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.11, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(PAL.lamp).multiplyScalar(2.6), toneMapped: true }));
          lantern.position.y = lampY;
          const mull = new THREE.Group();
          for (let i = 0; i < 8; i++) {
            const m = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.112, 0.006), iron);
            const a = (i / 8) * Math.PI * 2; m.position.set(Math.cos(a) * 0.067, lampY, Math.sin(a) * 0.067); mull.add(m);
          }
          const roof = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.085, 32), iron);
          roof.position.y = lampY + 0.055 + 0.042;
          const fin = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 8), iron);
          fin.position.y = roof.position.y + 0.05;
          // soft halo sprite around the lamp
          const hc = document.createElement("canvas"); hc.width = hc.height = 128;
          const hx = hc.getContext("2d"), gr = hx.createRadialGradient(64, 64, 0, 64, 64, 64);
          gr.addColorStop(0, "rgba(255,220,170,1)"); gr.addColorStop(0.2, "rgba(255,180,92,.55)"); gr.addColorStop(1, "rgba(255,180,92,0)");
          hx.fillStyle = gr; hx.fillRect(0, 0, 128, 128);
          const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(hc), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
          halo.scale.setScalar(0.62); halo.position.y = lampY;
          const light = new THREE.PointLight(PAL.lamp, 1.6, 3.2, 1.6); light.position.y = lampY;
          g.add(plinth, tower, deck, rail, posts, lantern, mull, roof, fin, halo, light);

          // the beam: an open cone, apex at the lamp, +Z toward the target; additive and soft at its edges
          const cone = new THREE.CylinderGeometry(0.03, 1, 1, 48, 1, true);
          cone.rotateX(-Math.PI / 2); cone.translate(0, 0, 0.5);
          const beamMat = new THREE.ShaderMaterial({
            transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
            uniforms: { uCol: { value: new THREE.Color(PAL.lamp) }, uI: { value: 0 } },
            vertexShader: `varying float vL; varying vec3 vN, vV;
              void main(){ vL = position.z; vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * mv; }`,
            fragmentShader: `uniform vec3 uCol; uniform float uI; varying float vL; varying vec3 vN, vV;
              void main(){
                float f = abs(dot(normalize(vN), normalize(vV)));
                float l = clamp(vL, 0.0, 1.0);
                float a = pow(clamp(f, 0.0, 1.0), 2.2) * pow(1.0 - l, 1.3) * smoothstep(0.0, 0.06, l);
                gl_FragColor = vec4(uCol * a * uI, 1.0);
              }`,
          });
          const beam = new THREE.Mesh(cone, beamMat);
          beam.frustumCulled = false;
          return { group: g, lampY, beam, beamMat };
        }

        // ---------------------------------------------------------------- the scene
        async function createScene(canvas, { mobile = false, reduced = false } = {}) {
          // stage size: the hero's own box (it may sit inside a longer page), not the window
          let vw = canvas.clientWidth || innerWidth, vh = canvas.clientHeight || innerHeight;
          const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
          if (!renderer.capabilities.isWebGL2) throw new Error("WebGL2 required");
          let pr = Math.min(devicePixelRatio, mobile ? 2 : 1.75);
          renderer.setPixelRatio(pr);
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.15;

          const SIM_C = new THREE.Vector2(0, mobile ? 0.5 : -2.5);
          const RT_SCALE = Math.min(devicePixelRatio, 1.5) * (mobile ? 1 : 0.75);
          const scene = new THREE.Scene();
          scene.background = new THREE.Color(PAL.hor);
          const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 900);
          camera.layers.enable(1);              // layer 1 = plankton: seen by us, not by the mirror
          camera.position.copy(REST.p); camera.lookAt(REST.look);
          const rest = { p: REST.p.clone(), q: camera.quaternion.clone(), pitch: camera.rotation.x };
          const path = PATH.map((k) => ({ k: k.k, p: new THREE.Vector3(...k.p), pitch: k.pitch == null ? rest.pitch : M.degToRad(k.pitch) }));

          const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), skyMaterial(true));
          sky.frustumCulled = false; scene.add(sky);

          // environment for the lighthouse: just the sky
          const pmrem = new THREE.PMREMGenerator(renderer);
          const envScene = new THREE.Scene(); envScene.add(new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), skyMaterial(false)));
          scene.environment = pmrem.fromScene(envScene, 0.02).texture;
          scene.environmentIntensity = 3;      // (r163+; harmless before)
          // environment for the glass: sky plus soft-box strips, which draw the long highlights on the letters
          const stripScene = new THREE.Scene(); stripScene.add(new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), skyMaterial(false)));
          const strip = (w, h, p, c, k) => {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
            m.position.set(...p); m.lookAt(0, 0, 0); stripScene.add(m);
          };
          strip(70, 5, [-10, 42, 20], "#e8fff8", 1.4);
          strip(7, 55, [-46, 14, 14], "#cff5ea", 0.9);
          strip(7, 55, [46, 14, 14], "#cff5ea", 0.9);
          strip(240, 4, [0, 3, -90], "#a6e6d6", 1.4);
          strip(90, 8, [0, -14, 40], PAL.neon, 1.2);
          const glassEnv = pmrem.fromScene(stripScene, 0.03).texture;
          pmrem.dispose();

          const hemi = new THREE.HemisphereLight("#3b6a66", "#010405", 0.7);
          const key = new THREE.DirectionalLight("#c9f2e8", 2.6); key.position.set(-4, 7, -6);
          const fill = new THREE.DirectionalLight("#9fd8cc", 1.2); fill.position.set(4, 4, 9);
          scene.add(hemi, key, fill);

          // ---- letters
          const svg = new SVGLoader().parse(WORDMARK_SVG);
          const vb = svg.xml.getAttribute("viewBox").split(/\s+/).map(Number);
          const hs = CO / vb[2];                           // svg unit → world
          const letterH = vb[3] * hs * TALL;
          const underglow = { value: 0.3 }, rimGlow = { value: 0.7 };
          const neon = new THREE.Color(PAL.neon);
          const glass = new THREE.MeshPhysicalMaterial({
            ...(mobile ? { color: "#2bbf9c", transparent: true, opacity: 0.74 } : { color: "#ffffff", transmission: 1 }),
            metalness: 0, roughness: 0.16, thickness: 0.6, ior: 1.5,
            attenuationColor: new THREE.Color(PAL.glass), attenuationDistance: 2.4,
            clearcoat: 0.5, clearcoatRoughness: 0.14, specularIntensity: 0.7,
            envMap: glassEnv, envMapIntensity: 1.2,
          });
          glass.onBeforeCompile = (sh) => {
            sh.uniforms.uUnder = underglow; sh.uniforms.uNeon = { value: neon }; sh.uniforms.uRim = rimGlow;
            sh.vertexShader = sh.vertexShader
              .replace("#include <common>", "#include <common>\nvarying float vWY;")
              .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvWY = (modelMatrix * vec4(transformed, 1.0)).y;");
            sh.fragmentShader = sh.fragmentShader
              .replace("#include <common>", "#include <common>\nvarying float vWY; uniform float uUnder, uRim; uniform vec3 uNeon;")
              .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
                { float edge = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.5) * 1.8;
                  totalEmissiveRadiance += uNeon * (edge * uRim + exp(-max(vWY, 0.0) * 3.0) * uUnder * 0.7); }`);
          };
          const letters = [];
          const ext = { depth: DEPTH / hs, bevelEnabled: true, bevelThickness: 0.05 / hs, bevelSize: 0.028 / hs, bevelSegments: mobile ? 4 : 8, curveSegments: mobile ? 16 : 32 };
          for (const p of svg.paths) {
            const geo = new THREE.ExtrudeGeometry(SVGLoader.createShapes(p), ext);
            geo.translate(-vb[0] - vb[2] / 2, -vb[1] - vb[3], -DEPTH / hs / 2);
            geo.scale(hs, -hs * TALL, -hs);
            geo.computeVertexNormals(); geo.computeBoundingBox();
            const mesh = new THREE.Mesh(geo, glass);
            mesh.userData = { x0: geo.boundingBox.min.x, x1: geo.boundingBox.max.x, top: geo.boundingBox.max.y, d: p.userData?.node?.getAttribute("d"), k: 0, vy: 0 };
            scene.add(mesh); letters.push(mesh);
          }
          letters.sort((a, b) => a.userData.x0 - b.userData.x0);
          const setRise = (t) => {
            letters.forEach((o, i) => {
              const k = M.clamp((t - i * 0.16) / 1.8, 0, 1), e = 1 - Math.pow(1 - k, 3), y0 = o.position.y;
              o.position.y = M.lerp(-letterH - 1.6, -SINK, e) + Math.sin(k * Math.PI) * 0.05;
              o.userData.vy = o.position.y - y0; o.userData.k = k;
            });
          };
          setRise(0);

          // ---- lighthouse on the T
          const lh = buildLighthouse();
          const tl = letters[T_INDEX];
          lh.group.position.set((tl.userData.x0 + tl.userData.x1) / 2, tl.userData.top - 0.004, 0);
          tl.add(lh.group);
          scene.add(lh.beam);
          const lampW = new THREE.Vector3();
          const beamAim = new THREE.Vector3(0, 0, 5), beamGoal = new THREE.Vector3();

          // ---- mask: letter footprints at the waterline (red) + off-camera (green)
          const SIM = mobile ? 192 : 256;
          const mc = document.createElement("canvas"); mc.width = mc.height = SIM;
          const mx = mc.getContext("2d");
          mx.fillStyle = "#000"; mx.fillRect(0, 0, SIM, SIM); mx.fillStyle = "#f00";
          const toPx = (x, z) => [((x - SIM_C.x) / SIM_W + 0.5) * SIM, ((z - SIM_C.y) / SIM_W + 0.5) * SIM];
          const waterlineY = vb[1] + vb[3] - SINK / (hs * TALL);     // svg y that sits at the water surface
          for (const L of letters) {
            if (!L.userData.d) continue;
            const p2 = new Path2D(L.userData.d);
            let start = null;
            for (let sx = vb[0]; sx <= vb[0] + vb[2] + 1; sx += 0.5) {
              const inside = mx.isPointInPath(p2, sx, waterlineY), wx = (sx - vb[0] - vb[2] / 2) * hs;
              if (inside && start == null) start = wx;
              if (!inside && start != null) {
                const [a, b] = toPx(start - 0.03, -DEPTH / 2 - 0.03), [c, d] = toPx(wx + 0.03, DEPTH / 2 + 0.03);
                mx.fillRect(Math.floor(a), Math.floor(b), Math.ceil(c - a), Math.ceil(d - b));
                start = null;
              }
            }
          }
          const letterMask = mx.getImageData(0, 0, SIM, SIM);
          const maskCanvas = document.createElement("canvas"); maskCanvas.width = maskCanvas.height = SIM;
          const mask = new THREE.CanvasTexture(maskCanvas);
          mask.flipY = false; mask.minFilter = mask.magFilter = THREE.NearestFilter;
          const buildWalls = () => {
            const cam = camera.clone(); cam.position.copy(rest.p); cam.quaternion.copy(rest.q);
            cam.updateMatrixWorld(); cam.updateProjectionMatrix();
            const m = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).elements;
            const img = new ImageData(new Uint8ClampedArray(letterMask.data), SIM, SIM), d = img.data;
            for (let r = 0; r < SIM; r++) {
              const z = SIM_C.y + ((r + 0.5) / SIM - 0.5) * SIM_W;
              for (let c = 0; c < SIM; c++) {
                const x = SIM_C.x + ((c + 0.5) / SIM - 0.5) * SIM_W;
                const w = m[3] * x + m[11] * z + m[15], nx = (m[0] * x + m[8] * z + m[12]) / w, ny = (m[1] * x + m[9] * z + m[13]) / w;
                if (w <= 0 || nx < -1.04 || nx > 1.04 || ny < -1.12) d[(r * SIM + c) * 4 + 1] = 255;
              }
            }
            maskCanvas.getContext("2d").putImageData(img, 0, 0);
            mask.needsUpdate = true;
          };

          const sim = createSim(renderer, SIM, mask);
          sim.clear();

          // ---- water
          const water = new Reflector(waterGeometry(mobile ? 220 : 360, SIM_W / 2 + 2, 420), {
            shader: waterShader(SIM_C), clipBias: 0.01, multisample: mobile ? 2 : 4,
            textureWidth: Math.round(vw * RT_SCALE), textureHeight: Math.round(vh * RT_SCALE),
          });
          water.rotation.x = -Math.PI / 2;
          water.position.set(SIM_C.x, 0, SIM_C.y);
          water.frustumCulled = false;
          const wu = water.material.uniforms;
          wu.uTexel.value = 1 / SIM;
          scene.add(water);

          const plankton = createPlankton(renderer, mobile ? 128 : 256, mask, SIM_C);
          plankton.points.layers.set(1);
          scene.add(plankton.points);

          // ---- post: bloom makes the neon breathe
          const composer = new EffectComposer(renderer);
          composer.addPass(new RenderPass(scene, camera));
          const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.5, 1.0);
          composer.addPass(bloom);
          composer.addPass(new OutputPass());

          // ---- interaction state
          const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
          const pointer = new THREE.Vector2(9, 9);
          let pointerActive = false, lastHit = null, lastNdc = new THREE.Vector2(9, 9), acc = 0, stir = 0, ambT = 0;
          const handVel = new THREE.Vector2();
          let click = null, clickK = 1, riseT = null, carry = null;
          let gateT = 1, idleFor = 0, ghostT = 0;

          const hitWater = (ndc) => {
            camera.updateMatrixWorld(); ray.setFromCamera(ndc, camera);
            const p = ray.ray.intersectPlane(plane, new THREE.Vector3());
            return p && p.distanceTo(camera.position) < 60 ? p : null;
          };
          const toSim = (x, z) => new THREE.Vector2((x - SIM_C.x) / SIM_W + 0.5, (z - SIM_C.y) / SIM_W + 0.5);

          // the ghost kayak: a lazy S across the front water, every ~9 s while nobody is stirring
          // (kept inside the visible width: off-screen water counts as wall in the sim, so a wake there never shows)
          const ghostPos = (t) => {
            const dir = Math.floor(t / 8) % 2 ? -1 : 1, u = (t % 8) / 5;     // 5 s crossing, 3 s rest
            if (u > 1) return null;
            const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
            const z = 3.9 + Math.sin(e * Math.PI * 2) * 0.5 + (dir < 0 ? 0.7 : 0);
            const half = (REST.p.z - z) * Math.tan(Math.atan(Math.tan(M.degToRad(camera.fov / 2)) * camera.aspect)) * 0.85;
            return new THREE.Vector3(dir * M.lerp(-half, half, e), 0, z);
          };

          function resize(w, h) {
            if (!w || !h) return;
            vw = w; vh = h;
            const a = w / h;
            camera.aspect = a;
            const fit = 2 * Math.atan(Math.tan(M.degToRad(15)) * a);
            const n = M.lerp(mobile ? 0.6 : 0.75, 0.62, M.smoothstep(a, 0.6, 1));
            const need = 2 * Math.atan((CO * n) / REST.p.z);
            camera.fov = fit >= need ? 30 : M.radToDeg(2 * Math.atan(Math.tan(need / 2) / a));
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
            composer.setSize(w, h);
            bloom.resolution.set(w, h);
            water.getRenderTarget().setSize(Math.round(w * RT_SCALE), Math.round(h * RT_SCALE));
            buildWalls();
          }

          // gate: 0 = looking down at the water, 1 = rest. Letters start rising once we're past 0.04.
          function setGate(t) {
            gateT = t;
            let i = 0; while (i < path.length - 2 && t > path[i + 1].k) i++;
            const u = M.clamp((t - path[i].k) / (path[i + 1].k - path[i].k), 0, 1);
            const P = (j) => path[M.clamp(j, 0, path.length - 1)];
            const cr = (p0, p1, p2, p3, s) => 0.5 * (2 * p1 + (-p0 + p2) * s + (2 * p0 - 5 * p1 + 4 * p2 - p3) * s * s + (-p0 + 3 * p1 - 3 * p2 + p3) * s * s * s);
            const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
            camera.position.set(cr(a.p.x, b.p.x, c.p.x, d.p.x, u), cr(a.p.y, b.p.y, c.p.y, d.p.y, u), cr(a.p.z, b.p.z, c.p.z, d.p.z, u));
            camera.rotation.set(cr(a.pitch, b.pitch, c.pitch, d.pitch, u), 0, 0);
            camera.updateMatrixWorld();
            if (t > 0.04 && riseT == null) riseT = 0;
          }

          function reset() {
            riseT = null; setRise(0); sim.clear(); pointerActive = false; lastHit = null; handVel.set(0, 0); stir = 0; ghostT = 0; idleFor = 0; setGate(0);
          }

          function update(dt) {
            dt = Math.min(dt, 1 / 20);
            ambT += dt;
            if (gateT >= 1) { camera.position.copy(rest.p); camera.quaternion.copy(rest.q); camera.updateMatrixWorld(); }

            // letters rising (and the swell they push)
            const rising = [];
            if (riseT != null) {
              riseT += dt; setRise(riseT);
              for (const m of letters) if (m.userData.k > 0 && m.userData.k < 1 && m.userData.vy > 0 && m.position.y + letterH > -0.05) rising.push(m);
            }

            // the hand: real pointer, or the ghost kayak when idle
            let from = null, to = null;
            idleFor = pointerActive ? 0 : idleFor + dt;
            let hand = null, ghost = false;
            if (pointerActive) {
              const hit = pointer.equals(lastNdc) ? lastHit : hitWater(pointer);
              lastNdc.copy(pointer);
              hand = hit;
            } else if (!reduced && gateT >= 1 && idleFor > 1.2) {
              ghostT += dt; hand = ghostPos(ghostT); ghost = true;
            }
            if (hand && lastHit && hand.distanceTo(lastHit) < 5) {
              from = lastHit.clone(); to = hand.clone();
              const v = new THREE.Vector2(to.x - from.x, to.z - from.z).divideScalar(Math.max(dt, 1 / 240));
              const vmax = ghost ? 1.4 : 2.6;          // the ghost paddles gently
              if (v.length() > vmax) v.setLength(vmax);
              handVel.lerp(v, 0.5);
            }
            lastHit = hand;
            if (from && carry) from = carry;
            carry = null;
            if (!from) handVel.multiplyScalar(0.8);
            stir = M.lerp(stir, Math.min(handVel.length() / 2.6, 1), 1 - Math.exp(-dt * 1.5));
            underglow.value = 0.25 + stir * 1.1;
            rimGlow.value = 0.7 + stir * 0.9;

            // sim substeps at 120 Hz
            acc = Math.min(acc + dt, 4 / HZ);
            const steps = Math.floor(acc * HZ);
            const prevRT = renderer.getRenderTarget();
            if (!steps && from) carry = from;
            const moving = from && handVel.length() > 0.05;
            const fl = sim.flow, sf = sim.surface;
            for (let s = 0; s < steps; s++) {
              acc -= 1 / HZ;
              if (moving) {
                const p = from.clone().lerp(to, (s + 1) / steps), q = toSim(p.x, p.z);
                // a finger is wider than a cursor
                fl.uHand.value.set(q.x, q.y, (mobile ? HAND_R * 1.6 : HAND_R) / SIM_W, mobile ? 0.3 : 0.2);
                fl.uHandV.value.copy(handVel);
              } else fl.uHand.value.w = 0;
              if (click && s === 0) {
                const q = toSim(click.x, click.z);
                fl.uPush.value.set(q.x, q.y, (mobile ? 1.5 : 0.9) / SIM_W, 0.9 * clickK);
                sf.uPush.value.set(q.x, q.y, (mobile ? 1 : 0.6) / SIM_W, 4 * clickK);
                if (mobile) sf.uTap.value.set(q.x, q.y, 1.4 / SIM_W, 0.62);
                click = null;
              } else { fl.uPush.value.w = 0; sf.uPush.value.w = 0; sf.uTap.value.w = 0; }
              if (rising.length && s === 0) {
                const x0 = Math.min(...rising.map((p) => p.userData.x0)) - 0.6, x1 = Math.max(...rising.map((p) => p.userData.x1)) + 0.6;
                sf.uRise.value.set(Math.max(...rising.map((p) => p.userData.vy)) * 0.8, (x0 - SIM_C.x) / SIM_W + 0.5, (x1 - SIM_C.x) / SIM_W + 0.5, 0);
              } else sf.uRise.value.x = 0;
              sim.step();
            }
            plankton.step(sim.texture, dt, ambT);
            renderer.setRenderTarget(prevRT);
            const bufH = renderer.getDrawingBufferSize(new THREE.Vector2()).y;
            plankton.points.material.uniforms.uScale.value = bufH / (2 * Math.tan(M.degToRad(camera.fov) / 2));
            wu.tH.value = sim.texture; wu.uT.value = ambT;
            sky.material.uniforms.uT.value = ambT;

            // lighthouse beam: turn toward the hand on the water, or sweep slowly
            lh.group.getWorldPosition(lampW); lampW.y += lh.lampY;
            if (hand) beamGoal.copy(hand);
            else {
              // idle: sweep side to side across the bay on a flat ellipse (never straight at the camera)
              const a = Math.sin(ambT * (reduced ? 0.12 : 0.3)) * 1.25;
              beamGoal.set(lampW.x + Math.sin(a) * 7, 0, lampW.z - 0.5 - Math.cos(a) * 6);
            }
            beamAim.lerp(beamGoal, 1 - Math.exp(-Math.min(dt, 0.05) * 4));
            const risen = letters[T_INDEX].userData.k;
            lh.beam.position.copy(lampW);
            lh.beam.lookAt(beamAim);
            const len = lampW.distanceTo(beamAim) * 1.08, spread = 0.042;
            lh.beam.scale.set(len * spread, len * spread, len);
            // the cone fades as it swings toward the camera (it would fill the screen); the pool on the water stays
            const near = M.smoothstep(beamAim.distanceTo(camera.position), 5, 11);
            lh.beamMat.uniforms.uI.value = 0.42 * Math.pow(risen, 3) * (0.25 + 0.75 * near);
            lh.beam.visible = risen > 0.02;
            wu.uBeam.value.set(beamAim.x, beamAim.z, 0.45 + len * 0.07, 1.0 * Math.pow(risen, 3));
          }

          // adaptive quality: if frames run slow, drop the pixel ratio a notch (never below 0.6)
          let slow = 0, frames = 0;
          function render(dt) {
            composer.render();
            frames++;
            if (dt > 1 / 40) slow++;
            if (frames >= 90) {
              if (slow > 45 && pr > 0.6) { pr = Math.max(0.6, pr * 0.8); renderer.setPixelRatio(pr); composer.setPixelRatio?.(pr); resize(vw, vh); }
              frames = 0; slow = 0;
            }
          }

          resize(vw, vh);
          setGate(0);
          // compile everything once so the first animated frame doesn't hitch
          renderer.compile(scene, camera);

          return {
            resize, setGate, reset, update, render,
            get stir() { return stir; },
            setPointer(x, y, active) { pointer.set((x / vw) * 2 - 1, -(y / vh) * 2 + 1); if (!active && pointerActive) lastHit = null; pointerActive = active; },
            splash(x, y, k = 1) {
              const p = hitWater(new THREE.Vector2((x / vw) * 2 - 1, -(y / vh) * 2 + 1));
              if (p) { click = p; clickK = k; return true; }
              return false;
            },
            finishRise() { riseT = 10; setRise(10); },
          };
        }

        return { PAL, createScene };
        })();
        /* NOCTA — page orchestration.
         *
         * Timeline (first load, and again when the logo is clicked)
         *   0.0 s  the 3D scene is ready — nothing covers the stage while it builds
         *   +0.2   gate glide (3.6 s, sine.inOut): camera tilts up from the water to the rest view;
         *          letters start rising almost at once (0.16 s apart, 1.8 s each)
         *   +2.2   chrome in: pills drop (stagger .06), headline rows rise (1.1 s expo.out), readout + hint fade
         *
         * Interaction
         *   pointer move → scene.setPointer (water hand), click/tap → scene.splash + drop sound,
         *   cursor: 6 px dot + 38 px ring (ring lerps 0.18), both mix-blend difference.
         *   Sound (off by default): a synthesized drop on every splash, plus a quiet surf bed.
         *
         * Embedding: the hero is one 100vh stage (body). Sizes and pointer coordinates come from body's own box,
         * a pointer outside it doesn't stir the water (and the custom cursor hides), the 3D loop pauses while the
         * stage is scrolled off screen, and gsap gets elements rather than selector strings.
         */
        const { createScene } = __m_scene;

        const $ = (s) => document.querySelector(s);
        const $$ = (s) => [...document.querySelectorAll(s)];
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const mobile = matchMedia("(pointer: coarse)").matches || innerWidth < 800;
        const body = document.body;
        const box = () => body.getBoundingClientRect();
        // pointer -> stage coordinates; inside = over the hero
        const local = (e) => { const r = box(); const x = e.clientX - r.left, y = e.clientY - r.top; return { x, y, inside: x >= 0 && y >= 0 && x <= r.width && y <= r.height && body.contains(e.target) }; };

        // ------------------------------------------------------------------ 3D
        let scene = null;
        const sceneReady = createScene($("#bay"), { mobile, reduced })
          .then((s) => { scene = s; })
          .catch((e) => { console.warn("NOCTA: WebGL unavailable, using the still version", e); body.classList.add("no-gl"); });

        // ------------------------------------------------------------------ sound (WebAudio, synthesized)
        const sound = (() => {
          let ac = null, on = false, bed = null;
          const btns = [$("#sound")];
          const wave = $("#wavePath");
          let wt = 0;
          const drawWave = () => {      // the pill's little wave breathes while sound is on
            wt += 0.08;
            const amp = on ? 3.6 : 0;
            let d = "M1 6";
            for (let x = 1; x <= 27; x += 1) d += ` L${x} ${(6 + Math.sin(x * 0.55 + wt) * amp * Math.sin((x / 28) * Math.PI)).toFixed(2)}`;
            wave.setAttribute("d", d);
            requestAnimationFrame(drawWave);
          };
          drawWave();
          const ensure = () => {
            if (ac) return;
            ac = new (window.AudioContext || window.webkitAudioContext)();
            // surf bed: brown noise through a slow-swelling low-pass
            const len = ac.sampleRate * 4, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
            let last = 0;
            for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
            const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
            const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 420;
            const lfo = ac.createOscillator(), lfoG = ac.createGain(); lfo.frequency.value = 0.09; lfoG.gain.value = 180;
            lfo.connect(lfoG).connect(lp.frequency);
            const g = ac.createGain(); g.gain.value = 0;
            src.connect(lp).connect(g).connect(ac.destination);
            src.start(); lfo.start();
            bed = g;
          };
          const set = (v) => {
            on = v;
            if (on) ensure();
            if (ac) { ac.resume(); bed.gain.setTargetAtTime(on ? 0.07 : 0, ac.currentTime, 0.4); }
            btns[0].setAttribute("aria-pressed", String(on));
            btns[1].textContent = on ? "sound on" : "turn it on";
          };
          btns.forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); set(!on); }));
          return {
            drop(k = 1) {
              if (!on || !ac) return;
              const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
              const f0 = 700 + Math.random() * 500;
              o.type = "sine"; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 0.28, t + 0.14);
              g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22 * k, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
              o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.35);
            },
          };
        })();

        // ------------------------------------------------------------------ cursor
        const ring = $("#cursorRing"), dot = $("#cursorDot");
        const cur = { x: innerWidth / 2, y: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2 };
        let curOn = false;
        addEventListener("pointermove", (e) => {
          cur.x = e.clientX; cur.y = e.clientY;
          const inside = local(e).inside;
          if (inside && !curOn) { cur.rx = cur.x; cur.ry = cur.y; }   // re-entering: no ring sweep from the old spot
          if (inside !== curOn) { curOn = inside; ring.classList.toggle("off", !inside); dot.classList.toggle("off", !inside); }
          const hov = e.target.closest?.("[data-hover], button, a");
          const kind = hov ? (hov.dataset.hover || "link") : "";
          ring.classList.toggle("on-link", kind === "link");
          ring.classList.toggle("on-cta", kind === "cta");
          dot.classList.toggle("on-cta", kind === "cta");
        });
        addEventListener("pointerdown", () => ring.classList.add("press"));
        addEventListener("pointerup", () => ring.classList.remove("press"));

        // ------------------------------------------------------------------ water input
        let lastMove = 0, hinted = false, armed = false;   // armed: the bay takes input once the gate has played
        const onUI = (t) => t.closest?.("a, button, .readout");
        addEventListener("pointermove", (e) => {
          if (!scene || !armed) return;
          if (e.pointerType === "touch" && e.buttons === 0) return;
          const p = local(e);
          scene.setPointer(p.x, p.y, p.inside && !onUI(e.target));
          if (!p.inside) return;
          lastMove = performance.now();
          if (!hinted && e.pointerType !== "touch") { hinted = true; setTimeout(() => $("#hint").classList.remove("on"), 2200); }
        }, { passive: true });
        const leave = () => { scene?.setPointer(0, 0, false); curOn = false; ring.classList.add("off"); dot.classList.add("off"); };
        addEventListener("pointerleave", leave);
        document.addEventListener("mouseleave", leave);
        addEventListener("pointerup", (e) => { if (e.pointerType === "touch") scene?.setPointer(0, 0, false); });
        addEventListener("pointercancel", () => scene?.setPointer(0, 0, false));
        addEventListener("pointerdown", (e) => {
          if (!scene || !armed || onUI(e.target) || body.classList.contains("is-loading")) return;
          const p = local(e);
          if (!p.inside) return;
          if (scene.splash(p.x, p.y, e.pointerType === "touch" ? 1.4 : 1)) sound.drop();
          if (e.pointerType === "touch") scene.setPointer(p.x, p.y, true);
          if (!hinted) { hinted = true; $("#hint").classList.remove("on"); }
        });

        // ------------------------------------------------------------------ headline fit
        // one line per row; the widest row may use the space left of the readout, and the block stays short
        const fitHeadline = () => {
          const h = $("#headline"), ro = $("#readout");
          h.style.fontSize = "100px";
          const rows = [...h.querySelectorAll(".hl-in")];
          const widest = Math.max(...rows.map((r) => r.getBoundingClientRect().width));
          const narrow = innerWidth <= 800, st = box();   // narrow matches the CSS breakpoint
          if (narrow) $(".copy").style.bottom = `${ro.getBoundingClientRect().height + 16 + 22}px`;
          else $(".copy").style.bottom = "";
          const left = h.getBoundingClientRect().left;
          const availW = narrow ? st.width - (left - st.left) * 2 : ro.getBoundingClientRect().left - left - 36;
          const availH = st.height * (narrow ? 0.16 : 0.2);
          let fs = Math.max(Math.min((100 * availW) / widest, availH / (2 * 0.86), 150), 28);
          // re-measure at the new size (wide fonts don't scale perfectly linearly)
          for (let k = 0; k < 3; k++) {
            h.style.fontSize = `${fs.toFixed(1)}px`;
            const w = Math.max(...rows.map((r) => r.getBoundingClientRect().width));
            if (w <= availW) break;
            fs *= availW / w * 0.99;
          }
        };
        document.fonts?.ready.then(fitHeadline);
        document.fonts?.addEventListener?.("loadingdone", fitHeadline);
        document.fonts?.load?.('900 100px "Archivo"').then(fitHeadline);
        fitHeadline();

        // ------------------------------------------------------------------ readout: glow index + launch countdown
        const roGlow = $("#roGlow"), roBar = $("#roBar"), roLaunch = $("#roLaunch");
        $("#roDate").textContent = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
        let shownGlow = 0;
        const tickReadout = () => {
          const target = scene ? 0.18 + scene.stir * 0.8 : 0.18;
          shownGlow += (target - shownGlow) * 0.08;
          roGlow.textContent = shownGlow.toFixed(2);
          roBar.style.transform = `scaleX(${Math.min(1, shownGlow).toFixed(3)})`;
        };
        const tickLaunch = () => {
          const now = new Date(), next = new Date(now); next.setHours(21, 40, 0, 0);
          if (next <= now) next.setDate(next.getDate() + 1);
          const s = Math.floor((next - now) / 1000), hh = String(Math.floor(s / 3600)).padStart(2, "0"), mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0"), ss = String(s % 60).padStart(2, "0");
          roLaunch.innerHTML = `<span class="ro-at">21:40 · </span>${hh}:${mm}:${ss}`;
        };
        tickLaunch(); setInterval(tickLaunch, 1000);

        // ------------------------------------------------------------------ intro timeline
        let intro = null;
        function play() {
          intro?.kill();
          armed = false;
          body.classList.add("is-loading");
          const rows = $$(".hl-in"), drops = $$(".intro-drop"), fades = $$(".intro-fade");
          gsap.set(rows, { yPercent: 110 });
          gsap.set(drops, { y: -18, opacity: 0 });
          gsap.set(fades, { y: 14, opacity: 0 });
          $("#hint").classList.remove("on");
          scene?.reset();

          const gate = { t: 0 };
          intro = gsap.timeline();
          // wait for the 3D scene (first load only), then reveal
          intro.add(() => {
            intro.pause();
            sceneReady.then(() => {
              fitHeadline();
              intro.resume();
            });
          });
          intro.addLabel("out");
          intro.add(() => body.classList.remove("is-loading"), "out");
          if (reduced) {
            intro.add(() => { scene?.setGate(1); scene?.finishRise(); }, "out");
          } else {
            intro.to(gate, { t: 1, duration: 3.6, ease: "sine.inOut", onUpdate: () => scene?.setGate(gate.t) }, "out+=0.2");
          }
          const ui = reduced ? "out+=0.6" : "out+=2.4";
          intro.add(fitHeadline, ui);
          intro.to(drops, { y: 0, opacity: 1, duration: 0.8, ease: "expo.out", stagger: 0.06 }, ui);
          intro.to(rows, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.08 }, ui + "+=0.1");
          intro.to(fades, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08 }, ui + "+=0.25");
          intro.add(() => { armed = true; if (!hinted) $("#hint").classList.add("on"); }, reduced ? ui : "out+=3.8");
        }
        $("#logo").addEventListener("click", (e) => { e.stopPropagation(); play(); });

        // ------------------------------------------------------------------ loop
        let last = performance.now();
        const loop = (now) => {
          const dt = Math.min((now - last) / 1000, 0.1); last = now;
          cur.rx += (cur.x - cur.rx) * 0.18; cur.ry += (cur.y - cur.ry) * 0.18;
          ring.style.transform = `translate(${cur.rx}px, ${cur.ry}px)`;
          dot.style.transform = `translate(${cur.x}px, ${cur.y}px)`;
          const r = box();
          if (scene && r.bottom > 0 && r.top < innerHeight) {   // skip the 3D work while the hero is scrolled away
            // a pointer that hasn't moved for a while stops being a "hand" (so the ghost kayak can come by)
            if (performance.now() - lastMove > 4000) scene.setPointer(0, 0, false);
            scene.update(dt);
            scene.render(dt);
          }
          tickReadout();
          requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);

        addEventListener("resize", () => { const r = box(); scene?.resize(r.width, r.height); fitHeadline(); });
        play();
      }
  ]
  modules.forEach((m) => m().catch((e) => console.error('[KayakHeaderNocta] ' + ((e && e.stack) || e))))

  return () => {
    alive = false
    timers.forEach((id) => { G.clearTimeout(id); G.clearInterval(id) })
    cleanups.forEach((f) => f())
    rootEl.querySelectorAll('canvas').forEach((c) => {
      try { (c.getContext('webgl2') || c.getContext('webgl'))?.getExtension('WEBGL_lose_context')?.loseContext() } catch (_) {}
    })
  }
}
