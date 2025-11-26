# Chargeback Recovery Automation (Advanced Demo)

This is an advanced demo Node.js project that showcases a production-like webhook-driven
automation for chargeback recovery. It is intended for portfolio/demo purposes and includes:

- Verified webhook endpoints (signature verification stub)
- Idempotent handling (chargeback deduplication)
- Mollie payment link creation (mocked)
- Klaviyo profile update (mocked)
- Basic in-memory datastore for events (replaceable with Postgres/Mongo)
- Dockerfile & .env.example
- Simple tests with curl examples

## Getting started (local)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment file and set values:
   ```bash
   cp .env.example .env
   # Edit .env to set API keys (demo values are fine)
   ```

3. Run server:
   ```bash
   npm start
   ```

4. Send a test webhook (see examples below).

## Endpoints

- `POST /webhook/mollie`  — receive Mollie chargeback webhook
- `GET /health`          — healthcheck

## Demo curl (simulate a Mollie webhook)
```bash
curl -X POST http://localhost:3000/webhook/mollie \
  -H "Content-Type: application/json" \
  -H "x-mollie-signature: demo-signature" \
  -d '{"id":"ch_12345","amount":{"value":"49.99","currency":"EUR"},"metadata":{"order_id":"ORD-1001","customer_email":"demo@example.com"}}'
```

## Notes

- Mollie and Klaviyo calls are mocked for demo purposes. Replace `src/services/mollie.js` and
  `src/services/klaviyo.js` with real API calls when integrating with live services.
- Replace in-memory store with a persistent DB for production use.
