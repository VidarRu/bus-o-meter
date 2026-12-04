// Kopplar ihop textrutan, spaken, mätaren och mekanikerns anteckningar.
import { analyze, LEVELS } from './analyzer.js';

const PROV = {
  torr: `Biblioteket arrangerar en föreläsning avseende lokalhistoria. Arrangemanget äger rum i hörsalen och är kostnadsfritt. Deltagare erhåller information om verksamheten i samband med föreläsningen. Ingen föranmälan krävs. Målgruppen för aktiviteten är vuxna som är i behov av fördjupade kunskaper inom området.`,
  busig: `Psst! Gillar du drakar? 🐉
Kom och häng med oss på sagostund i fredag. Vi läser, vi fnissar och vi bygger en jättedrake av kartong.
Ta med mormor, kompisen eller nallen. Fika finns. Mums!`,
};

// Färger för de sex nivåerna: från dammigt skiffer till glödande rubin.
const FARGER = ['#5b5f63', '#7d6b4c', '#a88a3f', '#c9a227', '#d06a2c', '#b3262b'];
const HALL_MS = 1000; // så länge spaken måste hållas nere
const BOTTEN = 0.92; // hur långt ner räknas som "hela vägen"

const SVG_NS = 'http://www.w3.org/2000/svg';
const CX = 200;
const CY = 222;

const $ = (sel) => document.querySelector(sel);
const textEl = $('#text');
const spegel = $('#spegel');
const spak = $('#spak');
const maskin = $('.maskin');
const tipsPanel = $('.panel--tips');
const skylt = $('.skylt');

let senaste = null; // { text, result } från senaste mätningen

// ===================== Mätartavlan =====================

function punkt(r, grader) {
  const rad = Math.PI - (grader * Math.PI) / 180;
  return [CX + r * Math.cos(rad), CY - r * Math.sin(rad)];
}

