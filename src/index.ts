// Client classes
export { XpateGateway } from './gateway';
export type { XpateGatewayOptions } from './gateway';
export { XpatePro } from './pro';
export type { XpateProOptions } from './pro';

// Webhook utility
export { parseWebhookEvent } from './webhooks';

// Errors
export {
  XpateError,
  XpateValidationError,
  XpateAuthenticationError,
  XpateAuthorizationError,
  XpateNotFoundError,
  XpateConflictError,
  XpateTimeoutError,
} from './errors';
export type { XpateErrorResponse } from './errors';

// Common types
export type {
  PaymentMethod,
  OrderStatus,
  TransactionStatus,
  CaptureMode,
  AddressType,
  CreditDebit,
  Balance,
  Gender,
  Locale,
} from './types/common';

// Customer types
export type { Customer, AdditionalAddress } from './types/customers';

// Order types
export type {
  CreateOrderRequest,
  Order,
  Transaction,
  TransactionInput,
  PaymentMethodDetails,
  ClientInfo,
} from './types/orders';

// Card/Tokenization types
export type { CreateVaultTokenRequest, VaultTokenResponse } from './types/cards';

// Authentication types
export type {
  AuthenticateTransactionRequest,
  AuthenticateTransactionResponse,
  AuthenticateTransactionRedirectResponse,
} from './types/auth';

// Refund types
export type { CreateRefundRequest, OrderLineItem } from './types/refunds';

// Capture types
export type {
  CapturePartialRequest,
  CaptureResponse,
  CaptureTransaction,
  CaptureTransactionEvent,
} from './types/captures';

// Void types
export type {
  VoidPartialRequest,
  VoidResponse,
  VoidTransaction,
  VoidTransactionEvent,
} from './types/voids';

// Payment link types
export type {
  CreatePaymentLinkRequest,
  PaymentLink,
  PaymentLinkStatus,
  PaymentLinkOrders,
} from './types/payment-links';

// Webhook types
export type { WebhookEvent } from './types/webhooks';

// Currency types
export type {
  SupportedCurrenciesResponse,
  PaymentMethodCurrencies,
} from './types/currencies';

// xpate Pro types — Accounts
export type {
  Account,
  AccountBalances,
  DepositInfo,
  DepositAccount,
  Bank,
  BankAddress,
  IntermediaryBank,
} from './types/pro/accounts';

// xpate Pro types — Reports
export type {
  Report,
  ReportStatus,
  ReportType,
  ReportCurrency,
  ReportDateBy,
  ReportParameters,
  TriggerReportRequest,
  TriggerReportResponse,
  ListReportsParams,
  ListReportsResponse,
} from './types/pro/reports';

// xpate Pro types — Transfers
export type {
  Transfer,
  TransferType,
  TransferNetwork,
  TransferDirection,
  TransferStatus,
  Beneficiary,
  BeneficiaryAddress,
  CreateTransferBeneficiary,
  CreateTransferRequest,
  CreateTransferResponse,
  ListTransfersParams,
  ListTransfersResponse,
} from './types/pro/transfers';

// xpate Pro types — Verifications
export type {
  VerificationResult,
  VerifyPayeeRequest,
  VerifyPayeeResponse,
} from './types/pro/verifications';
