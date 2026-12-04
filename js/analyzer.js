// Bus-o-meterns analysmotor. Ren funktion utan DOM – går att köra i både
// webbläsaren och Node (för tester). Alla ordlistor finns i lexicon.js.

import {
  STELA_ORD, SUBSTANTIVSJUKA, PASSIVA_VERB, OPERSONLIGA_ORD, ORGANISATIONSORD,
  STELA_INLEDNINGAR, TILLTAL_DU, TILLTAL_VI, UPPMANINGAR, VARDAGSORD, LJUDORD,
  SMAORD, SKRUVTIPS,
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
const BASELINE = -12;

// ---------- hjälpare för ordlistor ----------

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
const NOUNY = compileList(SUBSTANTIVSJUKA);
const PASSIVE = compileList([...PASSIVA_VERB, '*erades']).concat(
  // -eras (arrangeras, serveras), men inte ord som "Lucas" – kräver minst 6 bokstäver.
  [{ re: /(?<![\p{L}\p{N}])\p{L}{2,}eras(?![\p{L}\p{N}])/giu, item: '*eras' }]);
const IMPERSONAL = compileList(OPERSONLIGA_ORD);
const CASUAL = compileList(VARDAGSORD);
const SOUNDS = compileList(LJUDORD);
const STIFF_OPENERS = compileList(STELA_INLEDNINGAR);

const wordSet = (list) => new Set(list.map((w) => w.toLowerCase()));
const DU = wordSet(TILLTAL_DU);
const VI = wordSet(TILLTAL_VI);
const IMPERATIVES = wordSet(UPPMANINGAR);
const STOP = wordSet(SMAORD);
const ORG_RE = ORGANISATIONSORD.map((w) => new RegExp(`^${patternSource(w)}$`, 'iu'));

const WORD_RE = /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;
const EMOJI_RE = /\p{Extended_Pictographic}/gu;

/** Hitta alla träffar. Överlappande träffar räknas en gång (längsta vinner). */
function findAll(compiled, text) {
  const hits = [];
  for (const { re, item } of compiled) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      hits.push({ item, match: m[0], index: m.index, end: m.index + m[0].length });
    }
  }
  hits.sort((a, b) => a.index - b.index || b.end - a.end);
  const kept = [];
  for (const h of hits) {
    const last = kept[kept.length - 1];
    if (last && h.index < last.end) continue;
    kept.push(h);
  }
  return kept;
}

const period = (t) => (/[.!?…]$/u.test(t) ? t : `${t}.`);
const stiffTip = (h) => (h.item.råd
  ? `”${h.match}” – ${period(h.item.råd)}`
  : `Byt ”${h.match}” mot ”${h.item.byt}”.`);

/** Dela upp text i meningar: punkt/utrop/fråga eller radbrytning. */
export function splitSentences(text) {
  return text
    .split(/(?<=[.!?…])\s+|\n+/u)
    .map((s) => s.trim())
    .filter((s) => (s.match(WORD_RE) || []).length > 0);
}

const words = (s) => s.match(WORD_RE) || [];
const letters = (w) => (w.match(/\p{L}/gu) || []).length;
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const quote = (s, max = 60) => (s.length > max ? `${s.slice(0, max).trimEnd()} …` : s);

// ---------- huvudfunktion ----------

/**
 * Analysera en text.
 * @param {string} text
 * @returns {{score:number|null, level:object|null, signals:object[], tips:object[], stats:object, raw:number}}
 */
