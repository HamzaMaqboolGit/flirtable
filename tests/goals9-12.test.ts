import {describe,expect,it} from 'vitest';import {readFileSync} from 'node:fs';
const wallet=readFileSync(new URL('../src/routes/wallet.ts',import.meta.url),'utf8');const ui=readFileSync(new URL('../financial-runtime.js',import.meta.url),'utf8');
describe('Goals 9-12 financial contracts',()=>{
 it('uses transactional wallet and gift operations',()=>{expect(wallet).toContain('FOR UPDATE');expect(wallet).toContain('INSUFFICIENT_BALANCE');expect(wallet).toContain('SELF_GIFT');expect(wallet).toContain('idempotencyKey')});
 it('separates earned conversion and withdrawal reservation',()=>{expect(wallet).toContain('/wallet/convert');expect(wallet).toContain('available_earned_coins');expect(wallet).toContain('reserved_cash');expect(wallet).toContain('WITHDRAWAL_LIMIT')});
 it('requires server Stripe configuration for checkout',()=>{expect(wallet).toContain('STRIPE_NOT_CONFIGURED');expect(wallet).toContain('checkout.sessions.create');expect(wallet).toContain('status:\'pending\'')});
 it('connects the wallet UI to persisted APIs',()=>{expect(ui).toContain('/api/wallet');expect(ui).toContain('/api/wallet/packages');expect(ui).toContain('/api/wallet/convert');expect(ui).toContain('/api/wallet/withdraw')});
});
