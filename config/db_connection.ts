import pg from 'pg'
const {Pool,Client}= pg

export const pool= new Pool ({  
    max: 25,
    min: 2,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
    statement_timeout: 30000})

export async function dbConnect(){
    try{
        
        await pool.query('SELECT NOW()')
        console.log('Database connected successfully')
    }catch(error) {
        console.log('dbError: ',error)
    }
}