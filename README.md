# xpate SDK for TypeScript

A fully-typed TypeScript SDK for the [xpate](https://developer.xpate.com) payment platform, covering both the **Payment Gateway API** and **xpate Pro API**.

- **Zero runtime dependencies** — uses Node 18+ built-in `fetch`
- **Dual format** — ESM + CommonJS with full `.d.ts` type declarations
- **Two API clients** — `XpateGateway` (Payment Gateway) and `XpatePro` (xpate Pro)
- **Typed errors** — every HTTP status code maps to a specific exception class
- **Strict types** — all request/response shapes match the xpate API specification

## Installation

```bash
npm install xpate-sdk
```

Requires **Node.js 18+**.

---

## Payment Gateway API

### Setup

```typescript
import { XpateGateway } from 'xpate-sdk';

const gateway = new XpateGateway({ apiKey: 'your-api-key' });
```

### Create an Order (Hosted Payment Page)

```typescript
const order = await gateway.orders.create({
  merchant_order_id: 'order-1234',
  currency: 'EUR',
  amount: 2500,
  description: 'Order #1234',
  return_url: 'https://yoursite.com/return',
  webhook_url: 'https://yoursite.com/webhooks/xpate',
  customer: {
    merchant_customer_id: 'cust-001',
    email_address: 'john@example.com',
    first_name: 'John',
    last_name: 'Doe',
    address_type: 'billing',
    address: '100 Main St',
    postal_code: '10001',
    country: 'NL',
    phone_numbers: ['+31612345678'],
    ip_address: '192.168.1.1',
  },
});

// First transaction will have a payment_url for redirect flows
const paymentUrl = order.transactions?.[0]?.payment_url;
```

### Host-to-Host with Card Tokenization

```typescript
// 1. Create an order with manual capture
const order = await gateway.orders.create({
  merchant_order_id: 'h2h-001',
  currency: 'EUR',
  amount: 5000,
  description: 'H2H Order',
  capture_mode: 'manual',
  customer: {
    merchant_customer_id: 'cust-002',
    email_address: 'jane@example.com',
    first_name: 'Jane',
    last_name: 'Doe',
    address_type: 'billing',
    address: '200 Oak Ave',
    postal_code: '20002',
    country: 'GB',
    phone_numbers: ['+447123456789'],
    ip_address: '10.0.0.1',
  },
});

// 2. Tokenize the card (sent to tokenization endpoint, PCI-safe)
const vault = await gateway.cards.createVaultToken({
  pan: '4111111111111111',
  expiry: '012026',
  setup_token: order.transactions![0].payment_method_details?.setup_token!,
});

// 3. Authenticate (triggers 3DS if needed)
const authResult = await gateway.transactions.authenticate(
  order.id,
  order.transactions![0].id,
  { vault_token: vault.vault_token, cvc: '123' },
);

if ('redirect_url' in authResult) {
  // Redirect the customer to complete 3DS
  console.log(authResult.redirect_url);
} else {
  // 3DS not required — order is authorized, capture when ready
  console.log(authResult.status);
}

// 4. Capture
const capture = await gateway.transactions.captureFull(order.id, order.transactions![0].id);
```

### Voids

```typescript
// Void the full authorized amount
const voidResult = await gateway.transactions.voidFull('order-id', 'transaction-id');

// Void a partial amount
const partialVoid = await gateway.transactions.voidPartial('order-id', 'transaction-id', {
  amount: 1000,
  description: 'Partial void',
});
```

### Refunds

```typescript
// Full refund (empty body)
const refund = await gateway.refunds.create('order-id', {});

// Partial refund with line items
await gateway.refunds.create('order-id', {
  amount: 1000,
  description: 'Partial refund',
  order_lines: [
    { merchant_order_line_id: 'line-1', quantity: 1 },
  ],
});

// List refunds for an order
const refunds = await gateway.refunds.list('order-id');
```

### Payment Links

```typescript
const link = await gateway.paymentLinks.create({
  merchant_order_id: 'pl-42',
  amount: 3000,
  currency: 'EUR',
  description: 'Invoice #42',
});

console.log(link.payment_url); // Share with customer

// Retrieve a payment link
const existing = await gateway.paymentLinks.get(link.id);
```

### Supported Currencies

```typescript
const currencies = await gateway.currencies.list();
// currencies.payment_methods['credit-card'].currencies => ['EUR', 'GBP', ...]
```

### Webhooks

```typescript
import { parseWebhookEvent } from 'xpate-sdk';

// In your webhook handler (e.g. Express)
app.post('/webhooks/xpate', async (req, res) => {
  const event = parseWebhookEvent(req.body);
  // event.event === 'status_changed'
  // event.order_id, event.project_id

  const order = await gateway.orders.get(event.order_id);
  console.log(order.status);

  res.sendStatus(200);
});
```

---

## xpate Pro API

### Setup

```typescript
import { XpatePro } from 'xpate-sdk';

const pro = new XpatePro({ bearerToken: 'your-bearer-token' });
```

### Accounts

```typescript
// List all accounts (returns Account[] with id, merchantId, currency, balances)
const accounts = await pro.accounts.list();

// Get a single account
const account = await pro.accounts.get('account-id');
console.log(account.balances.available);

// List deposit instructions for receiving funds
const depositInfos = await pro.accounts.listDepositInfos('account-id');
// Each DepositInfo has: accountId, bank (name, bic, address), account (network, accountNumber)
```

### Transfers

```typescript
// Create a transfer (beneficiary referenced by tokenId from payee verification)
const result = await pro.transfers.create('account-id', {
  clientReference: 'INV-001',
  amount: '10000',
  currency: 'EUR',
  network: 'sepa',
  beneficiary: { tokenId: 'tok-abc-123' },
});
console.log(result.transferId); // returns { transferId, clientReference, creationDate? }

// List transfers
const transfers = await pro.transfers.list('account-id', {
  dateFrom: '2024-01-01',
  dateTo: '2024-01-31',
});
// transfers.data.transfers, transfers.data.nextCursor

// Get a single transfer
const detail = await pro.transfers.get('account-id', 'transfer-id');
```

### Reports

```typescript
// Trigger a report (flat request — not nested)
const { reportId } = await pro.reports.trigger({
  reportType: 'account-statement',
  dateFrom: '2024-01-01',
  dateTo: '2024-01-31',
  currency: 'EUR',
});

// Check status
const report = await pro.reports.get(reportId);

// List reports
const reports = await pro.reports.list({
  dateFrom: '2024-01-01',
  dateTo: '2024-12-31',
  currency: 'EUR',
});

// Download when ready
const downloadUrl = await pro.reports.getDownloadUrl(reportId);
```

### Payee Verification (Confirmation of Payee)

```typescript
const verification = await pro.verifications.verifyPayee({
  accountNumber: 'GB29NWBK60161331926819',
  accountHolderName: 'John Smith',
});

console.log(verification.result);        // 'MATCH' | 'NO_MATCH' | 'CLOSE_MATCH' | 'CANNOT_VERIFY'
console.log(verification.tokenId);       // Use this tokenId when creating transfers
console.log(verification.suggestedName); // Suggested name if CLOSE_MATCH
```

---

## Error Handling

All API errors throw typed exceptions:

```typescript
import {
  XpateError,
  XpateValidationError,
  XpateAuthenticationError,
  XpateNotFoundError,
  XpateTimeoutError,
} from 'xpate-sdk';

try {
  await gateway.orders.get('nonexistent');
} catch (err) {
  if (err instanceof XpateTimeoutError) {
    console.log('Request timed out');
  } else if (err instanceof XpateNotFoundError) {
    console.log('Order not found:', err.status); // 404
  } else if (err instanceof XpateValidationError) {
    console.log('Bad request:', err.response);
  } else if (err instanceof XpateError) {
    console.log('API error:', err.status, err.message);
  }
}
```

| Exception | HTTP Status |
|---|---|
| `XpateValidationError` | 400 |
| `XpateAuthenticationError` | 401 |
| `XpateAuthorizationError` | 403 |
| `XpateNotFoundError` | 404 |
| `XpateConflictError` | 409 |
| `XpateTimeoutError` | Request timeout |
| `XpateError` | All other errors |

---

## Configuration

### Gateway Options

```typescript
const gateway = new XpateGateway({
  apiKey: 'your-api-key',         // Required — Basic Auth
  apiBaseUrl: 'https://...',      // Override API base URL (default: https://api.gateway.xpate.com)
  tokenBaseUrl: 'https://...',    // Override tokenization base URL (default: https://tokens.gateway.xpate.com)
  timeout: 60_000,                // Request timeout in ms (default: 30000)
});
```

### Pro Options

```typescript
const pro = new XpatePro({
  bearerToken: 'your-token',     // Required — Bearer token
  baseUrl: 'https://...',        // Override base URL (default: https://api.xpate.com)
  timeout: 60_000,               // Request timeout in ms (default: 30000)
});
```

---

## Architecture

```
XpateGateway (Basic Auth)
├── orders          POST /v1/orders/, GET /v1/orders/{id}
├── cards           POST /v1/cards/ (tokenization endpoint)
├── transactions    authenticate, voidFull, voidPartial, captureFull, capturePartial
├── refunds         POST /v1/orders/{id}/refunds, GET /v1/orders/{id}/refunds
├── paymentLinks    POST /v1/paymentlinks, GET /v1/paymentlinks/{id}
└── currencies      GET /v1/merchants/self/projects/self/currencies

XpatePro (Bearer Token)
├── accounts        list, get, listDepositInfos
├── transfers       create, list, get
├── reports         trigger, list, get, getDownloadUrl
└── verifications   verifyPayee
```

---

## Development

```bash
npm install          # Install dependencies
npm run build        # Build ESM + CJS + .d.ts
npm run test         # Run tests
npm run typecheck    # Type-check without emitting
```

## License

MIT
