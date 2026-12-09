
<!--#echo json="package.json" key="name" underline="=" -->
require-mjs-autoprefer-default-export-pmb
=========================================
<!--/#echo -->

<!--#echo json="package.json" key="description" -->
Automatically prefer the `default` export of a `require()`d .mjs file
<!--/#echo -->



API
---

This module exports one function:

### autoPreferDefaultExport(imported)

If `imported` is an object with only one property, named `default`,
and it is not `undefined`, returns `imported.default`.
Else returns `imported`.

* v0.1.4+: Property `imported['module.exports']` is ignored if it is
  strictly equal to `imported.default`.




Usage
-----

```javascript
const autoDefault = require('require-mjs-autoprefer-default-export-pmb');
const libCool = autoDefault(require('./lib/cool'));
```


<!--#toc stop="scan" -->



Known issues
------------

* Needs more/better tests and docs.




&nbsp;


License
-------
<!--#echo json="package.json" key=".license" -->
ISC
<!--/#echo -->
