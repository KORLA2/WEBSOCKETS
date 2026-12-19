import { Pool} from 'pg';
import dotenv from "dotenv"
dotenv.config();

export const pool=new Pool({
    connectionString:process.env.DATABASE_URL,
    max:10,
    idleTimeoutMillis:30000,
    connectionTimeoutMillis:2000
})


export const connectDB=async()=>{
    try{
     
       await pool.query('SELECT 1')
        console.log('Database connected successfully');
    }
    catch(err){
        throw err;
    }
}
