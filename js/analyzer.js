// Bus-o-meterns analysmotor. Ren funktion utan DOM – går att köra i både
// webbläsaren och Node (för tester). Alla ordlistor finns i lexicon.js.
//
// Varje tips har en lista "ranges" med teckenpositioner i den text som
// skickades in, så att gränssnittet kan markera exakt vad tipset gäller.

import {
  STELA_ORD, SUBSTANTIVSJUKA, PASSIVA_VERB, OPERSONLIGA_ORD, ORGANISATIONSORD,
  STELA_INLEDNINGAR, TILLTAL_DU, TILLTAL_VI, UPPMANINGAR, VARDAGSORD, LJUDORD,
  SMAORD, SKRUVTIPS, KLYSCHOR, TOMMA_SUPERLATIV, FYLLNADSORD, DET_FINNS,
  SVAGA_VERB, LEVANDE_VERB, SINNESORD, KONTRASTORD,
} from './lexicon.js';

export const LEVELS = [
  { name: 'Paragrafdamm', blurb: 'Texten kunde ha stämplats i tre exemplar. Dags att blåsa bort dammet!' },
  { name: 'Protokollet', blurb: 'Korrekt och prydligt – men läsaren gäspar diskret bakom handen.' },
  { name: 'Fikarumsprat', blurb: 'Nu börjar det låta som en människa! Lite mer krydda, så.' },
  { name: 'Glimten i ögat', blurb: 'Där satt den! Texten blinkar åt läsaren.' },
  { name: 'Busfröet', blurb: 'Det kittlar i texten. Läsaren ler redan.' },
  { name: 'Full rulle i barnavdelningen', blurb: 'Kuddar i luften och sagor på högvarv. Maxat bus!' },
].map((l, index) => ({ ...l, index }));

const LONG_SENTENCE = 25; // ord (Socialstyrelsens språkliga profil)
const LONG_WORD = 16; // bokstäver
const SHORT_SENTENCE = 4; // ord
const FLAT_OPENER = 6; // ord: längre inledning utan fråga/krok räknas som platt
const BASELINE = -12; // en helt neutral text hamnar i Fikarumsprat

// ---------- ordlistor → reguljära uttryck ----------

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Gör om ett ordlisteuttryck ("erhåll*", "äger rum") till ett reguljärt uttryck. */
function patternSource(entry) {
  const lead = entry.startsWith('*') ? '\\p{L}*' : '';
  const body = entry
    .replace(/^\*/, '')
    .split(/\s+/)
    .map((part) => part.split('*').map(escapeRe).join('\\p{L}*'))
    .join('\\s+');
  return `(?<![\\p{L}\\p{N}])${lead}${body}(?![\\p{L}\\p{N}])`;
}

const compile = (entry) => new RegExp(patternSource(entry), 'giu');
const compileList = (list) => list.map((item) =>
  typeof item === 'string' ? { re: compile(item), item } : { re: compile(item.hitta), item });

const STIFF = compileList(STELA_ORD);
const CLICHES = compileList(KLYSCHOR);
const HYPE = compileList(TOMMA_SUPERLATIV);
const FILLERS = compileList(FYLLNADSORD);
const NOUNY = compileList(SUBSTANTIVSJUKA);
const PASSIVE = compileList(PASSIVA_VERB).concat(
  [{ re: /(?<![\p{L}\p{N}])\p{L}{2,}(?:eras|erades)(?![\p{L}\p{N}])/giu, item: '*eras' }]);
const IMPERSONAL = compileList(OPERSONLIGA_ORD);
const CASUAL = compileList(VARDAGSORD);
const SOUNDS = compileList(LJUDORD);
const VIVID = compileList([...LEVANDE_VERB, ...SINNESORD]);
const STIFF_OPENERS = compileList(STELA_INLEDNINGAR);
const THERE_IS = compileList(DET_FINNS);

const wordSet = (list) => new Set(list.map((w) => w.toLowerCase()));
const DU = wordSet(TILLTAL_DU);
const VI = wordSet(TILLTAL_VI);
const IMPERATIVES = wordSet(UPPMANINGAR);
const STOP = wordSet(SMAORD);
const WEAK = wordSet(SVAGA_VERB);
const CONTRAST = wordSet(KONTRASTORD);
const ORG_RE = ORGANISATIONSORD.map((w) => new RegExp(`^${patternSource(w)}$`, 'iu'));

const WORD_RE = /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;
const EMOJI_RE = /\p{Extended_Pictographic}/gu;
const TRIPLE_RE = /(?<![\p{L}\p{N}])([\p{L}-]+),\s+([\p{L}-]+)\s+(och|eller)\s+([\p{L}-]+)(?![\p{L}\p{N}])/gu;

