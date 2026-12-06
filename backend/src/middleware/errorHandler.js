/**
 * Global Express error handling middleware.
 */
function errorHandler(err, req, res, _next) {
  console.error('Unhandled backend error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error',
  });
}

module.exports = errorHandler;
