import { describe, expect, it } from 'vitest';
import { canBlock } from '../src/domain/moderation.js';
describe('moderation safety',()=>{
  it('prevents self blocking',()=>expect(canBlock(7,7)).toBe(false));
  it('accepts distinct positive users',()=>expect(canBlock(7,8)).toBe(true));
  it('rejects invalid identifiers',()=>expect(canBlock(0,8)).toBe(false));
});
