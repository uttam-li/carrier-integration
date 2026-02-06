// Test 4: International shipping - tweak countries, currencies

import { createUPSProvider, StubHttpClient } from '../src';

const stub = new StubHttpClient();

stub.mockResponse('https://test.ups.com/security/v1/oauth/token', {
  access_token: 'token_123',
  expires_in: '14400',
  issued_at: String(Date.now())
});

// TWEAK THESE: Change currency, international rates
stub.mockResponse('https://test.ups.com/api/rating/v2403/shop', {
  RateResponse: {
    RatedShipment: [{
      Service: { Code: '11' },
      TotalCharges: { MonetaryValue: '89.99', CurrencyCode: 'USD' }  // Try: EUR, CAD
    }]
  }
});

const provider = createUPSProvider({
  baseUrl: 'https://test.ups.com',
  clientId: 'test',
  clientSecret: 'test',
  shipperNumber: 'ABC'
}, stub);

// TWEAK THESE: Try different countries
const fromCountry = 'US';  // Try: CA, GB
const toCountry = 'CA';    // Try: MX, GB, DE

provider.getRates({
  from: { city: 'New York', state: 'NY', postalCode: '10001', country: fromCountry },
  to: { city: 'Toronto', state: 'ON', postalCode: 'M5H2N2', country: toCountry },
  packages: [{ weightLbs: 15 }]
}).then(quotes => {
  console.log(`✓ Test 4: International ${fromCountry} → ${toCountry}`);
  console.log('Result:', quotes[0]);
}).catch(err => console.error('✗ Failed:', err.message));
