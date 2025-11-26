const express = require('express');
const router = express.Router();
const { verifySignature } = require('../lib/signature');
const { handleChargeback } = require('../handlers/chargebackHandler');

// Mollie chargeback webhook
router.post('/mollie', async (req, res) => {
  const signature = req.header('x-mollie-signature') || '';
  try {
    // verify signature (demo stub)
    if (!verifySignature(signature, req.body)) {
      return res.status(401).json({ error: 'Invalid signature' });
    }
    const result = await handleChargeback(req.body);
    return res.json(result);
  } catch (err) {
    console.error('Webhook error', err);
    return res.status(500).json({ error: 'internal_error' });
  }
});

module.exports = router;
