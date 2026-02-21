# EV Roaming Platform - Backend Server

A simple Node.js/Express-based OCPI (Open Charge Point Interface) backend for managing EV charging stations, sessions, and tariffs.

## Project Structure

```
ev-roaming-platform/
├── index.js                    # Main server file
├── package.json               # Project dependencies
├── middleware/
│   └── auth.js               # API key authentication middleware
├── routes/
│   └── ocpi.js               # OCPI routes definitions
├── controllers/
│   └── ocpiController.js      # Route handler functions
└── README.md                  # This file
```

## Installation

1. **Install Node.js** (if not already installed)
   - Download from https://nodejs.org/

2. **Navigate to project directory**
   ```bash
   cd ev-roaming-platform
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

## Running the Server

Start the development server:

```bash
npm start
```

The server will start on `http://localhost:3000`

You should see output like:
```
====================================
EV ROAMING PLATFORM SERVER STARTED
====================================
Server is running on http://localhost:3000
...
```

## Authentication

All OCPI endpoints require an API key in the request header:

```
X-API-Key: test-api-key-123
```

**Available test API keys:**
- `test-api-key-123`
- `demo-key-456`
- `sample-key-789`

## Available Endpoints

### 1. Health Check (No Authentication Required)
```
GET /health
```

Returns server status.

**Example Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

### 2. Get OCPI Versions
```
GET /ocpi/versions
Headers: X-API-Key: test-api-key-123
```

Returns supported OCPI protocol versions.

**Example Response:**
```json
{
  "status_code": 1000,
  "status_message": "Success",
  "data": [
    {
      "version": "2.1.1",
      "url": "http://localhost:3000/ocpi/2.1.1/"
    },
    {
      "version": "2.2.1",
      "url": "http://localhost:3000/ocpi/2.2.1/"
    }
  ]
}
```

### 3. Get Charging Locations
```
GET /ocpi/2.2.1/locations
Headers: X-API-Key: test-api-key-123
```

Returns list of available charging stations with their details.

**Example Response:**
```json
{
  "status_code": 1000,
  "status_message": "Success",
  "data": [
    {
      "id": "LOC-001",
      "name": "Downtown Charging Hub",
      "address": "123 Main Street, San Francisco, CA",
      "latitude": 37.7749,
      "longitude": -122.4194,
      "evses": [...]
    }
  ]
}
```

### 4. Create Charging Session
```
POST /ocpi/2.2.1/sessions
Headers: X-API-Key: test-api-key-123
Content-Type: application/json

Body:
{
  "location_id": "LOC-001",
  "evse_id": "EVS-001",
  "token_id": "TOKEN-123",
  "plug_type": "SOCKET"
}
```

Creates a new charging session.

**Example Response:**
```json
{
  "status_code": 1000,
  "status_message": "Session created successfully",
  "data": {
    "id": "SESSION-1708617600000",
    "location_id": "LOC-001",
    "evse_id": "EVS-001",
    "token_id": "TOKEN-123",
    "plug_type": "SOCKET",
    "status": "ACTIVE",
    "start_time": "2024-02-22T10:00:00.000Z",
    "kwh": 0,
    "total_cost": 0
  }
}
```

### 5. Get Tariffs
```
GET /ocpi/2.2.1/tariffs
Headers: X-API-Key: test-api-key-123
```

Returns available pricing tariffs for charging.

**Example Response:**
```json
{
  "status_code": 1000,
  "status_message": "Success",
  "data": [
    {
      "id": "TARIFF-001",
      "name": "Standard AC Charging",
      "description": "Standard AC charging rate",
      "price_components": [
        {
          "type": "ENERGY",
          "price": 0.35,
          "unit": "EUR/kWh"
        }
      ],
      "currency": "EUR"
    }
  ]
}
```

## Testing with cURL

### Test Health Check
```bash
curl http://localhost:3000/health
```

### Test Get Versions (with API key)
```bash
curl -H "X-API-Key: test-api-key-123" http://localhost:3000/ocpi/versions
```

### Test Get Locations
```bash
curl -H "X-API-Key: test-api-key-123" http://localhost:3000/ocpi/2.2.1/locations
```

### Test Create Session
```bash
curl -X POST http://localhost:3000/ocpi/2.2.1/sessions \
  -H "X-API-Key: test-api-key-123" \
  -H "Content-Type: application/json" \
  -d '{
    "location_id": "LOC-001",
    "evse_id": "EVS-001",
    "token_id": "TOKEN-123"
  }'
```

### Test Get Tariffs
```bash
curl -H "X-API-Key: test-api-key-123" http://localhost:3000/ocpi/2.2.1/tariffs
```

## Testing with Postman

1. Open Postman
2. Create a new request
3. Select HTTP method (GET for read, POST for create)
4. Enter the URL: `http://localhost:3000/ocpi/versions`
5. Go to Headers tab
6. Add header:
   - Key: `X-API-Key`
   - Value: `test-api-key-123`
7. Click Send

## Code Structure Explanation

### index.js
- Main entry point of the application
- Sets up Express server
- Configures middleware (JSON parsing, authentication)
- Mounts routes
- Implements error handling
- Starts server on port 3000

### middleware/auth.js
- API key validation middleware
- Checks for `X-API-Key` header in requests
- Returns 401 Unauthorized if key is missing or invalid
- Allows requests to proceed if key is valid

### controllers/ocpiController.js
- Contains business logic for each endpoint
- `getVersions()` - Returns supported OCPI versions
- `getLocations()` - Returns charging station locations
- `createSession()` - Creates new charging session
- `getTariffs()` - Returns pricing tariffs

### routes/ocpi.js
- Defines OCPI route paths
- Maps routes to controller functions
- Includes documentation comments for each endpoint

## Response Format

All API responses follow this standard format:

```json
{
  "status_code": 1000,
  "status_message": "Success",
  "data": { ... }
}
```

**Status Codes:**
- `1000` - Success
- `2000` - Not found
- `2001` - Bad request
- `3000` - Internal server error
- `3001` - Missing API key
- `3002` - Invalid API key

## Features

✅ Express server on port 3000  
✅ JSON request/response handling  
✅ Health check endpoint  
✅ API key authentication  
✅ Clean separation of concerns (routes, controllers, middleware)  
✅ OCPI mock endpoints  
✅ Proper error handling  
✅ Comprehensive code comments  
✅ No database (mock data in controllers)  
✅ Beginner-friendly structure  

## Future Enhancements

- Add database integration (MongoDB, PostgreSQL)
- Add request validation middleware
- Add logging middleware
- Add rate limiting
- Add CORS support
- Add environment configuration (.env file)
- Add unit tests
- Add API documentation (Swagger/OpenAPI)
- Add TypeScript support
