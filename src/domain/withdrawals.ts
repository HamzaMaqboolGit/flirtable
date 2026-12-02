export const withdrawalTransitions: Record<string, string[]> = {
  pending: ['under_review', 'rejected'],
  under_review: ['approved', 'rejected', 'cancelled'],
  reserved: ['approved', 'rejected'],
  approved: ['processing', 'rejected'],
  processing: ['failed']
};

export function canTransitionWithdrawal(from: string, to: string): boolean {
  return withdrawalTransitions[from]?.includes(to) ?? false;
}

export function netPayout(amount: number, fee: number): number {
  if (!Number.isInteger(amount) || !Number.isInteger(fee) || amount < 0 || fee < 0 || fee > amount) throw new Error('Invalid monetary minor units');
  return amount - fee;
}
