import mongoose from 'mongoose';

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function stripUnsafeKeys(value) {
  if (Array.isArray(value)) {
    return value.map(stripUnsafeKeys);
  }
  if (value && typeof value === 'object' && value.constructor === Object) {
    const clean = {};
    for (const [k, v] of Object.entries(value)) {
      if (FORBIDDEN_KEYS.has(k) || k.startsWith('$') || k.includes('.')) {
        continue;
      }
      clean[k] = stripUnsafeKeys(v);
    }
    return clean;
  }
  return value;
}

/**
 * Prevents NoSQL operator injection ($gt, $ne, $where) and prototype pollution
 * across request body, query, and params.
 */
export function sanitizeInput(req, _res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = stripUnsafeKeys(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    const cleaned = stripUnsafeKeys(req.query);
    for (const key of Object.keys(req.query)) {
      if (!(key in cleaned)) delete req.query[key];
    }
  }
  if (req.params && typeof req.params === 'object') {
    req.params = stripUnsafeKeys(req.params);
  }
  next();
}

/**
 * Validates that :id route parameter is a valid MongoDB ObjectId.
 */
export function validateObjectId(req, res, next) {
  if (req.params?.id && !mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid resource ID format' });
  }
  next();
}

/**
 * Prevents caching of sensitive auth/admin API responses.
 */
export function noStore(_req, res, next) {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  next();
}
