const { hasEvent, saveEvent } = require('../lib/store');
const mollieService = require('../services/mollie');
const klaviyoService = require('../services/klaviyo');

async function handleChargeback(payload) {
  // Extract unique chargeback id
  const cbId = payload.id || (payload.resource && payload.resource.id) || `cb_${Date.now()}`;

  // Idempotency: ignore duplicate events
  if (hasEvent(cbId)) {
    console.log('Duplicate chargeback event:', cbId);
    return { status: 'duplicate', id: cbId };
  }

  saveEvent(cbId, payload);

  // Create payment link (mocked)
  const orderId = payload.metadata && payload.metadata.order_id;
  const amount = (payload.amount && payload.amount.value) || (payload.total && payload.total.amount) || '0.00';

  const paymentLink = await mollieService.createPaymentLink({
    orderId,
    amount,
    metadata: { chargeback_recovery: true, chargeback_id: cbId }
  });

  // Update Klaviyo profile (mocked)
  await klaviyoService.updateProfile(payload.metadata && payload.metadata.customer_email, {
    chargeback_payment_link: paymentLink,
    chargeback_order_id: orderId,
    chargeback_amount: amount,
    chargeback_date: new Date().toISOString()
  });

  return { status: 'processed', id: cbId, paymentLink };
}

module.exports = { handleChargeback };
