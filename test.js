const { deepMerge, mergeAll } = require('./index');

let passed = 0;
let failed = 0;

function assert(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${ok ? '✓' : '✗'} ${label}`);
  if (!ok) {
    console.log(`  Expected: ${JSON.stringify(expected)}`);
    console.log(`  Got:      ${JSON.stringify(actual)}`);
    failed++;
  } else {
    passed++;
  }
}

// Basic merge
assert(
  'merges flat objects',
  deepMerge({ a: 1 }, { b: 2 }),
  { a: 1, b: 2 }
);

// Nested merge
assert(
  'merges nested objects',
  deepMerge({ a: { x: 1 } }, { a: { y: 2 } }),
  { a: { x: 1, y: 2 } }
);

// Override
assert(
  'later value wins on conflict',
  deepMerge({ a: 1 }, { a: 99 }),
  { a: 99 }
);

// Arrays are replaced, not merged
assert(
  'arrays are replaced not merged',
  deepMerge({ a: [1, 2] }, { a: [3] }),
  { a: [3] }
);

// mergeAll
assert(
  'mergeAll combines multiple objects',
  mergeAll({ a: 1 }, { b: 2 }, { c: 3 }),
  { a: 1, b: 2, c: 3 }
);

// Null source handled gracefully
assert(
  'handles null source',
  deepMerge({ a: 1 }, null),
  { a: 1 }
);

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
