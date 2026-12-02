import {describe,expect,it} from 'vitest';
import {ageOk} from '../src/routes/auth.js';

describe('authentication validation',()=>{
  it('accepts an adult date of birth',()=>expect(ageOk('1990-01-01')).toBe(true));
  it('rejects an underage date of birth',()=>{const d=new Date();d.setUTCFullYear(d.getUTCFullYear()-17);expect(ageOk(d.toISOString().slice(0,10))).toBe(false)});
  it('rejects a future date',()=>expect(ageOk('2099-01-01')).toBe(false));
});
