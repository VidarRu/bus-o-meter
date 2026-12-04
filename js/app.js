// Kopplar ihop textrutan, mätaren och tipsen.
import { analyze, LEVELS } from './analyzer.js';

const PROV = {
  torr: `Biblioteket arrangerar en föreläsning avseende lokalhistoria. Arrangemanget äger rum i hörsalen och är kostnadsfritt. Deltagare erhåller information om verksamheten i samband med föreläsningen. Ingen föranmälan krävs. Målgruppen för aktiviteten är vuxna som är i behov av fördjupade kunskaper inom området.`,
  busig: `Psst! Gillar du drakar? 🐉
Kom och häng med oss på sagostund i fredag. Vi läser, vi fnissar och vi bygger en jättedrake av kartong.
Ta med mormor, kompisen eller nallen. Fika finns. Mums!`,
};

// Färger för de sex nivåerna: från dammigt skiffer till glödande rubin.
const FARGER = ['#5b5f63', '#7d6b4c', '#a88a3f', '#c9a227', '#d06a2c', '#b3262b'];

const SVG_NS = 'http://www.w3.org/2000/svg';
const CX = 200;
const CY = 222;

const $ = (sel) => document.querySelector(sel);
const textEl = $('#text');
const maskin = $('.maskin');

/** Punkt på cirkeln: grader där 0 = vänster, 180 = höger. */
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
  const band = $('#band');
  const streck = $('#streck');
  const siffror = $('#siffror');
  const r = 150;
  const per = 180 / LEVELS.length;
  LEVELS.forEach((_, i) => {
    const [x1, y1] = punkt(r, i * per + 0.6);
    const [x2, y2] = punkt(r, (i + 1) * per - 0.6);
    band.append(svgEl('path', {
      d: `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`,
      stroke: FARGER[i], 'stroke-width': 18, fill: 'none', opacity: 0.9,
    }));
  });
  for (let v = 0; v <= 100; v += 2) {
    const stor = v % 10 === 0;
    const [x1, y1] = punkt(stor ? 126 : 132, v * 1.8);
    const [x2, y2] = punkt(141, v * 1.8);
    streck.append(svgEl('line', { x1, y1, x2, y2, class: 'matare__streck', 'stroke-width': stor ? 2.4 : 1 }));
    if (stor) {
      const [tx, ty] = punkt(110, v * 1.8);
      const t = svgEl('text', { x: tx, y: ty + 4, 'text-anchor': 'middle', class: 'matare__siffra' });
      t.textContent = v;
      siffror.append(t);
    }
  }
  const skala = $('#skala');
  LEVELS.forEach((l, i) => {
    const li = document.createElement('li');
    li.textContent = l.name;
    li.style.setProperty('--niva-farg', FARGER[i]);
    skala.append(li);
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
    const v = Math.round(fran + (till - fran) * (1 - (1 - t) ** 3));
    el.textContent = String(v).padStart(3, '0');
    if (t < 1) animering = requestAnimationFrame(steg);
  };
  visatVarde = till;
  animering = requestAnimationFrame(steg);
}

const TYPER = {
  dose: { ikon: '⚖️', namn: 'Dosera' },
  down: { ikon: '🔧', namn: 'Skruva bort' },
  up: { ikon: '⚙️', namn: 'Skruva upp' },
  general: { ikon: '🎩', namn: 'Verkstadstips' },
  praise: { ikon: '🏆', namn: 'Bravo' },
};

function visaTips(tips) {
  const ul = $('#tips');
  ul.replaceChildren();
  if (tips.length === 0) {
    const li = document.createElement('li');
    li.className = 'tips__tom';
    li.textContent = 'Här dyker mekanikerns tips upp när mätaren har fått något att tugga på.';
    ul.append(li);
    return;
  }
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

function uppdatera() {
  const r = analyze(textEl.value);
  const vinkel = r.score === null ? -90 : -90 + r.score * 1.8;
  $('#visare').style.transform = `rotate(${vinkel}deg)`;
  rullaRaknare(r.score);

  const skalLista = [...document.querySelectorAll('#skala li')];
  skalLista.forEach((li, i) => li.setAttribute('aria-current', String(r.level?.index === i)));

  if (r.score === null) {
    $('#niva').textContent = 'Väntar på text …';
    $('#niva-text').textContent = 'Klistra in din text och dra i spaken.';
    $('#statistik').textContent = '0 ord';
    $('.matare__svg title').textContent = 'Bus-o-metern väntar på text';
    delete maskin.dataset.niva;
  } else {
    $('#niva').textContent = r.level.name;
    $('#niva-text').textContent = r.level.blurb;
    const { words, sentences, avgSentence, lix } = r.stats;
    $('#statistik').textContent = `${words} ord · ${sentences} ${sentences === 1 ? 'mening' : 'meningar'} · ${avgSentence} ord per mening · LIX ${lix}`;
    $('.matare__svg title').textContent = `Bus-o-metern visar ${r.score} av 100: ${r.level.name}`;
    maskin.dataset.niva = String(r.level.index);
  }
  visaTips(r.tips);
  visaVentiler(r.signals);
}

let vanta;
textEl.addEventListener('input', () => {
  clearTimeout(vanta);
  vanta = setTimeout(uppdatera, 350);
});

$('#spak').addEventListener('click', () => {
  const spak = $('#spak');
  spak.classList.add('drar');
  // Nolla visaren först så att man ser den svinga upp.
  $('#visare').style.transform = 'rotate(-90deg)';
  setTimeout(uppdatera, 380);
  setTimeout(() => spak.classList.remove('drar'), 700);
});

document.querySelectorAll('[data-prov]').forEach((knapp) => {
  knapp.addEventListener('click', () => {
    textEl.value = PROV[knapp.dataset.prov];
    $('#spak').click();
  });
});

$('#tom').addEventListener('click', () => {
  textEl.value = '';
  uppdatera();
  textEl.focus();
});

ritaTavla();
uppdatera();
