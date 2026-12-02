import 'dotenv/config'; import mysql from 'mysql2/promise';
const required=['DB_HOST','DB_USER','DB_NAME']; const missing=required.filter(k=>!process.env[k]);
if(missing.length){console.error(`Database setup required. Missing: ${missing.join(', ')}`);process.exit(2)}
const c=await mysql.createConnection({host:process.env.DB_HOST,port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER,password:process.env.DB_PASSWORD,database:process.env.DB_NAME}); const [r]=await c.query('SELECT 1 AS ok'); console.log('MySQL connection OK',r); await c.end();
