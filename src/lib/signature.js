// Demo signature verification stub.
// Replace with HMAC verification or Mollie-specific method for production.
function verifySignature(signature, payload) {
  if (!process.env.WEBHOOK_SECRET) return true; // relaxed for demo
  // In real implementation, compute HMAC and compare with signature
  if (signature === 'demo-signature') return true;
  return false;
}

module.exports = { verifySignature };
