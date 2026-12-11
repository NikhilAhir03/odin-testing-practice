# Testing Practice

Practicing test driven development (TDD) with [Jest](https://jestjs.io/), from [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-testing-practice) JavaScript course.

For each function I wrote the tests first, watched them fail, and then wrote the code to make them pass.

## Functions

| Function | What it does |
| --- | --- |
| `capitalize(string)` | Returns the string with the first character capitalized |
| `reverseString(string)` | Returns the string reversed |
| `calculator` | An object with `add`, `subtract`, `multiply` and `divide` methods (dividing by 0 throws an error) |
| `caesarCipher(string, shift)` | Shifts every letter by `shift` places, wrapping from z to a, keeping the case and leaving punctuation alone |
| `analyzeArray(numbers)` | Returns an object with the `average`, `min`, `max` and `length` of an array of numbers |

Each function lives in `src/` with its test file next to it (for example `src/capitalize.js` and `src/capitalize.test.js`).

## Running the tests

```bash
npm install
npm test
```

Babel is set up in `babel.config.js` so that Jest can run code that uses `import` and `export`.

The tests also run automatically on GitHub Actions after every push.