// ---------- hjälpare ----------

/** Alla träffar i texten. Överlappande träffar räknas en gång (längsta vinner). */
function findAll(compiled, text) {
  const hits = [];
  for (const { re, item } of compiled) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      hits.push({ item, match: m[0], start: m.index, end: m.index + m[0].length });
    }
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  const kept = [];
  for (const h of hits) {
    const last = kept[kept.length - 1];
    if (last && h.start < last.end) continue;
    kept.push(h);
  }
  return kept;
}

const overlaps = (a, b) => a.start < b.end && b.start < a.end;
const range = (h) => ({ start: h.start, end: h.end });
const period = (t) => (/[.!?…”]$/u.test(t) ? t : `${t}.`);
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const quote = (s, max = 60) => (s.length > max ? `${s.slice(0, max).trimEnd()} …` : s);
const letters = (w) => (w.match(/\p{L}/gu) || []).length;
const list = (words) => words.map((w) => `”${w}”`).join(', ');
const uniqLower = (hits, n = 3) => [...new Set(hits.map((h) => h.match.toLowerCase()))].slice(0, n);

/** Dela upp text i meningar (punkt/utrop/fråga eller radbrytning) med positioner. */
export function splitSentences(text) {
  const out = [];
  const push = (from, to) => {
    const raw = text.slice(from, to);
    const lead = raw.length - raw.trimStart().length;
    const trimmed = raw.trim();
    if (trimmed && (trimmed.match(WORD_RE) || []).length > 0) {
      out.push({ text: trimmed, start: from + lead, end: from + lead + trimmed.length });
    }
  };
  let last = 0;
  for (const m of text.matchAll(/(?<=[.!?…])\s+|\n+/gu)) {
    push(last, m.index);
    last = m.index + m[0].length;
  }
  push(last, text.length);
  return out;
}

function wordsWithPos(sentence) {
  return [...sentence.text.matchAll(WORD_RE)].map((m) => ({
    w: m[0], lower: m[0].toLowerCase(), start: sentence.start + m.index, end: sentence.start + m.index + m[0].length,
  }));
}

// ---------- huvudfunktion ----------

/**
 * Analysera en text.
 * @param {string} input
 * @returns {{score:number|null, level:object|null, signals:object[], tips:object[], stats:object, raw:number}}
 */
