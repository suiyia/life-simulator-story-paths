const test = require('node:test');
const assert = require('node:assert/strict');
const run = require('./calculator.js');
test('all included examples return a complete table', () => {
  for (const sample of ['2, 3, 2', '3, 3, 3, 3', '2, 1, 4, 2, 3']) {
    const result = run(sample);
    assert.ok(result.value && result.caption && result.rows.length);
    assert.ok(result.rows.every((row) => row.length === result.columns.length));
    assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
  }
});
test('invalid input cannot reuse a previous result', () => {
  for (const sample of ['', null, '   ', '1'.repeat(501), '2, 1.5'])
    assert.throws(() => run(sample));
});
test('Story path counter boundaries', () => {
  assert.equal(run('1000000,1000000,1000000').value, '1000000000000000000');
  assert.equal(run('2,1,3').value, '6');
});
