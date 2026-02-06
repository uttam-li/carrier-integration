// Test 3: Multiple service options - tweak service codes and prices

import { createUPSProvider, StubHttpClient } from '../src';

const stub = new StubHttpClient();

stub.mockResponse('https://test.ups.com/security/v1/oauth/token', {
  access_token: 'token_123',
  expires_in: '14400',
  issued_at: String(Date.now())
});

// TWEAK THESE: Add/remove services, change codes and prices
stub.mockResponse('https://test.ups.com/api/rating/v2403/shop', {
  RateResponse: {
    RatedShipment: [
      { Service: { Code: '03' }, TotalCharges: { MonetaryValue: '12.50', CurrencyCode: 'USD' } },
      { Service: { Code: '02' }, TotalCharges: { MonetaryValue: '25.00', CurrencyCode: 'USD' } },
      { Service: { Code: '01' }, TotalCharges: { MonetaryValue: '48.99', CurrencyCode: 'USD' } }
      // Try: { Service: { Code: '12' }, TotalCharges: { MonetaryValue: '30.00', CurrencyCode: 'USD' } }
    ]
  }
});

const provider = createUPSProvider({
  baseUrl: 'https://test.ups.com',
  clientId: 'test',
  clientSecret: 'test',
  shipperNumber: 'ABC'
}, stub);

provider.getRates({
  from: { city: 'Seattle', postalCode: '98101', country: 'US' },
  to: { city: 'Miami', state: 'FL', postalCode: '33101', country: 'US' },
  packages: [{ weightLbs: 8 }]
}).then(quotes => {
  console.log(`✓ Test 3: Multiple services (${quotes.length} options)`);
  quotes.forEach(q => console.log(`  ${q.service}: $${q.price.toFixed(2)}`));
}).catch(err => console.error('✗ Failed:', err.message));
