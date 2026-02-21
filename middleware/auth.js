// ====================================
// OCPI TOKEN AUTHENTICATION MIDDLEWARE
// ====================================

// This middleware validates OCPI-style Bearer tokens from Authorization header
// OCPI spec uses: Authorization: Token <token_value>
// If valid, request proceeds; if invalid, returns 401 Unauthorized

// Hardcoded valid token for OCPI authentication
// In production, this should be stored in a database or secure config
const VALID_TOKEN = 'test-token-123';

/**
 * Middleware function to validate OCPI-style authorization token
 * Expected header: Authorization: Token test-token-123
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const authMiddleware = (req, res, next) => {
  // Get Authorization header from request
  const authHeader = req.headers['authorization'];

  // Debug logging for troubleshooting
  console.log('Auth header:', authHeader);

  // Check if Authorization header exists and starts with "Token "
  if (!authHeader || !authHeader.startsWith('Token ')) {
    return res.status(401).json({
      status_code: 2001,
      status_message: 'Missing or invalid API token',
      data: null
    });
  }

  // Extract the token from the header
  // Expected format: "Token <token_value>"
  const token = authHeader && authHeader.split(' ')[1];

  // Check if token was successfully extracted
  if (!token) {
    return res.status(401).json({
      status_code: 2001,
      status_message: 'Missing or invalid API token',
      data: null
    });
  }

  // Check if provided token matches the valid token
  if (token !== VALID_TOKEN) {
    return res.status(401).json({
      status_code: 2001,
      status_message: 'Missing or invalid API token',
      data: null
    });
  }

  // Token is valid, proceed to next middleware/route handler
  next();
};

module.exports = authMiddleware;
