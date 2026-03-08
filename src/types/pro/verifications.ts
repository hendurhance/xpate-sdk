export type VerificationResult = 'MATCH' | 'NO_MATCH' | 'CLOSE_MATCH' | 'CANNOT_VERIFY';

export interface VerifyPayeeRequest {
  accountNumber: string;
  accountHolderName: string;
}

export interface VerifyPayeeResponse {
  tokenId: string;
  suggestedName?: string;
  result: VerificationResult;
}
