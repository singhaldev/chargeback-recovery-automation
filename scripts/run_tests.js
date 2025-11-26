const http = require('http');

const payload = JSON.stringify({
  id: 'cb_demo_001',
  amount: { value: '49.99', currency: 'EUR' },
  metadata: { order_id: 'ORD-1001', customer_email: 'demo@example.com' }
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/webhook/mollie',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload),
    'x-mollie-signature': 'demo-signature'
  }
};

const req = http.request(options, res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Response status:', res.statusCode);
    console.log('Body:', data);
  });
});

req.on('error', err => console.error('Test request error', err));
req.write(payload);
req.end();
