import mysql from 'mysql2/promise';
export const pool=mysql.createPool({host:process.env.DB_HOST,port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER,password:process.env.DB_PASSWORD,database:process.env.DB_NAME,connectionLimit:Number(process.env.DB_CONNECTION_LIMIT||5),ssl:process.env.DB_SSL==='true'?{}:undefined});
export async function query<T=unknown>(sql:string,params:any[]=[]){const [rows]=await pool.execute(sql,params);return rows as T;}
