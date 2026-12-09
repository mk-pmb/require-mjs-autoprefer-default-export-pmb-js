// eslint-disable-next-line spaced-comment
/* -*- tab-width: 2 -*- */
'use strict';

const EX = function autoPreferDefaultExport(im, altn) {
  if ((im && typeof im) !== 'object') { return im; }
  const df = im.default;
  if (df === undefined) { return im; }
  if ((altn && im[altn] && typeof altn) === 'string') { return im[altn]; }
  const other = new Set(Object.keys(im));
  other.delete('default');
  EX.maybeRedundantWithDefault.forEach(function check(k) {
    if (im[k] === df) { other.delete(k); }
  });
  if (!other.size) { return df; }
  return im;
};


EX.maybeRedundantWithDefault = [
  'module.exports',
];


module.exports = EX;
