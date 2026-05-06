/**
 * merge-guard
 * Lightweight deep merge utility for JavaScript objects.
 */

const BLOCKED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Recursively merges source into target, returning the merged object.
 * @param {object} target - The base object to merge into.
 * @param {object} source - The object whose properties are merged in.
 * @returns {object} The merged object.
 */
function deepMerge(target, source) {
  if (typeof target !== 'object' || target === null) target = {};
  if (typeof source !== 'object' || source === null) return target;

  for (const key of Object.keys(source)) {
    if (BLOCKED_KEYS.has(key)) continue; // CVE fix: block prototype pollution keys

    if (
      source[key] !== null &&
      typeof source[key] === 'object' &&
      !Array.isArray(source[key])
    ) {
      target[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }

  return target;
}

/**
 * Merges any number of objects left to right.
 * @param {...object} objects
 * @returns {object}
 */
function mergeAll(...objects) {
  return objects.reduce((acc, obj) => deepMerge(acc, obj), {});
}

module.exports = { deepMerge, mergeAll };
