# Carrier Integration Service

TypeScript module for shipping carrier API integration.

## Architecture

```
Domain Layer (src/domain/ups)     - Carrier-agnostic types
Carrier Layer (src/carriers/)  - UPS implementation  
HTTP Layer (src/http/)         - Testable HTTP abstraction
```

**Key decisions:**
- Layer separation (domain has no UPS imports)
- Class-based errors (industry standard)
- In-memory token cache 
- HTTP abstraction for testing

## Usage

``` ts
import { createUPSProvider } from '@cybership/carrier-integration';

const provider = createUPSProvider({
  baseUrl: 'https://wwwcie.ups.com',
  clientId: process.env.UPS_CLIENT_ID,
  clientSecret: process.env.UPS_CLIENT_SECRET,
  shipperNumber: process.env.UPS_SHIPPER_NUMBER
});

const quotes = await provider.getRates({
  from: { city: 'New York', state: 'NY', postalCode: '10001', country: 'US' },
  to: { city: 'Los Angeles', state: 'CA', postalCode: '90001', country: 'US' },
  packages: [{ weightLbs: 5 }]
});

// quotes = [{ carrier: 'UPS', service: 'UPS Ground', price: 15.54, currency: 'USD' }]
```

## Error Handling

```ts
try {
  await provider.getRates(request);
} catch (error) {
  if (error instanceof AuthenticationError) { /* 401 */ }
  if (error instanceof ValidationError) { /* 400 */ }
}
```

## Testing

Run tests without real API credentials:

```bash
npm run test:1    # Basic single package
npm run test:2    # Multiple packages
npm run test:3    # Multiple services
npm run test:all  # Run all 6 tests
```

## Future Improvements (Given More Time)

- Redis with distributed locking for multi-instance deployments.
- Shared token cache across horizontal scaling.
- Validate for APIs request and reponse for consumers with Zod.
- Improve validation with OAuth Client and OAuth Auth
- use json base fixture for proper mocking of request and response