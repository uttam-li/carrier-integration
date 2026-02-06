// UPS Provider - main entry point

import { HttpClient } from '../../http';
import { CarrierProvider, RateRequest, RateQuote, AuthenticationError, ValidationError } from '../../domain';
import { OAuthManager } from './oauth';
import { UPSRateRequest, UPSRateResponse, UPSRatedShipment, SERVICE_NAMES } from './types';

export interface UPSConfig {
  baseUrl: string;
  clientId: string;
  clientSecret: string;
  shipperNumber: string;
}

export class UPSProvider implements CarrierProvider {
  private oauth: OAuthManager;

  constructor(private config: UPSConfig, private http: HttpClient) {
    this.oauth = new OAuthManager(config.baseUrl, config.clientId, config.clientSecret, http);
  }

  async getRates(request: RateRequest): Promise<RateQuote[]> {
    const token = await this.oauth.getToken();

    // Build UPS request
    const upsRequest: UPSRateRequest = {
      RateRequest: {
        Shipment: {
          Shipper: {
            ShipperNumber: this.config.shipperNumber,
            Address: {
              City: request.from.city,
              StateProvinceCode: request.from.state,
              PostalCode: request.from.postalCode,
              CountryCode: request.from.country
            }
          },
          ShipTo: {
            Address: {
              City: request.to.city,
              StateProvinceCode: request.to.state,
              PostalCode: request.to.postalCode,
              CountryCode: request.to.country
            }
          },
          ShipFrom: {
            Address: {
              City: request.from.city,
              StateProvinceCode: request.from.state,
              PostalCode: request.from.postalCode,
              CountryCode: request.from.country
            }
          },
          Package: request.packages.map(p => ({
            PackageWeight: { 
                Weight: String(p.weightLbs) 
            }
          }))
        }
      }
    };

    // Call UPS API
    const response = await this.http.post<UPSRateResponse>(
      `${this.config.baseUrl}/api/rating/v2403/shop`,
      upsRequest,
      { 'Authorization': `Bearer ${token}` }
    );

    // Handle errors
    if (response.status === 401) throw new AuthenticationError('Invalid token');
    if (response.status === 400) throw new ValidationError('Invalid request');

    // Parse response
    const shipments = Array.isArray(response.data.RateResponse.RatedShipment)
      ? response.data.RateResponse.RatedShipment
      : [response.data.RateResponse.RatedShipment];

    return shipments.map((s: UPSRatedShipment) => ({
      carrier: 'UPS',
      service: SERVICE_NAMES[s.Service.Code] || s.Service.Code,
      price: parseFloat(s.TotalCharges.MonetaryValue),
      currency: s.TotalCharges.CurrencyCode
    }));
  }
}
