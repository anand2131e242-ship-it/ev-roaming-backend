// ====================================
// API KEY AUTHENTICATION MIDDLEWARE
// ====================================

// This middleware validates API key from request headers
// If valid, request proceeds; if invalid, returns 401 Unauthorized

// Sample API keys for authentication (in production, store in database/config)
const VALID_API_KEYS = [
  'test-api-key-123',
  'demo-key-456',
  'sample-key-789'
];
/**
 * Middleware function to validate API key
 * Expected header: X-API-Key: <api_key>
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const authMiddleware = (req, res, next) => {
  // Get API key from request headers
  const apiKey = req.headers['x-api-key'];

  // Check if API key exists in request headers
  if (!apiKey) {
    return res.status(401).json({
      status_code: 3001,
      status_message: 'Missing API key. Please provide X-API-Key header',
      data: null
    });
  }

  // Check if provided API key is valid
  if (!VALID_API_KEYS.includes(apiKey)) {
    return res.status(401).json({
      status_code: 3002,
      status_message: 'Invalid API key',
      data: null
    });
  }

  // API key is valid, proceed to next middleware/route handler
  next();
};

module.exports = authMiddleware;
