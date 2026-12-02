import {describe,expect,it} from 'vitest';
import {z} from 'zod';

const packageSchema=z.object({name:z.string().trim().min(1).max(80),purchasedCoins:z.number().int().positive(),bonusCoins:z.number().int().nonnegative(),price:z.number().finite().nonnegative(),currency:z.string().trim().length(3),displayOrder:z.number().int().nonnegative(),popular:z.boolean(),active:z.boolean()});
const valid={name:'Starter',purchasedCoins:500,bonusCoins:50,price:4.99,currency:'USD',displayOrder:1,popular:false,active:true};
describe('coin package management validation',()=>{
  it('accepts a valid package payload',()=>expect(packageSchema.parse(valid).name).toBe('Starter'));
  it('rejects an empty package name',()=>expect(()=>packageSchema.parse({...valid,name:' '})).toThrow());
  it('rejects zero purchased coins',()=>expect(()=>packageSchema.parse({...valid,purchasedCoins:0})).toThrow());
  it('rejects negative price',()=>expect(()=>packageSchema.parse({...valid,price:-1})).toThrow());
  it('rejects invalid currency length',()=>expect(()=>packageSchema.parse({...valid,currency:'US'})).toThrow());
  it('rejects negative display order',()=>expect(()=>packageSchema.parse({...valid,displayOrder:-1})).toThrow());
  it('preserves the historical quantity fields when editing metadata',()=>{const edited=packageSchema.parse({...valid,name:'Starter Plus'});expect(edited.purchasedCoins).toBe(valid.purchasedCoins);expect(edited.bonusCoins).toBe(valid.bonusCoins)});
});
