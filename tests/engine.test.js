'use strict';
const assert = require('node:assert/strict');
require('../app.js');
const engine = globalThis.NodeLabTest;
const suite = engine.runRegressionSuite();
assert.deepEqual(suite.failed, []);
console.log(suite.passed, 'regression checks passed');
for (const type of ['singly', 'doubly', 'circular']) {
  for (let n = 0; n <= 30; n++) {
    const values = Array.from({length: n}, (_, i) => (i * 7 % 11) - 5);
    const run = op => engine.executeForTest(op, {}, {type, values}).result;
    assert.deepEqual(run('reverse'), [...values].reverse());
    assert.deepEqual(run('sort'), [...values].sort((a,b) => a-b));
    assert.deepEqual(run('removeDuplicates'), [...new Set(values)]);
  }
}
console.log('279 list checks passed');
