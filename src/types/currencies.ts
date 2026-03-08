export interface PaymentMethodCurrencies {
  currencies: string | string[];
}

export interface SupportedCurrenciesResponse {
  payment_methods: Record<string, PaymentMethodCurrencies>;
}
