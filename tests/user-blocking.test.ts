import { describe, expect, it } from 'vitest';
import { canBlock } from '../src/domain/moderation.js';
describe('user blocking',()=>{
  it('uses distinct user ids for a block relation',()=>expect(canBlock(1,2)).toBe(true));
  it('does not permit self-blocking',()=>expect(canBlock(2,2)).toBe(false));
});
