// Klaviyo service (mock). Replace with actual Klaviyo profile API calls.
async function updateProfile(email, fields = {}) {
  console.log('Mock: updateProfile called', { email, fields });
  // simulate async latency
  await new Promise(r => setTimeout(r, 100));
  return { ok: true };
}

module.exports = { updateProfile };
