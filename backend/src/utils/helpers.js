const { getDbStatus } = require('../config/db');

/**
 * Guard handler to ensure MongoDB is connected before database operations.
 * @param {import('express').Response} res
 * @returns {boolean}
 */
function requireMongo(res) {
  if (!getDbStatus()) {
    res.status(503).json({
      success: false,
      error: 'MongoDB is not connected. Start MongoDB to manage portfolio data.',
    });
    return false;
  }
  return true;
}

/**
 * Convert a string into a URL-safe lowercase slug.
 * @param {string} value
 * @returns {string}
 */
function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

module.exports = {
  requireMongo,
  slugify,
};
