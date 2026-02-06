// UPS API types matching their JSON structure

export interface UPSRateRequest {
  RateRequest: {
    Shipment: {
      Shipper: { ShipperNumber: string; Address: UPSAddress };
      ShipTo: { Address: UPSAddress };
      ShipFrom: { Address: UPSAddress };
      Package: UPSPackage[];
    };
  };
}

export interface UPSAddress {
  City: string;
  StateProvinceCode?: string;
  PostalCode: string;
  CountryCode: string;
}

export interface UPSPackage {
  PackageWeight: { Weight: string };
}

export interface UPSRateResponse {
  RateResponse: {
    RatedShipment: UPSRatedShipment | UPSRatedShipment[];
  };
}

export interface UPSRatedShipment {
  Service: { Code: string };
  TotalCharges: { MonetaryValue: string; CurrencyCode: string };
}

export interface UPSOAuthResponse {
  access_token: string;
  expires_in: string;
  issued_at: string;
}

// Service code to name
export const SERVICE_NAMES: Record<string, string> = {
  '03': 'UPS Ground',
  '02': 'UPS 2nd Day',
  '01': 'UPS Next Day'
};
