const test = require('node:test');
const assert = require('node:assert/strict');
const a = require('../lib/algorithms');
test('tokenization normalizes case and punctuation', () => assert.deepEqual(a.tokenize('Hello, WORLD!'), ['hello','world']));
test('stop words are filtered', () => assert.deepEqual(a.tokenizeFiltered('the quick brown fox'), ['quick','brown','fox']));
test('identical substantial text scores near one', () => {
  const s = 'Reliable software engineering requires reproducible tests and clear documentation';
  assert.ok(a.compositeScore(s,s) > 0.99);
});
test('disjoint text scores zero', () => assert.equal(a.compositeScore('apple banana cherry','ocean mountain river'),0));
test('empty text scores zero', () => assert.equal(a.compositeScore('',''),0));
test('LCS normalization handles unequal lengths', () => assert.equal(a.lcsRatio('alpha beta','alpha beta gamma delta'), 2/3));
test('Jaccard similarity uses unique tokens', () => assert.equal(a.jaccardSimilarity('alpha alpha beta','beta gamma'),1/3));
