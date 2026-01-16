import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum works', () => {
  assert.strictEqual(sum(6, 12), 18);
});
