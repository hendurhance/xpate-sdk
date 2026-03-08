export interface CreateVaultTokenRequest {
  pan: string;
  expiry: string;
  setup_token: string;
  name?: string;
}

export interface VaultTokenResponse {
  vault_token: string;
  truncated_pan: string;
  brand: string;
  brands: string[];
}
