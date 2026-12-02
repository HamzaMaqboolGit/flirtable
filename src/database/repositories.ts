import {dbQuery} from './pool.js';

export type Page={page:number;pageSize:number;offset:number};
export function pageOf(input:Record<string,unknown>):Page{const page=Math.max(1,Number(input.page)||1);const pageSize=Math.min(100,Math.max(1,Number(input.pageSize)||25));return {page,pageSize,offset:(page-1)*pageSize}}
export async function listUsers(page:Page,q=''){const like=`%${q}%`;const rows=await dbQuery<any[]>('SELECT u.id,u.email,u.role,u.status,u.created_at,p.display_name,p.gender FROM users u LEFT JOIN profiles p ON p.user_id=u.id WHERE u.email LIKE ? OR p.display_name LIKE ? ORDER BY u.created_at DESC LIMIT ? OFFSET ?',[like,like,page.pageSize,page.offset]);return rows}
export async function listCreators(page:Page){return dbQuery<any[]>('SELECT u.id,u.email,u.status,p.display_name,c.verification_status,c.call_rate_coins,c.pending_earnings,c.available_earnings,c.total_withdrawn,c.commission_percent FROM users u JOIN profiles p ON p.user_id=u.id JOIN creator_profiles c ON c.user_id=u.id WHERE u.role=\'creator\' ORDER BY u.created_at DESC LIMIT ? OFFSET ?',[page.pageSize,page.offset])}
export async function listPackages(page:Page){return dbQuery<any[]>('SELECT id,name,purchased_coins,bonus_coins,price,currency,popular,active,display_order FROM coin_packages ORDER BY display_order,id LIMIT ? OFFSET ?',[page.pageSize,page.offset])}
export async function listGifts(page:Page){return dbQuery<any[]>('SELECT id,name,coin_cost,asset_url,active FROM gifts ORDER BY id DESC LIMIT ? OFFSET ?',[page.pageSize,page.offset])}
export async function listReports(page:Page){return dbQuery<any[]>('SELECT id,reporter_id,reported_user_id,reason,status,created_at FROM reports ORDER BY created_at DESC LIMIT ? OFFSET ?',[page.pageSize,page.offset])}
export async function listAuditLogs(page:Page){return dbQuery<any[]>('SELECT id,admin_user_id,action,target_type,target_id,created_at FROM admin_audit_logs ORDER BY created_at DESC LIMIT ? OFFSET ?',[page.pageSize,page.offset])}
export async function getSettings(){return dbQuery<any[]>('SELECT setting_key,setting_value,updated_at FROM platform_settings ORDER BY setting_key')}
