import 'dotenv/config';
import mysql from 'mysql2/promise';

if (process.env.DEMO_MODE !== 'true') {
  console.error('Refusing to seed: set DEMO_MODE=true explicitly.');
  process.exit(1);
}
const c=await mysql.createConnection({host:process.env.DB_HOST,port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER,password:process.env.DB_PASSWORD,database:process.env.DB_NAME});
await c.beginTransaction();
await c.execute("INSERT INTO gifts(name,coin_cost,active) VALUES ('Rose',10,TRUE),('Diamond',100,TRUE),('Gift box',250,TRUE),('Sparkle',50,TRUE) ON DUPLICATE KEY UPDATE coin_cost=VALUES(coin_cost)");
await c.commit();await c.end();console.log('Optional demo seed completed.');
