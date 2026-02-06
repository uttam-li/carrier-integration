// Test 5: Error handling - tweak error status codes

import { createUPSProvider, StubHttpClient } from '../src';

const stub = new StubHttpClient();

stub.mockResponse('https://test.ups.com/security/v1/oauth/token', {
  access_token: 'token_123',
  expires_in: '14400',
  issued_at: String(Date.now())
});

// TWEAK THIS: Change status to test different errors
const errorStatus = 400;  // Try: 401 (auth error), 429 (rate limit), 500 (server error)

stub.mockResponse('https://test.ups.com/api/rating/v2403/shop', {
  RateResponse: { RatedShipment: [] }
}, errorStatus);

const provider = createUPSProvider({
  baseUrl: 'https://test.ups.com',
  clientId: 'test',
  clientSecret: 'test',
  shipperNumber: 'ABC'
}, stub);

provider.getRates({
  from: { city: 'Boston', postalCode: '02101', country: 'US' },
  to: { city: 'Austin', postalCode: '73301', country: 'US' },
  packages: [{ weightLbs: 5 }]
}).then(quotes => {
  console.log('✓ Test 5: No error thrown (unexpected)');
  console.log('Result:', quotes);
}).catch(err => {
  console.log(`✓ Test 5: Error handled correctly (status ${errorStatus})`);
  console.log('Error:', err.message);
  console.log('Error type:', err.constructor.name);
});
