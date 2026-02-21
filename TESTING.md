# API Testing Guide

This document provides example requests and expected responses for testing the EV Roaming Platform API.

## Quick Start

1. Start the server:
   ```bash
   npm start
   ```

2. The server will be available at `http://localhost:3000`

3. Use one of the testing methods below to interact with the API

## Available Test API Keys

```
test-api-key-123
demo-key-456
sample-key-789
```

---

## Testing Methods

### Method 1: Using cURL (Command Line)

#### 1. Health Check (No Authentication)
```bash
curl http://localhost:3000/health
```

**Expected Response:**
```json
{"status":"OK","message":"Server is running"}
```

---

#### 2. Get OCPI Versions
```bash
curl -X GET http://localhost:3000/ocpi/versions \
  -H "X-API-Key: test-api-key-123"
```

**Expected Response:**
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

---

#### 3. Get Charging Locations
```bash
curl -X GET http://localhost:3000/ocpi/2.2.1/locations \
  -H "X-API-Key: test-api-key-123"
```

**Expected Response:**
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
      "evses": [
        {
          "id": "EVS-001",
          "status": "AVAILABLE",
          "connectors": [
            {
              "id": "CONN-001",
              "standard": "IEC_62196_T2",
              "format": "SOCKET",
              "power_type": "AC"
            }
          ]
        }
      ]
    },
    {
      "id": "LOC-002",
      "name": "Airport Fast Chargers",
      "address": "45 Aviation Drive, San Francisco, CA",
      "latitude": 37.6213,
      "longitude": -122.3790,
      "evses": [
        {
          "id": "EVS-002",
          "status": "AVAILABLE",
          "connectors": [
            {
              "id": "CONN-002",
              "standard": "IEC_62196_T2",
              "format": "SOCKET",
              "power_type": "DC"
            }
          ]
        }
      ]
    },
    {
      "id": "LOC-003",
      "name": "Shopping Mall Parking",
      "address": "789 Retail Plaza, San Francisco, CA",
      "latitude": 37.7850,
      "longitude": -122.4050,
      "evses": [
        {
          "id": "EVS-003",
          "status": "OCCUPIED",
          "connectors": [
            {
              "id": "CONN-003",
              "standard": "IEC_62196_T2",
              "format": "SOCKET",
              "power_type": "AC"
            }
          ]
        }
      ]
    }
  ]
}
```

---

#### 4. Create Charging Session
```bash
curl -X POST http://localhost:3000/ocpi/2.2.1/sessions \
  -H "X-API-Key: test-api-key-123" \
  -H "Content-Type: application/json" \
  -d '{
    "location_id": "LOC-001",
    "evse_id": "EVS-001",
    "token_id": "TOKEN-123",
    "plug_type": "SOCKET"
  }'
```

**Expected Response:**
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

**Test Invalid Request (Missing Required Field):**
```bash
curl -X POST http://localhost:3000/ocpi/2.2.1/sessions \
  -H "X-API-Key: test-api-key-123" \
  -H "Content-Type: application/json" \
  -d '{
    "location_id": "LOC-001"
  }'
```

**Expected Response:**
```json
{
  "status_code": 2001,
  "status_message": "Missing required fields: location_id, evse_id, token_id",
  "data": null
}
```

---

#### 5. Get Tariffs
```bash
curl -X GET http://localhost:3000/ocpi/2.2.1/tariffs \
  -H "X-API-Key: test-api-key-123"
```

**Expected Response:**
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
        },
        {
          "type": "TIME",
          "price": 0.05,
          "unit": "EUR/min"
        }
      ],
      "valid_from": "2024-01-01T00:00:00Z",
      "currency": "EUR"
    },
    {
      "id": "TARIFF-002",
      "name": "Fast DC Charging",
      "description": "High-speed DC fast charging",
      "price_components": [
        {
          "type": "ENERGY",
          "price": 0.55,
          "unit": "EUR/kWh"
        },
        {
          "type": "TIME",
          "price": 0.10,
          "unit": "EUR/min"
        }
      ],
      "valid_from": "2024-01-01T00:00:00Z",
      "currency": "EUR"
    },
    {
      "id": "TARIFF-003",
      "name": "Member Premium Rate",
      "description": "Discounted rate for premium members",
      "price_components": [
        {
          "type": "ENERGY",
          "price": 0.28,
          "unit": "EUR/kWh"
        },
        {
          "type": "TIME",
          "price": 0.03,
          "unit": "EUR/min"
        }
      ],
      "valid_from": "2024-01-01T00:00:00Z",
      "currency": "EUR"
    }
  ]
}
```

