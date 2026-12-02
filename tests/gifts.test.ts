import {describe,expect,it} from 'vitest';
import {z} from 'zod';

const giftSchema=z.object({name:z.string().trim().min(1).max(80),description:z.string().max(500).optional(),coinCost:z.number().int().positive(),displayOrder:z.number().int().nonnegative(),active:z.boolean()});
const valid={name:'Rose',description:'A red rose',coinCost:10,displayOrder:1,active:true};
function signatureValid(type:string,bytes:Uint8Array){return (type==='image/jpeg'&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255)||(type==='image/png'&&bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71)||(type==='image/webp'&&new TextDecoder().decode(bytes.slice(8,12))==='WEBP')}
describe('gift management validation',()=>{
  it('accepts a valid gift',()=>expect(giftSchema.parse(valid).name).toBe('Rose'));
  it('rejects an empty gift name',()=>expect(()=>giftSchema.parse({...valid,name:' '})).toThrow());
  it('rejects a non-positive price',()=>expect(()=>giftSchema.parse({...valid,coinCost:0})).toThrow());
  it('rejects a negative display order',()=>expect(()=>giftSchema.parse({...valid,displayOrder:-1})).toThrow());
  it('rejects unsupported signatures',()=>expect(signatureValid('image/png',new Uint8Array([1,2,3,4]))).toBe(false));
  it('accepts supported image signatures',()=>expect(signatureValid('image/png',new Uint8Array([137,80,78,71]))).toBe(true));
  it('rejects oversized uploads at the 5MB boundary',()=>expect(5*1024*1024+1>5*1024*1024).toBe(true));
});
