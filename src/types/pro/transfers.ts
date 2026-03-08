export type TransferType = 'bank' | 'crypto' | 'fx' | 'internal';

export type TransferNetwork = 'sepa' | 'swift' | 'faster-payments';

export type TransferDirection = 'outgoing-transfer' | 'incoming-transfer';

export type TransferStatus = 'pending' | 'completed' | 'cancelled';

export interface BeneficiaryAddress {
  country: string;
  city: string;
  street: string;
  postalCode?: string;
  region?: string;
}

export interface Beneficiary {
  type: 'individual';
  accountNumber: string;
  accountHolderName: string;
  address: BeneficiaryAddress;
  firstName: string;
  lastName: string;
}

export interface Transfer {
  transferId: string;
  merchantId: string;
  accountId: string;
  clientReference: string;
  transferType: TransferType;
  network: TransferNetwork;
  direction: TransferDirection;
  amount: string;
  feeAmount: string;
  currency: string;
  description?: string;
  endToEndReference?: string;
  status: TransferStatus;
  beneficiary: Beneficiary;
  creationDate: string;
  completionDate?: string;
}

export interface CreateTransferBeneficiary {
  tokenId?: string;
}

export interface CreateTransferRequest {
  clientReference: string;
  amount: string;
  currency: string;
  network: TransferNetwork;
  endToEndReference?: string;
  description?: string;
  beneficiary: CreateTransferBeneficiary;
}

export interface CreateTransferResponse {
  transferId: string;
  clientReference: string;
  creationDate?: string;
}

export interface ListTransfersParams {
  dateFrom: string;
  dateTo: string;
  status?: TransferStatus;
  clientReference?: string;
  cursor?: string;
  limit?: number;
}

export interface ListTransfersResponse {
  data: {
    transfers: Transfer[];
    nextCursor?: string;
  };
}
