export interface AccountBalances {
  total: string;
  available: string;
}

export interface Account {
  id: string;
  merchantId: string;
  currency: string;
  balances: AccountBalances;
}

export interface BankAddress {
  country: string;
  city?: string;
  address?: string;
  postalCode?: string;
  stateOrProvince?: string;
}

export interface IntermediaryBank {
  name: string;
  bic: string;
}

export interface Bank {
  name?: string;
  bic?: string;
  branch?: string;
  address: BankAddress;
  intermediaryBank?: IntermediaryBank;
}

export interface DepositAccount {
  accountHolderName?: string;
  currency: string;
  network: 'faster-payments' | 'sepa' | 'swift';
  accountNumber: string;
  sortCode?: string;
}

export interface DepositInfo {
  accountId: string;
  bank: Bank;
  account: DepositAccount;
}