---

#### 6. Test Missing API Key
```bash
curl -X GET http://localhost:3000/ocpi/2.2.1/locations
```

**Expected Response:**
```json
{
  "status_code": 3001,
  "status_message": "Missing API key. Please provide X-API-Key header",
  "data": null
}
```

---

#### 7. Test Invalid API Key
```bash
curl -X GET http://localhost:3000/ocpi/2.2.1/locations \
  -H "X-API-Key: invalid-key-xyz"
```

**Expected Response:**
```json
{
  "status_code": 3002,
  "status_message": "Invalid API key",
  "data": null
}
```

---

#### 8. Test Not Found Route
```bash
curl -X GET http://localhost:3000/ocpi/invalid-endpoint \
  -H "X-API-Key: test-api-key-123"
```

**Expected Response:**
```json
{
  "status_code": 2000,
  "status_message": "Not found",
  "data": null
}
```

---

### Method 2: Using Postman

#### Setup

1. **Open Postman** (download from https://www.postman.com/downloads/)
2. **Create a new collection** (optional, for organizing requests)
3. **Set up environment variables** (optional)
   - Click "Environments" on the left
   - Create new environment
   - Add variable: `baseUrl` = `http://localhost:3000`

#### Import Collection

You can create these requests manually or import them. Here are the steps to create one manually:

1. **Click "+" to create a new request**
2. **Set up the request:**
   - Method: `GET`
   - URL: `http://localhost:3000/ocpi/versions` (or use `{{baseUrl}}/ocpi/versions` if using environment variables)
   
3. **Add Headers:**
   - Click "Headers" tab
   - Add new header:
     - Key: `X-API-Key`
     - Value: `test-api-key-123`

4. **Click Send**

#### Repeat for Each Endpoint

Follow the same steps for each endpoint listed above.

---

### Method 3: Using VS Code REST Client Extension

1. **Install REST Client extension** for VS Code
2. **Create file:** `test.http` or `test.rest`
3. **Add test requests:**

```http
### Test Health Check
GET http://localhost:3000/health

### Test Get Versions
GET http://localhost:3000/ocpi/versions
X-API-Key: test-api-key-123

### Test Get Locations
GET http://localhost:3000/ocpi/2.2.1/locations
X-API-Key: test-api-key-123

### Test Get Tariffs
GET http://localhost:3000/ocpi/2.2.1/tariffs
X-API-Key: test-api-key-123

### Test Create Session
POST http://localhost:3000/ocpi/2.2.1/sessions
X-API-Key: test-api-key-123
Content-Type: application/json

{
  "location_id": "LOC-001",
  "evse_id": "EVS-001",
  "token_id": "TOKEN-123",
  "plug_type": "SOCKET"
}

### Test Invalid API Key
GET http://localhost:3000/ocpi/2.2.1/locations
X-API-Key: invalid-key

### Test Missing API Key
GET http://localhost:3000/ocpi/2.2.1/locations

### Test Not Found
GET http://localhost:3000/ocpi/invalid-endpoint
X-API-Key: test-api-key-123
```

4. **Click "Send Request"** above any request to test it

---

## Common Status Codes

| Code | Meaning | Scenario |
|------|---------|----------|
| 1000 | Success | Request successful |
| 2000 | Not Found | Invalid endpoint |
| 2001 | Bad Request | Missing required fields |
| 3000 | Internal Server Error | Server error |
| 3001 | Missing API Key | X-API-Key header not provided |
| 3002 | Invalid API Key | X-API-Key value is incorrect |

---

## Tips

- Always include the `X-API-Key` header for endpoints except `/health`
- Use JSON format for POST request bodies
- Include `Content-Type: application/json` header for POST requests
- Check HTTP status codes for errors (4xx = client error, 5xx = server error)
