// Domain errors - simple class-based hierarchy

export class CarrierError extends Error {
  constructor(message: string, public readonly retryable = false) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class AuthenticationError extends CarrierError {
  constructor(message: string) {
    super(message, false);
  }
}

export class ValidationError extends CarrierError {
  constructor(message: string) {
    super(message, false);
  }
}

export class RateLimitError extends CarrierError {
  constructor(message: string) {
    super(message, true);
  }
}

export class NetworkError extends CarrierError {
  constructor(message: string) {
    super(message, true);
  }
}
