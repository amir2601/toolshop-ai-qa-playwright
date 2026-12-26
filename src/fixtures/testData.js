function buildUniqueEmail(prefix = 'qa.user') {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}.${Date.now()}.${rand}@example.com`;
}

function buildUserPayload(overrides = {}) {
  return {
    first_name: 'Amir',
    last_name: 'Tester',
    address: {
      street: '123 Testing Ave',
      city: 'Dhaka',
      state: 'Dhaka',
      country: 'US',
      postal_code: '12345',
    },
    phone: '01700000000',
    dob: '1995-05-15',
    password: 'QaPassword!2026',
    email: buildUniqueEmail(),
    ...overrides,
  };
}

function buildBillingPayload(cartId, paymentMethod = 'cash-on-delivery') {
  return {
    billing_street: '123 Testing Ave',
    billing_city: 'Dhaka',
    billing_state: 'Dhaka',
    billing_country: 'US',
    billing_postal_code: '12345',
    payment_method: paymentMethod,
    cart_id: cartId,
  };
}

module.exports = { buildUniqueEmail, buildUserPayload, buildBillingPayload };