export function analyze(text) {
  const clean = (text || '').trim();
  const allWords = words(clean);
  if (allWords.length === 0) {
    return { score: null, level: null, signals: [], tips: [], stats: { words: 0, sentences: 0, lix: 0, avgSentence: 0 }, raw: 0 };
  }

  const sentences = splitSentences(clean);
  const sentenceWords = sentences.map(words);
  const lower = allWords.map((w) => w.toLowerCase());
  const longWordsLix = allWords.filter((w) => letters(w) > 6).length;
  const lix = Math.round(allWords.length / sentences.length + (longWordsLix * 100) / allWords.length);
  const stats = {
    words: allWords.length,
    sentences: sentences.length,
    lix,
    avgSentence: Math.round((allWords.length / sentences.length) * 10) / 10,
  };

  const signals = [];
  const down = [];
  const up = [];
  const dose = [];

  /** Lägg till en signal: antal träffar × vikt, med tak. */
  const add = (label, kind, count, each, cap) => {
    if (count <= 0) return 0;
    const delta = kind === 'up' ? Math.min(count * each, cap) : -Math.min(count * each, cap);
    signals.push({ label, kind, count, delta });
    return delta;
  };

  // Startvärde: en helt neutral text hamnar i Fikarumsprat, inte i Glimten i ögat.
  let sum = BASELINE;

  // --- Det som drar ner ---

  const stiff = findAll(STIFF, clean);
  sum += add('Stela ord', 'down', stiff.length, 6, 30);
  const seenStiff = new Set();
  for (const h of stiff) {
    if (seenStiff.has(h.item)) continue;
    seenStiff.add(h.item);
    down.push({ kind: 'down', text: stiffTip(h) });
  }

  const nouny = findAll(NOUNY, clean);
  sum += add('Substantivsjuka', 'down', nouny.length, 5, 15);
  const seenNouny = new Set();
  for (const h of nouny) {
    if (seenNouny.has(h.item)) continue;
    seenNouny.add(h.item);
    down.push({
      kind: 'down',
      text: h.item.råd ? `Substantivsjuka: ”${h.match}” – ${period(h.item.råd)}` : `Substantivsjuka: ”${h.match}” – skriv hellre ”${h.item.byt}”.`,
    });
  }

  const passive = findAll(PASSIVE, clean);
  // Samma ord kan träffas av både listan och -eras-regeln: räkna unika positioner.
  const passivePos = new Map(passive.map((h) => [h.index, h.match]));
  sum += add('Passiv form', 'down', passivePos.size, 4, 16);
  if (passivePos.size > 0) {
    const ex = [...new Set([...passivePos.values()].map((w) => w.toLowerCase()))].slice(0, 3);
    down.push({
      kind: 'down',
      text: `Passiv form (${ex.map((w) => `”${w}”`).join(', ')}) gömmer vem som gör något. Befolka texten: ”Vi bjuder på fika” i stället för ”Fika serveras”.`,
    });
  }

  const impersonal = findAll(IMPERSONAL, clean);
  sum += add('Opersonliga ord', 'down', impersonal.length, 3, 12);
  if (impersonal.length > 0) {
    const ex = [...new Set(impersonal.map((h) => h.match.toLowerCase()))].slice(0, 3);
    down.push({
      kind: 'down',
      text: `${ex.map((w) => `”${w}”`).join(', ')} håller läsaren på armlängds avstånd. Prata direkt till personen: ”du”, ”ni” eller ”du som gillar …”.`,
    });
  }

  const longSentences = sentenceWords
    .map((ws, i) => ({ i, n: ws.length }))
    .filter((s) => s.n > LONG_SENTENCE);
  sum += add('Långa meningar', 'down', longSentences.length, 5, 15);
  for (const s of longSentences.slice(0, 3)) {
    down.push({
      kind: 'down',
      text: `Mening ${s.i + 1} är ${s.n} ord lång: ”${quote(sentences[s.i], 50)}”. Dela den – en mening, en tanke.`,
    });
  }

  const longWords = [...new Set(allWords.filter((w) => letters(w) >= LONG_WORD).map((w) => w.toLowerCase()))];
  sum += add('Långa ord', 'down', longWords.length, 2, 10);
  if (longWords.length > 0) {
    down.push({
      kind: 'down',
      text: `Långa ord tynger: ${longWords.slice(0, 3).map((w) => `”${w}”`).join(', ')}. Kan du dela upp eller byta ut dem?`,
    });
  }

  if (lix > 50) {
    sum += add('Svårläst (högt LIX)', 'down', 1, Math.round(Math.min(10, (lix - 50) / 2)) || 1, 10);
  }

  const firstWords = sentenceWords[0].map((w) => w.toLowerCase());
  const opener = sentences[0];
  const orgFirst = firstWords.length > 0 && ORG_RE.some((re) => re.test(firstWords[0]));
  const stiffOpener = findAll(STIFF_OPENERS, opener).some((h) => h.index === 0);
  if (orgFirst || stiffOpener) {
    sum += add('Organisationen först', 'down', 1, 6, 6);
    down.push({
      kind: 'down',
      text: `Inledningen börjar med ${orgFirst ? `”${sentenceWords[0][0]}”` : 'en stel fras'}. Börja i stället med vad läsaren får uppleva – eller med en fråga.`,
    });
  }

  // --- Det som drar upp ---

  const duCount = lower.filter((w) => DU.has(w)).length;
  const viCount = lower.filter((w) => VI.has(w)).length;
  if (duCount + viCount === 0) {
    sum += add('Inget personligt tilltal', 'down', 1, 8, 8);
    up.push({ kind: 'up', text: 'Tilltala läsaren! ”Du”, ”ni” och ”vi” är det snabbaste sättet att få glimt i texten.', example: 'Gillar du deckare? Då har vi en kväll för dig.' });
  } else {
    sum += add('Personligt tilltal', 'up', 1, Math.min(24, duCount * 5 + viCount * 4), 24);
    if (duCount === 0) {
      up.push({ kind: 'up', text: 'Du skriver ”vi” – bra! Lägg till ett ”du” också, så pratar ni med varandra.' });
    }
  }

  const imperatives = sentenceWords.filter((ws) => ws.length > 0 && IMPERATIVES.has(ws[0].toLowerCase())).length;
  sum += add('Uppmaningar', 'up', imperatives, 4, 12);
  if (imperatives === 0) {
    up.push({ kind: 'up', text: 'Lägg in en uppmaning – ett verb först i meningen.', example: 'Kom! Ta med en kompis. Missa inte!' });
  }

  const questions = sentences.filter((s) => s.includes('?')).length;
  sum += add('Frågor till läsaren', 'up', questions, 5, 10);
  if (questions === 0) {
    up.push({ kind: 'up', text: 'Ställ en fråga direkt till läsaren.', example: 'Vet du vad en bokdrake äter till frukost?' });
  }

  const casual = findAll(CASUAL, clean);
  sum += add('Vardagsord', 'up', casual.length, 3, 15);
  const sounds = findAll(SOUNDS, clean);
  sum += add('Ljudord', 'up', sounds.length, 5, 12);
  if (casual.length === 0 && sounds.length === 0) {
    up.push({ kind: 'up', text: 'Strö ut ett vardagsord eller ljudord.', example: 'Psst! Mums! Hoppsan! Supermysigt!' });
  } else if (sounds.length === 0) {
    up.push({ kind: 'up', text: 'Testa ett ljudord – de ger texten röst.', example: 'Psst … Mums! Hoppsan!' });
  }

  // Utropstecken: belöna lagom, varna för spam.
  const exclaimRuns = clean.match(/!+/g) || [];
  const exclaimSpam = exclaimRuns.some((r) => r.length >= 3) || exclaimRuns.length > Math.max(3, sentences.length * 0.6);
  sum += add('Utropstecken', 'up', Math.min(exclaimRuns.length, 3), 3, 9);
  if (exclaimSpam) {
    sum += add('För många utropstecken', 'down', 1, 6, 6);
    dose.push({ kind: 'dose', text: 'Oj, vad det ropas! Ett eller två utropstecken räcker långt – annars tappar de verkan.' });
  }

  const emojis = clean.match(EMOJI_RE) || [];
  sum += add('Emojis', 'up', Math.min(emojis.length, 2), 4, 8);
  if (emojis.length > 4) {
    sum += add('Emojiregn', 'down', 1, 6, 6);
    dose.push({ kind: 'dose', text: `${emojis.length} emojis – en eller två gör mer nytta än en hel konfettikanon.` });
  }

  // Bokstavsrim: minst tre innehållsord inom fyra ord som börjar på samma bokstav.
  let alliterations = 0;
  for (const ws of sentenceWords) {
    const content = ws.map((w) => w.toLowerCase()).filter((w) => !STOP.has(w) && letters(w) >= 3);
    for (let i = 0; i + 2 < content.length; i++) {
      const window = content.slice(i, i + 4);
      const c = window[0][0];
      if (window.filter((w) => w[0] === c).length >= 3) {
        alliterations++;
        i += 3;
      }
    }
  }
  sum += add('Bokstavsrim', 'up', alliterations, 4, 8);

  const shortSentences = sentenceWords.filter((ws) => ws.length > 0 && ws.length <= SHORT_SENTENCE).length;
  sum += add('Korta, slagkraftiga meningar', 'up', shortSentences, 3, 6);
  if (shortSentences === 0 && sentences.length >= 2) {
    up.push({ kind: 'up', text: 'Lägg in en riktigt kort mening. Som den här. Det ger rytm.' });
  }

  if (sentences.length >= 3) {
    const lens = sentenceWords.map((ws) => ws.length);
    const mean = lens.reduce((a, b) => a + b, 0) / lens.length;
    const sd = Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / lens.length);
    if (sd >= 4) sum += add('Varierad meningslängd', 'up', 1, 4, 4);
  }

  // --- Poäng: mjuk S-kurva runt 50 så att ingen enskild regel ger max ---
  const score = Math.round(100 / (1 + Math.exp(-sum / 25)));
  const level = LEVELS[clamp(Math.floor(score / (100 / LEVELS.length)), 0, LEVELS.length - 1)];

  // Ett allmänt skruvtips, valt utifrån texten så att det byts när texten ändras.
  const general = { kind: 'general', text: SKRUVTIPS[allWords.length % SKRUVTIPS.length] };

  const praise = dose.length + down.length + up.length === 0
    ? [{ kind: 'praise', text: 'Inga lösa skruvar hittade! Texten har glimten i ögat – läs den högt för en kollega och njut av fnisset.' }]
    : [];
  const tips = [...praise, ...dose, ...down, ...up, general];
  return { score, level, signals, tips, stats, raw: sum };
}
