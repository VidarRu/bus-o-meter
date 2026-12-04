# Bus-o-metern v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Catch boring text (clichés, hype, flat openings), add a pull-and-hold lever as the only trigger, and highlight the text a tip refers to.

**Architecture:** Same files as v1. `analyze()` gains character ranges per tip and new rule categories from `lexicon.js`. `app.js` gets a lever controller (pointer + keyboard), a stale state and a mirror layer behind the textarea for highlights.

**Tech Stack:** HTML, CSS, vanilla JS modules, Node 22 `node --test`, Playwright for UI checks.

**Spec:** `docs/superpowers/specs/2026-12-04-bus-o-meter-v2-design.md`

## Global Constraints
- Ranges are offsets into the exact string passed to `analyze()` (not trimmed).
- Lever: must be pulled to the bottom and held 1000 ms. Shortcut Ctrl/Cmd+Enter. Nothing measured before first pull.
- All UI copy in Swedish.

## Review Focus
- Leading whitespace/newlines in the pasted text → highlights still land on the right characters.
- Textarea with its own scrollbar → mirror layer wraps identically (scrollbar-gutter on both).
- Releasing the lever early or dragging back up → no measurement, lever springs back.
- Editing text after a measurement → tips greyed, highlights off; reverting the edit → fresh again.
- Keyboard-only user → can measure via Ctrl/Cmd+Enter and Space/Enter on the lever.

---

### Task 1: Analyzer v2 (rules + ranges)
**Files:** `js/lexicon.js`, `js/analyzer.js`, `tests/analyzer.test.mjs`
**Produces:** each tip `{kind, text, example?, ranges: {start:number,end:number}[]}`; `splitSentences(text) => {text,start,end}[]`.
- [ ] Failing tests: advent text (spec) scores ≤ 50 and has tips mentioning "låt fantasin flöda" and "magi"; "Fri entré" tip; opener question gives signal "Fråga i inledningen"; `ranges` slice back to the matched word, also with leading whitespace; long-sentence tip range spans the sentence; v1 tests still pass.
- [ ] Implement new categories (klyschor, tomma superlativ, fyllnadsord, det finns-meningar, svaga verb, platt inledning, ropande, konkreta detaljer, levande verb, sinnesord, kontrast, avslutande uppmaning, tre-regeln, du före vi) and lower caps on surface signals.
- [ ] `npm test` passes; commit.

### Task 2: Lever, stale state, highlighting
**Files:** `index.html`, `css/style.css`, `js/app.js`
- [ ] Lever right of gauge (below on narrow screens); pointer drag to bottom + 1000 ms hold with pressure indicator; spring back on early release; click-only gives a hint.
- [ ] Ctrl/Cmd+Enter and Space/Enter on lever run an automatic pull.
- [ ] No live analysis; stale mode after edits.
- [ ] Mirror layer with `<mark>`; hover/focus/tap on tip highlights and scrolls.
- [ ] Playwright: long drag measures, short drag does not, shortcut measures, edit → stale, hover → mark visible; desktop + mobile screenshots without console errors. Commit.

### Task 3: Ship
- [ ] README update, merge branch into `main`, push `main` (user approved), verify Pages deploy.
