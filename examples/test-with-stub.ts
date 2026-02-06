// Example: Testing with StubHttpClient (no real API calls)

import { createUPSProvider, StubHttpClient } from '../src';

const config = {
  baseUrl: 'https://test.ups.com',
  clientId: 'test_id',
  clientSecret: 'test_secret',
  shipperNumber: 'ABC123'
};

// Use stub instead of real HTTP client
const httpStub = new StubHttpClient();

// Mock OAuth token response
httpStub.mockResponse('https://test.ups.com/security/v1/oauth/token', {
  access_token: 'fake_token_12345',
  expires_in: '14400',
  issued_at: String(Date.now())
});

// Mock UPS rating response
httpStub.mockResponse('https://test.ups.com/api/rating/v2403/shop', {
  RateResponse: {
    RatedShipment: [{
      Service: { Code: '03' },
      TotalCharges: { MonetaryValue: '15.50', CurrencyCode: 'USD' }
    }]
  }
});

// Create provider with stub - dependency injection in action
const provider = createUPSProvider(config, httpStub);

async function runTest() {
  const quotes = await provider.getRates({
    from: { city: 'SF', postalCode: '94102', country: 'US' },
    to: { city: 'NY', postalCode: '10001', country: 'US' },
    packages: [{ weightLbs: 5 }]
  });
  
  console.log('Test passed! Got rate:', quotes[0]);
}

runTest().catch(err => console.error('Test failed:', err.message));
