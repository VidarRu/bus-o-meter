import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyze, LEVELS } from '../js/analyzer.js';

const TORR = `Biblioteket arrangerar en föreläsning avseende lokalhistoria. Arrangemanget äger rum i hörsalen och är kostnadsfritt. Deltagare erhåller information om verksamheten i samband med föreläsningen. Ingen föranmälan krävs. Målgruppen för aktiviteten är vuxna som är i behov av fördjupade kunskaper inom området.`;

const BUSIG = `Psst! Gillar du drakar? 🐉
Kom och häng med oss på sagostund i fredag. Vi läser, vi fnissar och vi bygger en jättedrake av kartong.
Ta med mormor, kompisen eller nallen. Fika finns. Mums!`;

test('tom text ger inget betyg och inga tips', () => {
  for (const t of ['', '   ', '\n\n']) {
    const r = analyze(t);
    assert.equal(r.score, null);
    assert.equal(r.level, null);
    assert.equal(r.tips.length, 0);
  }
});

test('sex nivåer med rätt namn', () => {
  assert.deepEqual(LEVELS.map((l) => l.name), [
    'Paragrafdamm', 'Protokollet', 'Fikarumsprat', 'Glimten i ögat', 'Busfröet', 'Full rulle i barnavdelningen',
  ]);
});

test('byråkratisk text hamnar lågt', () => {
  const r = analyze(TORR);
  assert.ok(r.score < 34, `fick ${r.score}`);
  assert.ok(r.level.index <= 1);
});

test('busig text hamnar högt', () => {
  const r = analyze(BUSIG);
  assert.ok(r.score >= 68, `fick ${r.score}`);
  assert.ok(r.level.index >= 4);
});

test('stelt ord ger tips med ersättare, även med stor bokstav', () => {
  const r = analyze('Erhålla en bok är trevligt.');
  const tip = r.tips.find((t) => /erhålla/i.test(t.text));
  assert.ok(tip, 'saknar tips om erhålla');
  assert.match(tip.text, /få/);
});

test('utropstecken-spam ger dosera-tips och ingen maxpoäng', () => {
  const r = analyze('Kom hit!!!!!!! 🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉');
  assert.ok(r.tips.some((t) => t.kind === 'dose'));
  assert.ok(r.score < 85, `fick ${r.score}`);
});

test('radbrytningar räknas som meningsgränser', () => {
  const r = analyze('Sagostund för små\nVälkommen alla barn\nVi ses i bokhyllan');
  assert.ok(r.stats.sentences >= 3, `fick ${r.stats.sentences}`);
});

test('lång mening flaggas', () => {
  const lång = Array.from({ length: 32 }, (_, i) => `ord${i}`).join(' ') + '.';
  const r = analyze(lång);
  assert.ok(r.tips.some((t) => /mening/i.test(t.text) && t.kind === 'down'));
});

test('passiv form flaggas', () => {
  const r = analyze('Föreläsningen anordnas av biblioteket. Kaffe erbjuds.');
  assert.ok(r.signals.some((s) => /passiv/i.test(s.label)));
});

test('organisationen först i inledningen flaggas', () => {
  const r = analyze('Biblioteket anordnar bokcirkel på tisdag.');
  assert.ok(r.tips.some((t) => /inled|börja/i.test(t.text)));
});

test('stor text analyseras snabbt', () => {
  const big = (TORR + ' ' + BUSIG + ' ').repeat(80);
  const t0 = performance.now();
  analyze(big);
  const ms = performance.now() - t0;
  assert.ok(ms < 100, `tog ${ms} ms`);
});

test('statistik och LIX', () => {
  const r = analyze('Jag läser. Du skriver.');
  assert.equal(r.stats.words, 4);
  assert.equal(r.stats.sentences, 2);
  assert.equal(typeof r.stats.lix, 'number');
});

test('busig text utan anmärkningar får beröm', () => {
  const r = analyze(`Psst! Gillar du drakar? 🐉
Kom och häng med oss på sagostund i fredag. Vi läser, vi fnissar och vi bygger en jättedrake av kartong.
Ta med mormor, kompisen eller nallen. Fika finns. Mums!`);
  assert.equal(r.tips[0].kind, 'praise');
});
