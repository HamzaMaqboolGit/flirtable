import { describe, expect, it } from 'vitest';
import { canTransitionWithdrawal, netPayout } from '../src/domain/withdrawals.js';

describe('admin withdrawals contracts', () => {
  it('allows review then approval but never duplicate approval', () => {
    expect(canTransitionWithdrawal('pending', 'under_review')).toBe(true);
    expect(canTransitionWithdrawal('under_review', 'approved')).toBe(true);
    expect(canTransitionWithdrawal('approved', 'approved')).toBe(false);
  });
  it('requires a valid transition to processing', () => {
    expect(canTransitionWithdrawal('approved', 'processing')).toBe(true);
    expect(canTransitionWithdrawal('pending', 'processing')).toBe(false);
  });
  it('calculates net payout using integer minor units', () => {
    expect(netPayout(10000, 250)).toBe(9750);
    expect(() => netPayout(100, 101)).toThrow();
  });
});
