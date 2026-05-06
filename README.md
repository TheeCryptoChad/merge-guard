# merge-guard

> Lightweight deep merge utility for JavaScript objects.

[![npm version](https://img.shields.io/npm/v/merge-guard.svg)](https://www.npmjs.com/package/merge-guard)
[![license](https://img.shields.io/npm/l/merge-guard.svg)](LICENSE)

## Install

```bash
npm install merge-guard
```

## Usage

```js
const { deepMerge, mergeAll } = require('merge-guard');

// Deep merge two objects
const result = deepMerge({ a: { x: 1 } }, { a: { y: 2 }, b: 3 });
// => { a: { x: 1, y: 2 }, b: 3 }

// Merge multiple objects left to right
const config = mergeAll(defaults, userConfig, overrides);
```

## API

### `deepMerge(target, source)`

Recursively merges `source` into `target`. Arrays are replaced (not merged). Returns the mutated `target`.

| Param | Type | Description |
|---|---|---|
| `target` | `object` | Base object |
| `source` | `object` | Object to merge in |

### `mergeAll(...objects)`

Merges any number of objects from left to right using `deepMerge`.

## License

MIT © [Cutter Bruce](https://bitforge.studio)
