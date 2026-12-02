export function validateCommission(platformPercent: number, userPercent: number): void {
  if (!Number.isFinite(platformPercent) || !Number.isFinite(userPercent) || platformPercent < 0 || userPercent < 0 || platformPercent > 100 || userPercent > 100 || Math.round((platformPercent + userPercent) * 100) !== 10000) {
    throw new Error('Platform and user commission percentages must total 100%');
  }
}

export function eligibleForWithdrawal(input: { accountType: string; status: string; emailVerified: boolean; availableCashMinor: number; minimumMinor: number }): boolean {
  return input.accountType !== 'guest' && input.status === 'active' && input.emailVerified && input.availableCashMinor >= input.minimumMinor;
}

export function calculateConversion(earnedCoins: number, coinRateMinorUnits: number, userPercent: number) {
  if (!Number.isSafeInteger(earnedCoins) || earnedCoins <= 0 || !Number.isSafeInteger(coinRateMinorUnits) || coinRateMinorUnits <= 0) throw new Error('Conversion values must be positive integer units');
  validateCommission(100 - userPercent, userPercent);
  const gross = earnedCoins * coinRateMinorUnits;
  const userAmount = Math.floor((gross * userPercent) / 100);
  return { grossAmountMinor: gross, platformFeeMinor: gross - userAmount, userAmountMinor: userAmount };
}
