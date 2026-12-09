// -*- coding: utf-8, tab-width: 2 -*-

import test from 'p-tape';

import apd from '../apd.js';

test('basics', async (t) => {
  t.plan(2);
  t.same(typeof apd, 'function');
  t.same(Object.keys(apd).sort(), [
    'maybeRedundantWithDefault',
  ]);
});
