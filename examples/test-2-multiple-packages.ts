// Test 2: Multiple packages - tweak number of packages and weights

import { createUPSProvider, StubHttpClient } from '../src';

const stub = new StubHttpClient();

stub.mockResponse('https://test.ups.com/security/v1/oauth/token', {
  access_token: 'token_123',
  expires_in: '14400',
  issued_at: String(Date.now())
});

stub.mockResponse('https://test.ups.com/api/rating/v2403/shop', {
  RateResponse: {
    RatedShipment: [{
      Service: { Code: '02' },
      TotalCharges: { MonetaryValue: '45.75', CurrencyCode: 'USD' }
    }]
  }
});

const provider = createUPSProvider({
  baseUrl: 'https://test.ups.com',
  clientId: 'test',
  clientSecret: 'test',
  shipperNumber: 'ABC'
}, stub);

// TWEAK THESE: Add/remove packages, change weights
const packages = [
  { weightLbs: 5 },
  { weightLbs: 10 },
  { weightLbs: 3 }
  // Try adding more: { weightLbs: 20 }
];

provider.getRates({
  from: { city: 'Los Angeles', state: 'CA', postalCode: '90001', country: 'US' },
  to: { city: 'Chicago', state: 'IL', postalCode: '60601', country: 'US' },
  packages
}).then(quotes => {
  console.log(`✓ Test 2: ${packages.length} packages, total ${packages.reduce((a, b) => a + b.weightLbs, 0)}lbs`);
  console.log('Result:', quotes[0]);
}).catch(err => console.error('✗ Failed:', err.message));
