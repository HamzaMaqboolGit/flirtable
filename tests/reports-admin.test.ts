import { describe, expect, it } from 'vitest';
import { canTransitionReport } from '../src/domain/moderation.js';
describe('reports administration',()=>{
  it('allows review and resolution transitions',()=>{expect(canTransitionReport('open','under_review')).toBe(true);expect(canTransitionReport('under_review','resolved')).toBe(true);});
  it('rejects duplicate resolution',()=>{expect(canTransitionReport('resolved','resolved')).toBe(false);});
  it('supports authorized reopening only through a valid transition',()=>{expect(canTransitionReport('resolved','open')).toBe(true);expect(canTransitionReport('pending','open')).toBe(false);});
});
