export type PaymentMethod = 'apple-pay' | 'credit-card' | 'google-pay';

export type OrderStatus =
  | 'new'
  | 'processing'
  | 'error'
  | 'completed'
  | 'cancelled'
  | 'expired'
  | 'see-transactions';

export type TransactionStatus =
  | 'new'
  | 'pending'
  | 'processing'
  | 'accepted'
  | 'cancelled'
  | 'error'
  | 'expired'
  | 'refunded';

export type CaptureMode = 'manual' | 'delayed';

export type AddressType = 'billing' | 'customer' | 'delivery';

export type CreditDebit = 'credit' | 'debit';

export type Balance = 'internal' | 'external' | 'test';

export type Gender = 'male' | 'female';

export type Locale =
  | 'en'
  | 'en-GB'
  | 'de-DE'
  | 'nl-NL'
  | 'nl-BE'
  | 'fr-BE'
  | 'sv-SE'
  | 'no-NO'
  | 'da-DK'
  | 'it-IT'
  | 'pl-PL'
  | 'es-ES'
  | 'fr-FR';
