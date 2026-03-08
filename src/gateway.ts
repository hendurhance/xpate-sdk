import { HttpClient } from './client';
import { OrdersResource } from './resources/orders';
import { CardsResource } from './resources/cards';
import { TransactionsResource } from './resources/transactions';
import { RefundsResource } from './resources/refunds';
import { PaymentLinksResource } from './resources/payment-links';
import { CurrenciesResource } from './resources/currencies';

const API_BASE_URL = 'https://api.gateway.xpate.com';
const TOKEN_BASE_URL = 'https://tokens.gateway.xpate.com';

export interface XpateGatewayOptions {
  apiKey: string;
  /** Override the API base URL (e.g. for testing). */
  apiBaseUrl?: string;
  /** Override the tokenization base URL (e.g. for testing). */
  tokenBaseUrl?: string;
  /** Request timeout in milliseconds (default: 30000). */
  timeout?: number;
}

export class XpateGateway {
  public readonly orders: OrdersResource;
  public readonly cards: CardsResource;
  public readonly transactions: TransactionsResource;
  public readonly refunds: RefundsResource;
  public readonly paymentLinks: PaymentLinksResource;
  public readonly currencies: CurrenciesResource;

  constructor(options: XpateGatewayOptions) {
    const authHeader = 'Basic ' + btoa(options.apiKey + ':');

    const apiClient = new HttpClient({
      baseUrl: options.apiBaseUrl ?? API_BASE_URL,
      headers: { Authorization: authHeader },
      timeout: options.timeout,
    });

    const tokenClient = new HttpClient({
      baseUrl: options.tokenBaseUrl ?? TOKEN_BASE_URL,
      headers: { Authorization: authHeader },
      timeout: options.timeout,
    });

    this.orders = new OrdersResource(apiClient);
    this.cards = new CardsResource(tokenClient);
    this.transactions = new TransactionsResource(apiClient, tokenClient);
    this.refunds = new RefundsResource(apiClient);
    this.paymentLinks = new PaymentLinksResource(apiClient);
    this.currencies = new CurrenciesResource(apiClient);
  }
}
