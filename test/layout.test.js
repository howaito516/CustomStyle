import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

test('timeline height defaults and relative weights', async () => {
  const source = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
  const functions = source.slice(source.indexOf('function defaultHeights('),source.indexOf('if (prefs.heights.length'));
  const context = {};
  vm.runInNewContext(functions+'\nthis.defaults = defaultHeights; this.percent = heightPercentages;',context);
  assert.equal([...context.defaults(2)].join(','),'50,50');
  assert.equal([...context.defaults(3)].join(','),'40,30,30');
  assert.equal([...context.percent([100,100,100])].join(','),'33,33,33');
  assert.equal([...context.percent([100,50])].join(','),'67,33');
});