export function analyze(input) {
  const text = input || '';
  if ((text.match(WORD_RE) || []).length === 0) {
    return { score: null, level: null, signals: [], tips: [], stats: { words: 0, sentences: 0, lix: 0, avgSentence: 0 }, raw: 0 };
  }

  const sentences = splitSentences(text).map((s) => ({ ...s, words: wordsWithPos(s) }));
  const words = sentences.flatMap((s) => s.words);
  const longWordsLix = words.filter((w) => letters(w.w) > 6).length;
  const lix = Math.round(words.length / sentences.length + (longWordsLix * 100) / words.length);
  const stats = {
    words: words.length,
    sentences: sentences.length,
    lix,
    avgSentence: Math.round((words.length / sentences.length) * 10) / 10,
  };

  const signals = [];
  const tips = { dose: [], down: [], up: [] };
  const tip = (kind, textStr, ranges = [], example) => {
    const t = { kind, text: textStr, ranges };
    if (example) t.example = example;
    tips[kind].push(t);
  };
  let sum = BASELINE;
  /** Lägg till en signal: antal × vikt, med tak. */
  const add = (label, kind, count, each, cap) => {
    if (count <= 0) return;
    const delta = kind === 'up' ? Math.min(count * each, cap) : -Math.min(count * each, cap);
    signals.push({ label, kind, count, delta });
    sum += delta;
  };

  // Det som redan har fått ett tips ska inte få ett till från en annan regel.
  const claimed = [];
  const fresh = (hits) => hits.filter((h) => !claimed.some((c) => overlaps(c, h)));
  const claim = (hits) => { claimed.push(...hits.map(range)); return hits; };

  /** Ett tips per unikt ordlisteuttryck, med alla dess förekomster markerade. */
  const tipPerEntry = (hits, kind, makeText) => {
    const byItem = new Map();
    for (const h of hits) {
      if (!byItem.has(h.item)) byItem.set(h.item, []);
      byItem.get(h.item).push(h);
    }
    for (const [, hs] of byItem) tip(kind, makeText(hs[0]), hs.map(range));
  };

  // ===== Det som drar ner =====

  const cliches = claim(findAll(CLICHES, text));
  add('Klyschor', 'down', cliches.length, 5, 20);
  tipPerEntry(cliches, 'down', (h) => `Klyscha: ”${h.match}” – ${period(h.item.råd)}`);

  const stiff = claim(fresh(findAll(STIFF, text)));
  add('Stela ord', 'down', stiff.length, 5, 25);
  tipPerEntry(stiff, 'down', (h) => (h.item.råd
    ? `”${h.match}” – ${period(h.item.råd)}`
    : `Byt ”${h.match}” mot ”${h.item.byt}”.`));

  const nouny = claim(fresh(findAll(NOUNY, text)));
  add('Substantivsjuka', 'down', nouny.length, 4, 12);
  tipPerEntry(nouny, 'down', (h) => (h.item.råd
    ? `Substantivsjuka: ”${h.match}” – ${period(h.item.råd)}`
    : `Substantivsjuka: ”${h.match}” – skriv hellre ”${h.item.byt}”.`));

  const hype = claim(fresh(findAll(HYPE, text)));
  add('Tomma superlativ', 'down', hype.length, 4, 16);
  if (hype.length) {
    tip('down', `Tomma superlativ: ${list(uniqLower(hype))}. De lovar men visar inget. Visa i stället vad som händer – vad ser, hör eller smakar man?`, hype.map(range));
  }

  const fillers = claim(fresh(findAll(FILLERS, text)));
  add('Fyllnadsord', 'down', fillers.length, 2, 8);
  if (fillers.length) {
    tip('down', `Fyllnadsord: ${list(uniqLower(fillers))}. Stryk dem – meningen blir starkare utan.`, fillers.map(range));
  }

  const passive = claim(fresh(findAll(PASSIVE, text)));
  add('Passiv form', 'down', passive.length, 3, 12);
  if (passive.length) {
    tip('down', `Passiv form (${list(uniqLower(passive))}) gömmer vem som gör något. Befolka texten: ”Vi bjuder på fika” i stället för ”Fika serveras”.`, passive.map(range));
  }

  const impersonal = claim(fresh(findAll(IMPERSONAL, text)));
  add('Opersonliga ord', 'down', impersonal.length, 3, 12);
  if (impersonal.length) {
    tip('down', `${list(uniqLower(impersonal))} håller läsaren på armlängds avstånd. Prata direkt till personen: ”du”, ”ni” eller ”du som gillar …”.`, impersonal.map(range));
  }

  const thereIs = sentences
    .map((s) => findAll(THERE_IS, s.text).find((h) => h.start === 0) && s)
    .filter(Boolean);
  add('”Det finns”-meningar', 'down', thereIs.length, 3, 9);
  if (thereIs.length) {
    tip('down', 'Meningar som börjar med ”Det finns/Det är” står still. Låt någon göra något: ”Det finns möjlighet att pyssla” → ”Du kan pyssla”.',
      thereIs.map((s) => ({ start: s.start, end: s.start + s.text.split(/\s+/).slice(0, 2).join(' ').length })));
  }

  const weak = words.filter((w) => WEAK.has(w.lower));
  if (words.length >= 15 && weak.length / words.length > 0.08) {
    add('Svaga verb', 'down', 1, 5, 5);
    tip('down', `Många ”är”, ”finns” och ”har” (${weak.length} st) gör texten stillastående. Byt några mot levande verb: smyga, knapra, viska, susa.`, weak.map(range));
  }

  const longSentences = sentences.map((s, i) => ({ s, i })).filter(({ s }) => s.words.length > LONG_SENTENCE);
  add('Långa meningar', 'down', longSentences.length, 5, 15);
  for (const { s, i } of longSentences.slice(0, 3)) {
    tip('down', `Mening ${i + 1} är ${s.words.length} ord lång: ”${quote(s.text, 50)}”. Dela den – en mening, en tanke.`, [range(s)]);
  }

  const longWords = words.filter((w) => letters(w.w) >= LONG_WORD);
  const longWordSet = [...new Set(longWords.map((w) => w.lower))];
  add('Långa ord', 'down', longWordSet.length, 2, 10);
  if (longWordSet.length) {
    tip('down', `Långa ord tynger: ${list(longWordSet.slice(0, 3))}. Kan du dela upp eller byta ut dem?`, longWords.map(range));
  }

  if (lix > 50) add('Svårläst (högt LIX)', 'down', 1, Math.max(1, Math.round(Math.min(10, (lix - 50) / 2))), 10);

  // --- Inledningen: den viktigaste meningen ---
  // Är första meningen ett kort utrop ("Psst!") räknas nästa mening också in.
  const first = sentences[0];
  const opener = first.words.length <= 2 && sentences[1]
    ? { text: `${first.text} ${sentences[1].text}`, start: first.start, end: sentences[1].end, words: [...first.words, ...sentences[1].words] }
    : first;
  const openerQuestion = opener.text.includes('?');
  const openerSound = findAll(SOUNDS, opener.text).length > 0;
  const openerNumber = /\d/.test(opener.text);
  const openerContrast = opener.words.some((w) => CONTRAST.has(w.lower));
  const orgFirst = ORG_RE.some((re) => re.test(first.words[0].w));
  const stiffOpener = findAll(STIFF_OPENERS, first.text).some((h) => h.start === 0);

  if (openerQuestion) {
    add('Fråga i inledningen', 'up', 1, 12, 12);
  } else if (orgFirst || stiffOpener) {
    add('Organisationen först', 'down', 1, 6, 6);
    tip('down', `Inledningen börjar med ${orgFirst ? `”${first.words[0].w}”` : 'en stel fras'}. Börja i stället med en fråga till läsaren eller ett litet skämt.`,
      [range(first)], 'Vet du vad en bokdrake äter till frukost?');
  } else if (openerSound || openerNumber || openerContrast || first.words.length <= FLAT_OPENER) {
    add('Krok i inledningen', 'up', 1, 5, 5);
  } else {
    add('Platt inledning', 'down', 1, 6, 6);
    tip('down', 'Inledningen är en vanlig påståendemening. Första raden avgör om någon läser vidare – börja med en fråga, ett skämt eller något oväntat.',
      [range(first)], 'Har du någonsin sett en tomte limma fast sig själv?');
  }

  // --- Tilltal ---
  const du = words.filter((w) => DU.has(w.lower));
  const vi = words.filter((w) => VI.has(w.lower));
  if (du.length + vi.length === 0) {
    add('Inget personligt tilltal', 'down', 1, 8, 8);
    tip('up', 'Tilltala läsaren! ”Du”, ”ni” och ”vi” är det snabbaste sättet att få värme i texten.', [], 'Gillar du deckare? Då har vi en kväll för dig.');
  } else {
    add('Personligt tilltal', 'up', 1, Math.min(14, du.length * 4 + vi.length * 2), 14);
    if (vi.length > du.length) {
      tip('up', `Texten säger ”vi” ${vi.length} gånger men ”du” bara ${du.length}. Vänd på det – skriv om vad läsaren får, inte om vad ni gör.`, vi.map(range));
    }
  }

  // ===== Det som drar upp =====

  const questions = sentences.filter((s) => s.text.includes('?') && !(s.start >= opener.start && s.end <= opener.end));
  add('Frågor till läsaren', 'up', questions.length, 4, 8);
  if (!openerQuestion && questions.length === 0) {
    tip('up', 'Ställ en fråga direkt till läsaren – gärna i första meningen.', [], 'Vet du hur många pepparkakor som ryms i en bokhylla?');
  }

  const imperatives = sentences.filter((s) => IMPERATIVES.has(s.words[0].lower));
  add('Uppmaningar', 'up', imperatives.length, 3, 9);
  const last = sentences[sentences.length - 1];
  if (sentences.length >= 2) {
    if (IMPERATIVES.has(last.words[0].lower)) {
      add('Avslutar med uppmaning', 'up', 1, 4, 4);
    } else {
      tip('up', 'Avsluta med en uppmaning – säg vad läsaren ska göra.', [range(last)], 'Kom förbi! Ta med en kompis – eller en nalle.');
    }
  }

  const casual = findAll(CASUAL, text);
  add('Vardagsord', 'up', casual.length, 2, 10);
  const sounds = findAll(SOUNDS, text);
  add('Ljudord', 'up', sounds.length, 4, 12);
  if (casual.length === 0 && sounds.length === 0) {
    tip('up', 'Strö ut ett vardagsord eller ljudord.', [], 'Psst! Mums! Hoppsan!');
  }

  const vivid = findAll(VIVID, text);
  add('Levande verb och sinnesord', 'up', vivid.length, 3, 12);
  if (vivid.length === 0) {
    tip('up', 'Måla en bild med sinnena: vad doftar, knastrar eller kladdar?', [], 'Det doftar kanel och limpistolen fräser.');
  }

  // Konkreta detaljer: siffror och namn (versal mitt i en mening).
  const numbers = words.filter((w) => /\d/.test(w.w));
  const names = sentences.flatMap((s) => s.words.slice(1).filter((w) => /^\p{Lu}/u.test(w.w) && letters(w.w) >= 2));
  add('Konkreta detaljer', 'up', numbers.length + names.length, 3, 9);

  const contrast = sentences.filter((s) => s.words.some((w) => CONTRAST.has(w.lower)));
  add('Vändningar och kontraster', 'up', contrast.length, 3, 6);

  // Utropstecken och emojis: lagom är gott.
  const exclaims = [...text.matchAll(/!+/g)];
  const exclaimSentences = sentences.filter((s) => s.text.endsWith('!')).length;
  const shouting = exclaims.some((m) => m[0].length >= 3)
    || exclaims.length > Math.max(3, sentences.length * 0.6)
    || (exclaims.length >= 2 && exclaimSentences / sentences.length >= 0.5);
  if (shouting) {
    add('Ropar', 'down', 1, 6, 6);
    tip('dose', 'Oj, vad det ropas! Utropstecken i varannan mening tappar verkan. Låt orden göra jobbet – spara ett enda ! till det roligaste.',
      exclaims.map((m) => ({ start: m.index, end: m.index + m[0].length })));
  } else {
    add('Utropstecken', 'up', Math.min(exclaims.length, 2), 2, 4);
  }

  const emojis = [...text.matchAll(EMOJI_RE)];
  if (emojis.length > 4) {
    add('Emojiregn', 'down', 1, 6, 6);
    tip('dose', `${emojis.length} emojis – en eller två gör mer nytta än en hel konfettikanon.`,
      emojis.map((m) => ({ start: m.index, end: m.index + m[0].length })));
  } else {
    add('Emojis', 'up', emojis.length, 3, 6);
  }

  // Bokstavsrim: minst tre innehållsord inom fyra ord som börjar på samma bokstav.
  let alliterations = 0;
  for (const s of sentences) {
    const content = s.words.filter((w) => !STOP.has(w.lower) && letters(w.w) >= 3);
    for (let i = 0; i + 2 < content.length; i++) {
      const win = content.slice(i, i + 4);
      if (win.filter((w) => w.lower[0] === win[0].lower[0]).length >= 3) {
        alliterations++;
        i += 3;
      }
    }
  }
  add('Bokstavsrim', 'up', alliterations, 4, 8);

  const shortSentences = sentences.filter((s) => s.words.length <= SHORT_SENTENCE).length;
  add('Korta, slagkraftiga meningar', 'up', shortSentences, 2, 4);
  if (shortSentences === 0 && sentences.length >= 2) {
    tip('up', 'Lägg in en riktigt kort mening. Som den här. Det ger rytm.');
  }

  if (sentences.length >= 3) {
    const lens = sentences.map((s) => s.words.length);
    const mean = lens.reduce((a, b) => a + b, 0) / lens.length;
    const sd = Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / lens.length);
    if (sd >= 4) add('Varierad meningslängd', 'up', 1, 3, 3);
  }

  // Tre-regeln: hitta uppräkningar och tipsa om att göra sista ledet oväntat.
  const triples = [...text.matchAll(TRIPLE_RE)].filter((m) => !STOP.has(m[1].toLowerCase()));
  if (triples.length) {
    const t0 = triples[0];
    tip('up', `Tre-regeln: ”${t0[0]}” – två saker bygger förväntan, den tredje kan bryta den. Gör sista ledet oväntat.`,
      triples.map((m) => ({ start: m.index, end: m.index + m[0].length })),
      `${t0[1]}, ${t0[2]} ${t0[3]} en lätt förvirrad tomte`);
  }

  // ===== Poäng: mjuk S-kurva runt 50 så att ingen enskild regel ger max =====
  const score = Math.round(100 / (1 + Math.exp(-sum / 25)));
  const level = LEVELS[clamp(Math.floor(score / (100 / LEVELS.length)), 0, LEVELS.length - 1)];

  // Ett allmänt skruvtips, valt utifrån texten så att det byts när texten ändras.
  const general = { kind: 'general', text: SKRUVTIPS[words.length % SKRUVTIPS.length], ranges: [] };
  const praise = tips.dose.length + tips.down.length === 0
    ? [{ kind: 'praise', text: tips.up.length
      ? 'Inga lösa skruvar hittade! Vill du skruva upp ännu mer finns några idéer nedan.'
      : 'Inga lösa skruvar hittade! Texten har glimten i ögat – läs den högt för en kollega och njut av fnisset.', ranges: [] }]
    : [];

  return {
    score,
    level,
    signals,
    tips: [...praise, ...tips.dose, ...tips.down, ...tips.up, general],
    stats,
    raw: sum,
  };
}
