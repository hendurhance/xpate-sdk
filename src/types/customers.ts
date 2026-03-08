import type { AddressType, Gender, Locale } from './common';

export interface AdditionalAddress {
  address_type?: AddressType;
  address?: string;
  postal_code?: string;
  housenumber?: string;
  country?: string;
}

export interface Customer {
  merchant_customer_id: string;
  email_address: string;
  first_name: string;
  last_name: string;
  address_type: 'billing';
  address: string;
  postal_code: string;
  housenumber?: string;
  country: string;
  locale?: Locale | string;
  phone_numbers: string[];
  ip_address: string;
  gender?: Gender;
  birthdate?: string;
  additional_addresses?: AdditionalAddress[];
}
