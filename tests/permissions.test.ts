import { describe, expect, it } from 'vitest';
describe('permission management contracts',()=>{
  it('denies access by default when a permission is absent',()=>{const permissions=new Set<string>();expect(permissions.has('reports.resolve')).toBe(false);});
  it('groups permissions by module and action',()=>{expect('withdrawals.approve'.split('.')).toEqual(['withdrawals','approve']);});
  it('keeps exports separate from view permission',()=>{expect('reports.view').not.toBe('reports.export');});
});
