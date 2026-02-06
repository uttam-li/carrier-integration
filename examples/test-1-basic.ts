// Test 1: Basic single package - tweak weight, cities, zip codes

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
      Service: { Code: '03' },
      TotalCharges: { MonetaryValue: '15.50', CurrencyCode: 'USD' }
    }]
  }
});

const provider = createUPSProvider({
  baseUrl: 'https://test.ups.com',
  clientId: 'test',
  clientSecret: 'test',
  shipperNumber: 'ABC'
}, stub);

// TWEAK THESE VALUES:
const weightLbs = 5;        // Try: 10, 25, 50
const fromZip = '94102';    // Try: 90210, 10001
const toZip = '10001';      // Try: 60601, 33101

provider.getRates({
  from: { city: 'San Francisco', state: 'CA', postalCode: fromZip, country: 'US' },
  to: { city: 'New York', state: 'NY', postalCode: toZip, country: 'US' },
  packages: [{ weightLbs }]
}).then(quotes => {
  console.log(`✓ Test 1: ${weightLbs}lbs from ${fromZip} to ${toZip}`);
  console.log('Result:', quotes[0]);
}).catch(err => console.error('✗ Failed:', err.message));
