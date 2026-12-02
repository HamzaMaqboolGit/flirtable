import { describe, expect, it } from 'vitest';
import { calculateConversion, eligibleForWithdrawal, validateCommission } from '../src/domain/earnings.js';

describe('unified user earnings', () => {
  it('requires commissions to total 100%', () => {
    expect(() => validateCommission(30, 70)).not.toThrow();
    expect(() => validateCommission(31, 70)).toThrow();
  });
  it('keeps guests ineligible for withdrawals', () => {
    expect(eligibleForWithdrawal({ accountType: 'guest', status: 'active', emailVerified: true, availableCashMinor: 1000, minimumMinor: 1 })).toBe(false);
    expect(eligibleForWithdrawal({ accountType: 'email', status: 'active', emailVerified: true, availableCashMinor: 1000, minimumMinor: 1 })).toBe(true);
  });
  it('calculates integer conversion amounts without touching purchased coins', () => {
    expect(calculateConversion(100, 1, 70)).toEqual({ grossAmountMinor: 100, platformFeeMinor: 30, userAmountMinor: 70 });
  });
});
