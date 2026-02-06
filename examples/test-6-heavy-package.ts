// Test 6: Heavy/oversized packages - tweak extreme values

import { createUPSProvider, StubHttpClient } from '../src';

const stub = new StubHttpClient();

stub.mockResponse('https://test.ups.com/security/v1/oauth/token', {
  access_token: 'token_123',
  expires_in: '14400',
  issued_at: String(Date.now())
});

// TWEAK THIS: Change price for heavy package
const heavyPackageRate = '249.99';  // Try: '500.00', '1000.00'

stub.mockResponse('https://test.ups.com/api/rating/v2403/shop', {
  RateResponse: {
    RatedShipment: [{
      Service: { Code: '03' },
      TotalCharges: { MonetaryValue: heavyPackageRate, CurrencyCode: 'USD' }
    }]
  }
});

const provider = createUPSProvider({
  baseUrl: 'https://test.ups.com',
  clientId: 'test',
  clientSecret: 'test',
  shipperNumber: 'ABC'
}, stub);

// TWEAK THIS: Try extreme weights
const heavyWeight = 150;  // Try: 50, 100, 200, 500

provider.getRates({
  from: { city: 'Houston', state: 'TX', postalCode: '77001', country: 'US' },
  to: { city: 'Phoenix', state: 'AZ', postalCode: '85001', country: 'US' },
  packages: [{ weightLbs: heavyWeight }]
}).then(quotes => {
  console.log(`✓ Test 6: Heavy package (${heavyWeight}lbs)`);
  console.log(`Rate: $${quotes[0].price.toFixed(2)}`);
}).catch(err => console.error('✗ Failed:', err.message));
