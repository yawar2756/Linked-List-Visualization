# NodeLab testing notes

## Results

The Node suite runs 29 regression checks and 279 additional checks across three structures. A Chrome smoke test at 390px also checked loading a custom list and undoing the change.

## Re-run the tests

Run the repeatable engine tests from the project root with Node.js:

```bash
node --check app.js
node tests/engine.test.js
```

The page also exposes its 29-check regression suite. Open `index.html`, open the browser developer console, and run:

```js
NodeLabTest.runRegressionSuite()
```

The C snippets are illustrative and are not compiled by this suite.
