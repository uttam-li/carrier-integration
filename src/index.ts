export * from './domain';
export { HttpClient } from './http';
export { NodeHttpClient } from './http';
export { StubHttpClient } from './http';
export { UPSProvider, UPSConfig } from './carriers/ups';
import { CarrierProvider } from './domain';
import { HttpClient, NodeHttpClient } from './http';
import { UPSProvider, UPSConfig } from './carriers/ups';

// UPS factory
export function createUPSProvider(
  config: UPSConfig, 
  httpClient?: HttpClient
): CarrierProvider {
  return new UPSProvider(config, httpClient || new NodeHttpClient());
}

// function createFedExProvider(config, httpClient?) { ... }
// export function createDHLProvider(config, httpClient?) { ... }
