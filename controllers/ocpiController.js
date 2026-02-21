// ====================================
// OCPI 2.2.1 CONTROLLER
// ====================================

// This file contains all controller functions that handle business logic for OCPI endpoints
// OCPI (Open Charge Point Interface) is the standard protocol for EV charging networks
// Controllers are called by route handlers and return responses

// ====================================
// IN-MEMORY MOCK DATA
// ====================================

// Mock charging locations database
const mockLocations = [
  {
    id: 'DELHI-001',
    name: 'Delhi SuperCharge Hub',
    city: 'Delhi',
    country: 'IND',
    coordinates: {
      latitude: '28.6139',
      longitude: '77.2090'
    },
    evse_count: 4,
    power_type: 'DC_FAST'
  },
  {
    id: 'BANGALORE-001',
    name: 'Bangalore EV Station',
    city: 'Bangalore',
    country: 'IND',
    coordinates: {
      latitude: '12.9716',
      longitude: '77.5946'
    },
    evse_count: 6,
    power_type: 'AC'
  },
  {
    id: 'MUMBAI-001',
    name: 'Mumbai Rapid Charge',
    city: 'Mumbai',
    country: 'IND',
    coordinates: {
      latitude: '19.0760',
      longitude: '72.8777'
    },
    evse_count: 5,
    power_type: 'DC_FAST'
  }
];

// Mock sessions database
const mockSessions = [];

// ====================================
// VERSIONS ENDPOINT
// ====================================

/**
 * Get list of supported OCPI versions
 * 
 * Returns only OCPI 2.2.1 as the supported version
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getVersions = (req, res) => {
  const versionsData = {
    status_code: 1000,
    status_message: 'Success',
    data: [
      {
        version: '2.2.1',
        url: 'http://localhost:3000/ocpi/2.2.1'
      }
    ]
  };

  res.status(200).json(versionsData);
};

// ====================================
// VERSION DETAILS ENDPOINT
// ====================================

/**
 * Get OCPI 2.2.1 version details and available modules
 * 
 * Returns: Information about available OCPI modules and their endpoints
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getVersionDetails = (req, res) => {
  const versionDetails = {
    status_code: 1000,
    status_message: 'Success',
    data: {
      version: '2.2.1',
      endpoints: [
        {
          identifier: 'credentials',
          url: 'http://localhost:3000/ocpi/2.2.1/credentials'
        },
        {
          identifier: 'locations',
          url: 'http://localhost:3000/ocpi/2.2.1/locations'
        },
        {
          identifier: 'sessions',
          url: 'http://localhost:3000/ocpi/2.2.1/sessions'
        },
        {
          identifier: 'tariffs',
          url: 'http://localhost:3000/ocpi/2.2.1/tariffs'
        }
      ]
    }
  };

  res.status(200).json(versionDetails);
};

// ====================================
// CREDENTIALS MODULE
// ====================================

/**
 * Exchange credentials for OCPI access
 * 
 * This endpoint allows CPOs and EMSPs to exchange credentials
 * and receive a valid token for subsequent API calls
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const createCredentials = (req, res) => {
  // In production, validate incoming credentials and store them
  // For now, we return a fixed token
  
  const credentialsResponse = {
    status_code: 1000,
    status_message: 'Credentials accepted',
    data: {
      token: 'eco-plug-token',
      url: 'http://localhost:3000/ocpi/2.2.1'
    }
  };

  res.status(200).json(credentialsResponse);
};

// ====================================
// LOCATIONS MODULE
// ====================================

/**
 * Get list of available EV charging locations
 * 
 * Returns: Array of charging stations with details like coordinates,
 * number of EVSEs, and power type (AC/DC)
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getLocations = (req, res) => {
  const locationsResponse = {
    status_code: 1000,
    status_message: 'Success',
    data: mockLocations
  };

  res.status(200).json(locationsResponse);
};

// ====================================
// SESSIONS MODULE
// ====================================

/**
 * Record a new charging session
 * 
 * Accepts session data including location, energy consumed (kWh),
 * and total cost. Stores in mock database for tracking.
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const createSession = (req, res) => {
  // Get session data from request body
  const { session_id, location_id, kwh, total_cost } = req.body;

  // Basic validation - check if required fields are present
  if (!session_id || !location_id || kwh === undefined || total_cost === undefined) {
    return res.status(400).json({
      status_code: 2000,
      status_message: 'Missing required fields: session_id, location_id, kwh, total_cost',
      data: null
    });
  }

  // Create session object
  const newSession = {
    session_id: session_id,
    location_id: location_id,
    kwh: kwh,
    total_cost: total_cost,
    timestamp: new Date().toISOString(),
    status: 'COMPLETED'
  };

  // Store in mock database
  mockSessions.push(newSession);

  // Return success response with recorded session data
  const response = {
    status_code: 1000,
    status_message: 'Session recorded',
    data: newSession
  };

  res.status(201).json(response);
};

// ====================================
// TARIFFS MODULE
// ====================================

/**
 * Get available tariffs with pricing information
 * 
 * Returns: Tariff data including currency, per-kWh pricing,
 * and last update timestamp
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getTariffs = (req, res) => {
  const tariffsData = {
    status_code: 1000,
    status_message: 'Success',
    data: [
      {
        id: 'TARIFF-IND-01',
        currency: 'INR',
        price_per_kwh: 15,
        last_updated: new Date().toISOString()
      }
    ]
  };

  res.status(200).json(tariffsData);
};

// ====================================
// EXPORTS
// ====================================

// Export all controller functions
module.exports = {
  getVersions,
  getVersionDetails,
  createCredentials,
  getLocations,
  createSession,
  getTariffs
};
