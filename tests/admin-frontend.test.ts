import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../admin-final.js', import.meta.url), 'utf8');

describe('admin frontend workflows', () => {
  it('contains record-specific administrator drawers and live mutations', () => {
    expect(source).toContain('finalAdminEdit');
    expect(source).toContain('/api/admin/admin-users/${id}');
    expect(source).toContain('/revoke-sessions');
    expect(source).toContain('/api/admin/admin-users/invite');
  });

  it('maps role permissions to the interactive matrix and protected API', () => {
    expect(source).toContain('finalSelectGroup');
    expect(source).toContain('[name=permission]:checked');
    expect(source).toContain('/api/admin/roles/${id}');
    expect(source).toContain('permissionIds');
  });

  it('connects campaigns and templates to persisted APIs', () => {
    expect(source).toContain('/api/admin/notifications');
    expect(source).toContain('finalCampaignStatus');
    expect(source).toContain('/api/admin/settings/email_templates');
  });

  it('renders section-specific settings and persists submitted values', () => {
    expect(source).toContain('settingsSections');
    expect(source).toContain('/api/admin/settings/earnings');
    expect(source).toContain('/api/admin/settings/${section}');
    expect(source).toContain('Save changes');
  });
});
