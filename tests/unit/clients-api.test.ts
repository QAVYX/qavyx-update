import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import {
  fetchIndustries,
  fetchClients,
  fetchClientBySlug,
  getClientSlug,
  FALLBACK_INDUSTRIES,
  FALLBACK_CLIENTS,
  API_BASE_URL,
} from '@/lib/blog-api';

describe('Clients & Industries API', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('generates consistent url slug for clients', () => {
    expect(getClientSlug({ id: 1, name: 'Stripe Payments', slug: 'stripe-payments' })).toBe('stripe-payments');
    expect(getClientSlug({ id: 2, name: 'Revolut Global App', slug: null })).toBe('revolut-global-app');
    expect(getClientSlug({ id: 5, name: '', slug: null })).toBe('5');
  });

  it('fetches industries from /api/industries', async () => {
    const mockIndustries = [
      { id: 1, name: 'Fintech & Web3', slug: 'fintech-web3', order: 1, is_active: true },
      { id: 2, name: 'AI & SaaS', slug: 'ai-saas', order: 2, is_active: true },
    ];

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, count: 2, data: mockIndustries }),
    });

    const res = await fetchIndustries();
    expect(globalThis.fetch).toHaveBeenCalledWith(
      `${API_BASE_URL}/industries`,
      expect.objectContaining({
        headers: expect.objectContaining({ Accept: 'application/json' }),
      })
    );
    expect(res).toHaveLength(2);
    expect(res[0]?.name).toBe('Fintech & Web3');
  });

  it('falls back to FALLBACK_INDUSTRIES when backend is unreachable', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network down'));
    const res = await fetchIndustries();
    expect(res).toEqual(FALLBACK_INDUSTRIES);
  });

  it('fetches clients with optional industry filter', async () => {
    const mockClients = [
      { id: 9, name: 'Stripe Payments', slug: 'stripe-payments', industry_id: 1, is_active: true },
    ];

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, count: 1, data: mockClients }),
    });

    const res = await fetchClients({ industry_id: 1 });
    expect(globalThis.fetch).toHaveBeenCalledWith(
      `${API_BASE_URL}/clients?industry_id=1`,
      expect.any(Object)
    );
    expect(res).toHaveLength(1);
    expect(res[0]?.name).toBe('Stripe Payments');
  });

  it('fetches single client by slug or id', async () => {
    const mockClient = {
      id: 9,
      name: 'Stripe Payments',
      slug: 'stripe-payments',
      tagline: 'High-throughput checkout architecture',
      stat_1_value: '+34%',
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, data: mockClient }),
    });

    const client = await fetchClientBySlug('stripe-payments');
    expect(globalThis.fetch).toHaveBeenCalledWith(
      `${API_BASE_URL}/clients/stripe-payments`,
      expect.any(Object)
    );
    expect(client?.name).toBe('Stripe Payments');
    expect(client?.stat_1_value).toBe('+34%');
  });

  it('resolves fallback client when slug is in FALLBACK_CLIENTS and backend fails', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network error'));
    const client = await fetchClientBySlug('stripe-payments');
    expect(client).not.toBeNull();
    expect(client?.name).toBe('Stripe Payments');
    expect(client?.industry?.name).toBe('Fintech & Web3');
  });
});
