# Bus-o-metern Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A static Swedish web page that scores how playful ("busig") a pasted text is on a steampunk gauge and lists rule-based tips.

**Architecture:** Pure analysis module (`js/analyzer.js`) driven by editable word lists (`js/lexicon.js`), wired to a steampunk UI (`index.html`, `css/style.css`, `js/app.js`). ES modules, no build step, published with GitHub Pages via Actions.

**Tech Stack:** HTML, CSS, vanilla JS (ES modules), inline SVG, Node 22 `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-04-bus-o-meter-design.md`

## Global Constraints
- No LLM, no server, no external network calls at runtime (no CDN fonts).
- All UI copy in Swedish.
- Levels exactly: Paragrafdamm, Protokollet, Fikarumsprat, Glimten i ögat, Busfröet, Full rulle i barnavdelningen (six equal bands over 0–100).
- Long sentence threshold: > 25 words. Long word: ≥ 16 letters.

## Review Focus
- Empty or whitespace-only text → score null / neutral gauge, no tips, no crash.
- Exclamation/emoji spam ("!!!!!!", 10 emojis) → "dosera" tip and no extra score beyond cap.
- Swedish casing and å/ä/ö, words at sentence start ("Erhålla") → lexicon still matches.
- Text without terminal punctuation (social post, line breaks) → still split into sentences by newline.
- Very long paste (5 000 words) → analysis stays responsive (< 100 ms).

---

### Task 1: Lexicon + analyzer with tests

**Files:**
- Create: `js/lexicon.js`, `js/analyzer.js`, `tests/analyzer.test.mjs`, `package.json` (`"type":"module"`, script `test: node --test tests/`)

**Interfaces:**
- Produces: `analyze(text: string) => { score: number|null, level: {index:number,name:string,blurb:string}|null, signals: {label:string, delta:number, kind:'up'|'down'}[], tips: {kind:'up'|'down'|'dose'|'general', text:string, example?:string}[], stats: {words:number, sentences:number, lix:number, avgSentence:number} }`
- Produces: `LEVELS` array exported from `analyzer.js`.

- [ ] Write failing tests: empty → `score === null`; bureaucratic sample ("Biblioteket arrangerar ... erhålla ... Ingen föranmälan krävs.") → score < 34; playful sample ("Psst! Gillar du drakar? Kom och häng med oss ... 🐉") → score ≥ 68; stiff word "Erhålla" yields tip containing "få"; "!!!!!!!" yields a `dose` tip; newline-only separated text counts ≥ 2 sentences; 5 000-word paste < 100 ms.
- [ ] Run `npm test` → FAIL.
- [ ] Implement: score = clamp(50 + Σ capped per-category deltas, 0, 100); each category capped so no single signal dominates.
- [ ] Run `npm test` → PASS.
- [ ] Commit.

### Task 2: Steampunk UI

**Files:** Create `index.html`, `css/style.css`, `js/app.js`

**Interfaces:** Consumes `analyze`, `LEVELS`.

- [ ] Wood-panel console with copper pipes, rivets, arched brass frame; large SVG gauge (180° arc, six colored level bands, animated needle, level plaque); textarea "inmatningslucka"; lever button "Dra i spaken!" that runs analysis (also live, debounced 300 ms); tip list styled as brass tags; sample-text buttons (torr / busig).
- [ ] Verify in Playwright: screenshot desktop + mobile, no console errors, needle angle changes between samples.
- [ ] Commit.

### Task 3: Publish + README
- [ ] `.github/workflows/pages.yml` (actions/upload-pages-artifact + deploy-pages), README in Swedish: what it is, how to edit `js/lexicon.js`, how to enable Pages, sources.
- [ ] Commit and push.
