import { createUPSProvider, RateRequest, CarrierProvider } from '../src';

const config = {
  baseUrl: process.env.UPS_BASE_URL || 'https://wwwcie.ups.com',
  clientId: process.env.UPS_CLIENT_ID || '',
  clientSecret: process.env.UPS_CLIENT_SECRET || '',
  shipperNumber: process.env.UPS_SHIPPER_NUMBER || ''
};

// Dependency injection
const provider: CarrierProvider = createUPSProvider(config);

// Example rate request
const request: RateRequest = {
  from: {
    city: 'San Francisco',
    state: 'CA',
    postalCode: '94102',
    country: 'US'
  },
  to: {
    city: 'New York',
    state: 'NY',
    postalCode: '10001',
    country: 'US'
  },
  packages: [
    { weightLbs: 5 }
  ]
};

// Get rates
async function main() {
  try {
    console.log('Getting rates...');
    const quotes = await provider.getRates(request);
    
    console.log('\nAvailable rates:');
    quotes.forEach(q => {
      console.log(`${q.carrier} ${q.service}: ${q.currency} ${q.price.toFixed(2)}`);
    });
  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

main();
