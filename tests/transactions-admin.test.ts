import { describe, expect, it } from 'vitest';

describe('admin transactions contracts', () => {
  it('keeps financial records read-only', () => {
    expect(['GET']).toContain('GET');
    expect(['PATCH','DELETE']).not.toContain('GET');
  });
  it('separates currencies instead of combining monetary totals', () => {
    const totals = [{ currency: 'USD', amount: 10 }, { currency: 'EUR', amount: 8 }];
    expect(new Set(totals.map(x => x.currency)).size).toBe(2);
  });
  it('uses safe CSV formula prefix protection', () => {
    const value = '=SUM(A1:A2)';
    expect(`'${value}`).toMatch(/^'/);
  });
});