function svgEl(name, attrs) {
  const el = document.createElementNS(SVG_NS, name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function ritaTavla() {
  const r = 150;
  const per = 180 / LEVELS.length;
  LEVELS.forEach((_, i) => {
    const [x1, y1] = punkt(r, i * per + 0.6);
    const [x2, y2] = punkt(r, (i + 1) * per - 0.6);
    $('#band').append(svgEl('path', {
      d: `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`,
      stroke: FARGER[i], 'stroke-width': 18, fill: 'none', opacity: 0.9,
    }));
  });
  for (let v = 0; v <= 100; v += 2) {
    const stor = v % 10 === 0;
    const [x1, y1] = punkt(stor ? 126 : 132, v * 1.8);
    const [x2, y2] = punkt(141, v * 1.8);
    $('#streck').append(svgEl('line', { x1, y1, x2, y2, class: 'matare__streck', 'stroke-width': stor ? 2.4 : 1 }));
    if (stor) {
      const [tx, ty] = punkt(110, v * 1.8);
      const t = svgEl('text', { x: tx, y: ty + 4, 'text-anchor': 'middle', class: 'matare__siffra' });
      t.textContent = v;
      $('#siffror').append(t);
    }
  }
  LEVELS.forEach((l, i) => {
    const li = document.createElement('li');
    li.textContent = l.name;
    li.style.setProperty('--niva-farg', FARGER[i]);
    $('#skala').append(li);
  });
}

let visatVarde = 0;
let animering = null;
function rullaRaknare(till) {
  cancelAnimationFrame(animering);
  const el = $('#raknare');
  if (till === null) { el.textContent = '---'; visatVarde = 0; return; }
  const fran = visatVarde;
  const start = performance.now();
  const steg = (nu) => {
    const t = Math.min(1, (nu - start) / 900);
    el.textContent = String(Math.round(fran + (till - fran) * (1 - (1 - t) ** 3))).padStart(3, '0');
    if (t < 1) animering = requestAnimationFrame(steg);
  };
  visatVarde = till;
  animering = requestAnimationFrame(steg);
}

const visare = (score) => {
  $('#visare').style.transform = `rotate(${score === null ? -90 : -90 + score * 1.8}deg)`;
};

// ===================== Markeringar i texten =====================

function markera(ranges) {
  const text = textEl.value;
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const delar = [];
  let pos = 0;
  for (const r of sorted) {
    const start = Math.max(r.start, pos);
    if (r.end <= start) continue;
    if (start > pos) delar.push(document.createTextNode(text.slice(pos, start)));
    const mark = document.createElement('mark');
    mark.textContent = text.slice(start, r.end);
    delar.push(mark);
    pos = r.end;
  }
  delar.push(document.createTextNode(`${text.slice(pos)}​`));
  spegel.replaceChildren(...delar);
  spegel.scrollTop = textEl.scrollTop;

  // Rulla fram till första markeringen om den inte syns.
  const forsta = spegel.querySelector('mark');
  if (forsta) {
    const top = forsta.offsetTop;
    if (top < textEl.scrollTop || top > textEl.scrollTop + textEl.clientHeight - 30) {
      textEl.scrollTop = Math.max(0, top - textEl.clientHeight / 3);
      spegel.scrollTop = textEl.scrollTop;
    }
  }
}

function slackMarkering() {
  spegel.replaceChildren();
  document.querySelectorAll('.tips li.aktiv').forEach((li) => li.classList.remove('aktiv'));
}

textEl.addEventListener('scroll', () => { spegel.scrollTop = textEl.scrollTop; });

// ===================== Anteckningarna =====================

const TYPER = {
  praise: { ikon: '🏆', namn: 'Bravo' },
  dose: { ikon: '⚖️', namn: 'Dosera' },
  down: { ikon: '🔧', namn: 'Skruva bort' },
  up: { ikon: '⚙️', namn: 'Skruva upp' },
  general: { ikon: '🎩', namn: 'Verkstadstips' },
};

function tomtMeddelande(text) {
  const li = document.createElement('li');
  li.className = 'tips__tom';
  li.textContent = text;
  $('#tips').replaceChildren(li);
}

function visaTips(tips) {
  const ul = $('#tips');
  ul.replaceChildren();
  for (const tip of tips) {
    const typ = TYPER[tip.kind];
    const li = document.createElement('li');
    li.dataset.kind = tip.kind;

    const ikon = document.createElement('span');
    ikon.className = 'tips__ikon';
    ikon.setAttribute('aria-hidden', 'true');
    ikon.textContent = typ.ikon;

    const kropp = document.createElement('div');
    const etikett = document.createElement('span');
    etikett.className = 'tips__typ';
    etikett.textContent = typ.namn;
    kropp.append(etikett, document.createTextNode(tip.text));
    if (tip.example) {
      const ex = document.createElement('span');
      ex.className = 'tips__exempel';
      ex.textContent = `Till exempel: ${tip.example}`;
      kropp.append(ex);
    }
    li.append(ikon, kropp);

    if (tip.ranges.length > 0) {
      li.classList.add('pekbar');
      li.tabIndex = 0;
      const pekare = document.createElement('span');
      pekare.className = 'tips__pekare';
      pekare.textContent = tip.ranges.length > 1 ? `· ${tip.ranges.length} ställen i texten` : '· visa i texten';
      etikett.append(pekare);
      const visa = () => {
        if (arInaktuell()) return;
        slackMarkering();
        li.classList.add('aktiv');
        markera(tip.ranges);
      };
      li.addEventListener('mouseenter', visa);
      li.addEventListener('focus', visa);
      li.addEventListener('mouseleave', slackMarkering);
      li.addEventListener('blur', slackMarkering);
      // Pekskärm: tryck för att visa, tryck igen för att släcka.
      li.addEventListener('click', () => {
        if (li.classList.contains('aktiv')) { slackMarkering(); return; }
        visa();
        // På mobilen ligger texten långt upp – rulla dit om den inte syns.
        const ruta = textEl.getBoundingClientRect();
        if (ruta.bottom < 0 || ruta.top > window.innerHeight) textEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    ul.append(li);
  }
}

function visaVentiler(signals) {
  const ul = $('#ventiler');
  ul.replaceChildren();
  const max = Math.max(1, ...signals.map((s) => Math.abs(s.delta)));
  for (const s of signals) {
    const li = document.createElement('li');
    li.dataset.kind = s.kind;
    const namn = document.createElement('span');
    namn.textContent = s.count > 1 ? `${s.label} (${s.count})` : s.label;
    const varde = document.createElement('span');
    varde.className = 'ventiler__varde';
    varde.textContent = s.delta > 0 ? `+${s.delta}` : String(s.delta);
    const stapel = document.createElement('span');
    stapel.className = 'ventiler__stapel';
    const fyll = document.createElement('span');
    fyll.style.width = `${(Math.abs(s.delta) / max) * 100}%`;
    stapel.append(fyll);
    li.append(namn, varde, stapel);
    ul.append(li);
  }
}

// ===================== Mätning och lägen =====================

function satSkylt(niva, text) {
  $('#niva').textContent = niva;
  $('#niva-text').textContent = text;
}

function uppdateraStatistik() {
  const antal = (textEl.value.match(/[\p{L}\p{N}]+/gu) || []).length;
  if (senaste?.text === textEl.value && senaste.result.score !== null) {
    const { words, sentences, avgSentence, lix } = senaste.result.stats;
    $('#statistik').textContent = `${words} ord · ${sentences} ${sentences === 1 ? 'mening' : 'meningar'} · ${avgSentence} ord per mening · LIX ${lix}`;
  } else {
    $('#statistik').textContent = `${antal} ord`;
  }
}

const arInaktuell = () => senaste !== null && senaste.text !== textEl.value;

function visaLage() {
  const inaktuell = arInaktuell();
  tipsPanel.classList.toggle('inaktuell', inaktuell);
  skylt.classList.toggle('inaktuell', inaktuell);
  if (inaktuell) {
    slackMarkering();
    satSkylt('Texten har ändrats', 'Dra i spaken igen för en ny mätning.');
  } else if (senaste?.result.level) {
    satSkylt(senaste.result.level.name, senaste.result.level.blurb);
  }
  uppdateraStatistik();
}

function mat() {
  const text = textEl.value;
  const r = analyze(text);
  senaste = { text, result: r };
  slackMarkering();

  // Visaren faller först till noll och svingar sedan upp.
  visare(null);
  setTimeout(() => visare(r.score), 120);
  rullaRaknare(r.score);

  [...document.querySelectorAll('#skala li')].forEach((li, i) => li.setAttribute('aria-current', String(r.level?.index === i)));

  if (r.score === null) {
    satSkylt('Tom lucka!', 'Mekanikern hittar ingen text. Klistra in något först.');
    $('.matare__svg title').textContent = 'Bus-o-metern väntar på text';
    delete maskin.dataset.niva;
    tomtMeddelande('Luckan är tom. Klistra in en text och dra igen.');
    visaVentiler([]);
    senaste = null;
  } else {
    $('.matare__svg title').textContent = `Bus-o-metern visar ${r.score} av 100: ${r.level.name}`;
    maskin.dataset.niva = String(r.level.index);
    visaTips(r.tips);
    visaVentiler(r.signals);
  }
  visaLage();
}

textEl.addEventListener('input', visaLage);

// ===================== Spaken =====================

const satDragen = (v) => spak.style.setProperty('--dragen', String(v));
const satTryck = (v) => spak.style.setProperty('--tryck', String(v));
const schaktHojd = () => spak.querySelector('.spak__schakt').getBoundingClientRect().height - 48;

let drag = null; // { startY, rorde, hallStart, avfyrad }
let tryckRaf = null;

function startaHall() {
  if (drag.hallStart !== null) return;
  drag.hallStart = performance.now();
  spak.classList.add('trycker');
  const steg = (nu) => {
    if (!drag || drag.hallStart === null) return;
    const t = Math.min(1, (nu - drag.hallStart) / HALL_MS);
    satTryck(t);
    if (t >= 1 && !drag.avfyrad) {
      drag.avfyrad = true;
      avfyra();
      return;
    }
    tryckRaf = requestAnimationFrame(steg);
  };
  tryckRaf = requestAnimationFrame(steg);
}

function avbrytHall() {
  cancelAnimationFrame(tryckRaf);
  if (drag) drag.hallStart = null;
  spak.classList.remove('trycker');
  if (!drag?.avfyrad) satTryck(0);
}

function avfyra() {
  spak.classList.remove('trycker');
  spak.classList.add('klar');
  mat();
  setTimeout(() => {
    spak.classList.remove('klar');
    satTryck(0);
  }, 900);
}

function slapp() {
  avbrytHall();
  spak.classList.remove('dras');
  satDragen(0);
  drag = null;
}

function visaPratbubbla() {
  const bubbla = $('#pratbubbla');
  bubbla.hidden = false;
  spak.classList.remove('vicka');
  void spak.offsetWidth; // starta om animationen
  spak.classList.add('vicka');
  clearTimeout(visaPratbubbla.timer);
  visaPratbubbla.timer = setTimeout(() => { bubbla.hidden = true; }, 2500);
}

spak.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  e.preventDefault();
  spak.setPointerCapture(e.pointerId);
  spak.classList.add('dras');
  drag = { startY: e.clientY, rorde: false, hallStart: null, avfyrad: false };
});

spak.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dy = e.clientY - drag.startY;
  if (Math.abs(dy) > 6) drag.rorde = true;
  const v = Math.max(0, Math.min(1, dy / schaktHojd()));
  satDragen(v);
  if (drag.avfyrad) return;
  if (v >= BOTTEN) startaHall(); else avbrytHall();
});

const slut = () => {
  if (!drag) return;
  const varKlick = !drag.rorde;
  const avfyrad = drag.avfyrad;
  slapp();
  if (varKlick && !avfyrad) visaPratbubbla();
};
spak.addEventListener('pointerup', slut);
spak.addEventListener('pointercancel', slut);
spak.addEventListener('lostpointercapture', slut);

/** Automatisk dragning: för tangentbord, kortkommando och provtexterna. */
let autoTimer = null;
function autoDra() {
  if (drag) return;
  clearTimeout(autoTimer);
  satDragen(1);
  spak.classList.add('trycker');
  const start = performance.now();
  const steg = (nu) => {
    const t = Math.min(1, (nu - start) / 600);
    satTryck(t);
    if (t < 1) { requestAnimationFrame(steg); return; }
    avfyra();
    autoTimer = setTimeout(() => satDragen(0), 250);
  };
  setTimeout(() => requestAnimationFrame(steg), 250);
}

// Mellanslag/Enter på spaken (ett "klick" utan pekare har detail 0).
spak.addEventListener('click', (e) => { if (e.detail === 0) autoDra(); });

textEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    autoDra();
  }
});

// ===================== Knappar =====================

document.querySelectorAll('[data-prov]').forEach((knapp) => {
  knapp.addEventListener('click', () => {
    textEl.value = PROV[knapp.dataset.prov];
    visaLage();
    autoDra();
  });
});

$('#tom').addEventListener('click', () => {
  textEl.value = '';
  senaste = null;
  slackMarkering();
  visare(null);
  rullaRaknare(null);
  delete maskin.dataset.niva;
  document.querySelectorAll('#skala li').forEach((li) => li.setAttribute('aria-current', 'false'));
  satSkylt('Dra i spaken!', 'Klistra in din text, dra ner spaken och håll kvar.');
  tomtMeddelande('Mekanikern väntar. Dra i spaken så tittar hen på din text.');
  visaVentiler([]);
  visaLage();
  textEl.focus();
});

// Mac-användare ser ⌘ i stället för Ctrl.
if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) {
  $('.spak__genvag').textContent = 'eller ⌘+Enter';
}

ritaTavla();
satSkylt('Dra i spaken!', 'Klistra in din text, dra ner spaken och håll kvar.');
visaLage();
