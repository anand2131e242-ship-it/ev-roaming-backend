// ====================================
// EV ROAMING PLATFORM - MAIN SERVER FILE
// ====================================

// Import Express framework
const express = require('express');

// Import middleware
const authMiddleware = require('./middleware/auth');

// Import routes
const ocpiRoutes = require('./routes/ocpi');

// Initialize Express application
const app = express();

// ====================================
// MIDDLEWARE
// ====================================

// Parse incoming JSON requests
app.use(express.json());

// Apply OCPI token authentication middleware only to /ocpi/* routes
// Health check endpoint does not require authentication
app.use('/ocpi', authMiddleware);

// ====================================
// ROUTES
// ====================================

// Health check endpoint (no authentication required)
// Used to verify if the server is running
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running'
  });
});

// All OCPI endpoints are grouped under /ocpi path
app.use('/ocpi', ocpiRoutes);

// ====================================
// ERROR HANDLING MIDDLEWARE
// ====================================

// Catch all invalid routes (404 error handler)
app.use((req, res) => {
  res.status(404).json({
    status_code: 2000,
    status_message: 'Not found',
    data: null
  });
});

// General error handler middleware
// Catches all errors thrown in route handlers or middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    status_code: 3000,
    status_message: 'Internal server error',
    data: null
  });
});

// ====================================
// SERVER STARTUP
// ====================================

// Define the port where server will listen
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`
  ========================================
  EV Roaming Platform (OCPI 2.2.1)
  ========================================
  Running on port ${PORT}
  
  Available Endpoints:
  
  Health Check:
  - GET    /health
  
  OCPI Versions:
  - GET    /ocpi/versions
  - GET    /ocpi/2.2.1
  
  OCPI 2.2.1 Modules:
  - POST   /ocpi/2.2.1/credentials      (Exchange credentials)
  - GET    /ocpi/2.2.1/locations        (List charging stations)
  - POST   /ocpi/2.2.1/sessions         (Record charging session)
  - GET    /ocpi/2.2.1/tariffs          (Get pricing information)
  
  Authentication:
  All OCPI endpoints require:
  Authorization: Token test-token-123
  
  ========================================
  `);
});

module.exports = app;
