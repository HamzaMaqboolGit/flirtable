import 'dotenv/config';
import dns from 'node:dns/promises';
import net from 'node:net';
import mysql from 'mysql2/promise';
const host=process.env.DB_HOST,port=Number(process.env.DB_PORT||3306),user=process.env.DB_USER,database=process.env.DB_NAME;
if(!host||!user||!database){console.error(`Database setup required. Missing: ${[['DB_HOST',host],['DB_USER',user],['DB_NAME',database]].filter(([,v])=>!v).map(([k])=>k).join(', ')}`);process.exit(2)}
console.log(`Runtime database target: ${user}@${host}:${port}/${database}`);
try{console.log('DNS:',await dns.lookup(host));}catch(e:any){console.error('DNS failed:',e.code||'unknown');process.exit(3)}
await new Promise<void>((resolve,reject)=>{const s=net.createConnection({host,port});s.once('connect',()=>{s.end();resolve()});s.once('error',reject);s.setTimeout(5000,()=>{s.destroy();reject(new Error('TCP_TIMEOUT'))})}).then(()=>console.log('TCP connectivity: OK')).catch(e=>{console.error('TCP connectivity failed:',e.message);process.exit(4)});
try{const c=await mysql.createConnection({host,port,user,password:process.env.DB_PASSWORD,database,ssl:process.env.DB_SSL==='true'?{}:undefined});const [rows]=await c.query('SELECT 1 AS ok');console.log('MySQL authentication: OK',rows);const [tables]:any=await c.query("SELECT COUNT(*) AS count FROM information_schema.tables WHERE table_schema=?",[database]);console.log('Database permissions/table access: OK',tables);await c.end();}catch(e:any){console.error('MySQL authentication/query failed:',e.code||e.message);process.exit(5)}
