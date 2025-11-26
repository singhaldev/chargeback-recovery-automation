// Mollie service (mock). Replace with real API calls using node-fetch / axios.
async function createPaymentLink({ orderId, amount, metadata }) {
  console.log('Mock: createPaymentLink called', { orderId, amount, metadata });
  // return a fake payment link
  return `https://pay.mollie.com/demo/${orderId || 'unknown'}?amt=${encodeURIComponent(amount)}`;
}

module.exports = { createPaymentLink };
