// Domain types carrier agnostiv

export interface Address {
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

export interface Package {
  weightLbs: number;
}

export interface RateRequest {
  from: Address;
  to: Address;
  packages: Package[];
}

export interface RateQuote {
  carrier: string;
  service: string;
  price: number;
  currency: string;
}

// All carriers implement this
export interface CarrierProvider {
  getRates(request: RateRequest): Promise<RateQuote[]>;
}
