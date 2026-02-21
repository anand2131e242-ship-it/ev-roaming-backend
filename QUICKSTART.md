# Quick Start Guide

Get the EV Roaming Platform running in 3 steps!

## Step 1: Install Dependencies

Open terminal in the project directory and run:

```bash
npm install
```

This installs Express and other required packages.

## Step 2: Start the Server

```bash
npm start
```

You should see:
```
====================================
EV ROAMING PLATFORM SERVER STARTED
====================================
Server is running on http://localhost:3000
...
```

## Step 3: Test an Endpoint

In a new terminal window, run:

```bash
curl http://localhost:3000/health
```

You should see:
```json
{"status":"OK","message":"Server is running"}
```

---

## Test with API Key

Try a protected endpoint:

```bash
curl -H "X-API-Key: test-api-key-123" http://localhost:3000/ocpi/versions
```

---

## All Available Endpoints

### Without Authentication
- `GET /health` - Server health check

### With X-API-Key Header
- `GET /ocpi/versions` - List OCPI versions
- `GET /ocpi/2.2.1/locations` - List charging locations
- `POST /ocpi/2.2.1/sessions` - Create charging session
- `GET /ocpi/2.2.1/tariffs` - List available tariffs

**Example API Key:** `test-api-key-123`

---

## Project Structure

```
ev-roaming-platform/
├── index.js                  # Main server file
├── package.json             # Dependencies
├── middleware/
│   └── auth.js             # API key authentication
├── routes/
│   └── ocpi.js             # OCPI endpoints
├── controllers/
│   └── ocpiController.js    # Business logic
├── README.md               # Full documentation
└── TESTING.md              # Detailed testing guide
```

---

## Next Steps

1. Read [README.md](README.md) for complete documentation
2. Check [TESTING.md](TESTING.md) for detailed test examples
3. Explore the code files to understand the structure
4. Modify mock data in `controllers/ocpiController.js` to add custom data
5. Add new endpoints by creating new route handlers

---

## Common Issues

### Port 3000 Already in Use
```bash
npm start -- --port 3001
```

### Express Not Found
```bash
npm install
```

### Cannot Find Module Errors
Make sure you're in the correct directory and installed dependencies with `npm install`

---

## Continue Learning

- Check comments in code for explanations
- Read [README.md](README.md) for API endpoint details
- Review [TESTING.md](TESTING.md) for examples
