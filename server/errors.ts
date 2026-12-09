/**
 * Typed domain and gateway error hierarchy for CivicPulse AI.
 *
 * Every operational error carries an explicit HTTP `statusCode`, stable `code`,
 * and `retryable` flag so route handlers never leak raw stack traces or SDK internals.
 */

export class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;
  readonly retryable: boolean;

  constructor(
    message: string,
    options: { statusCode: number; code: string; retryable?: boolean; cause?: unknown }
  ) {
    super(message, options.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = new.target.name;
    this.statusCode = options.statusCode;
    this.code = options.code;
    this.retryable = options.retryable ?? false;
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, { statusCode: 400, code: 'VALIDATION_ERROR', retryable: false });
  }
}

export class ConfigError extends AppError {
  constructor(message: string) {
    super(message, { statusCode: 503, code: 'CONFIG_ERROR', retryable: false });
  }
}

export class ParsingError extends AppError {
  constructor(message: string) {
    super(message, { statusCode: 502, code: 'PARSING_ERROR', retryable: true });
  }
}

export class GatewayError extends AppError {
  constructor(
    message: string,
    options: { statusCode?: number; code?: string; retryable?: boolean; cause?: unknown } = {}
  ) {
    super(message, {
      statusCode: options.statusCode ?? 502,
      code: options.code ?? 'GATEWAY_ERROR',
      retryable: options.retryable ?? false,
      cause: options.cause,
    });
  }
}

export class GatewayAuthError extends GatewayError {
  constructor(cause?: unknown) {
    super('AI service authentication failed. Please contact the administrator.', {
      statusCode: 401,
      code: 'GATEWAY_AUTH_ERROR',
      retryable: false,
      cause,
    });
  }
}

export class GatewayRateLimitedError extends GatewayError {
  constructor(cause?: unknown) {
    super('AI triage rate limit reached. Please retry in a moment.', {
      statusCode: 429,
      code: 'GATEWAY_RATE_LIMITED',
      retryable: true,
      cause,
    });
  }
}

export class GatewayTimeoutError extends GatewayError {
  constructor(cause?: unknown) {
    super('AI triage request timed out. Please retry shortly.', {
      statusCode: 504,
      code: 'GATEWAY_TIMEOUT',
      retryable: true,
      cause,
    });
  }
}

export class GatewaySafetyBlockedError extends GatewayError {
  constructor(cause?: unknown) {
    super(
      'This report could not be automatically analyzed due to content safety filters. Please edit the description or upload a clear civic hazard photo.',
      {
        statusCode: 422,
        code: 'GATEWAY_SAFETY_BLOCKED',
        retryable: false,
        cause,
      }
    );
  }
}

export class GatewayUnavailableError extends GatewayError {
  constructor(cause?: unknown) {
    super('AI triage service temporarily unavailable. Please retry shortly.', {
      statusCode: 502,
      code: 'GATEWAY_UNAVAILABLE',
      retryable: true,
      cause,
    });
  }
}
