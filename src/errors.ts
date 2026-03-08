export interface XpateErrorResponse {
  error?: {
    status?: string;
    title?: string;
    detail?: string;
    type?: string;
  };
  [key: string]: unknown;
}

export class XpateError extends Error {
  public readonly status: number;
  public readonly response: XpateErrorResponse | null;

  constructor(message: string, status: number, response: XpateErrorResponse | null = null) {
    super(message);
    this.name = 'XpateError';
    this.status = status;
    this.response = response;
  }
}

export class XpateValidationError extends XpateError {
  constructor(message: string, response: XpateErrorResponse | null = null) {
    super(message, 400, response);
    this.name = 'XpateValidationError';
  }
}

export class XpateAuthenticationError extends XpateError {
  constructor(message: string, response: XpateErrorResponse | null = null) {
    super(message, 401, response);
    this.name = 'XpateAuthenticationError';
  }
}

export class XpateAuthorizationError extends XpateError {
  constructor(message: string, response: XpateErrorResponse | null = null) {
    super(message, 403, response);
    this.name = 'XpateAuthorizationError';
  }
}

export class XpateNotFoundError extends XpateError {
  constructor(message: string, response: XpateErrorResponse | null = null) {
    super(message, 404, response);
    this.name = 'XpateNotFoundError';
  }
}

export class XpateConflictError extends XpateError {
  constructor(message: string, response: XpateErrorResponse | null = null) {
    super(message, 409, response);
    this.name = 'XpateConflictError';
  }
}

export class XpateTimeoutError extends XpateError {
  constructor(message: string = 'Request timed out') {
    super(message, 0);
    this.name = 'XpateTimeoutError';
  }
}
