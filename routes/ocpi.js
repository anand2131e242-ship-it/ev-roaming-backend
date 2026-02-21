// ====================================
// OCPI ROUTES
// ====================================

// Import Express framework for routing
const express = require('express');

// Import controller functions that handle business logic
const {
  getVersions,
  getVersionDetails,
  createCredentials,
  getLocations,
  createSession,
  getTariffs
} = require('../controllers/ocpiController');

// Create an Express router instance
// This router is mounted on the '/ocpi' path in index.js
const router = express.Router();

// ====================================
// VERSIONS ENDPOINT
// ====================================

/**
 * Get Supported OCPI Versions
 * GET /ocpi/versions
 * 
 * Returns: List of supported OCPI protocol versions
 */
router.get('/versions', getVersions);

// ====================================
// OCPI 2.2.1 ENDPOINTS
// ====================================

/**
 * Get OCPI 2.2.1 Details
 * GET /ocpi/2.2.1
 * 
 * Returns: Available modules and their endpoints
 */
router.get('/2.2.1', getVersionDetails);

/**
 * Credentials Module
 * POST /ocpi/2.2.1/credentials
 * 
 * Description: Exchange credentials for access to OCPI endpoints
 * Request Body: Credentials data
 * Response: Accepted credentials with token
 */
router.post('/2.2.1/credentials', createCredentials);

/**
 * Locations Module
 * GET /ocpi/2.2.1/locations
 * 
 * Description: Returns list of available EV charging locations
 * Response: Array of location objects with station details
 */
router.get('/2.2.1/locations', getLocations);

/**
 * Sessions Module
 * POST /ocpi/2.2.1/sessions
 * 
 * Description: Records a new charging session
 * Request Body: {
 *   session_id: string,
 *   location_id: string,
 *   kwh: number,
 *   total_cost: number
 * }
 * Response: Recorded session data
 */
router.post('/2.2.1/sessions', createSession);

/**
 * Tariffs Module
 * GET /ocpi/2.2.1/tariffs
 * 
 * Description: Returns available tariff information with pricing
 * Response: Tariff data with price per kWh
 */
router.get('/2.2.1/tariffs', getTariffs);

// Export the router to be used in index.js
module.exports = router;
