import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CardsResource } from '../../src/resources/cards';
import type { HttpClient } from '../../src/client';

function createMockClient() {
  return {
    get: vi.fn(),
    post: vi.fn(),
  } as unknown as HttpClient;
}

describe('CardsResource', () => {
  let client: ReturnType<typeof createMockClient>;
  let cards: CardsResource;

  beforeEach(() => {
    client = createMockClient();
    cards = new CardsResource(client);
  });

  it('creates a vault token', async () => {
    const tokenResponse = {
      vault_token: 'vault-123',
      truncated_pan: '4111********1111',
      brand: 'visa',
      brands: ['visa'],
    };
    (client.post as ReturnType<typeof vi.fn>).mockResolvedValue(tokenResponse);

    const result = await cards.createVaultToken({
      pan: '4111111111111111',
      expiry: '012030',
      setup_token: 'setup-abc',
      name: 'John Doe',
    });

    expect(result).toEqual(tokenResponse);
    expect(client.post).toHaveBeenCalledWith('/v1/cards/', {
      pan: '4111111111111111',
      expiry: '012030',
      setup_token: 'setup-abc',
      name: 'John Doe',
    });
  });
});
