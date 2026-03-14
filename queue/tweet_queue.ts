import {Queue, Worker} from 'bullmq'
import { connection } from '../config/redis_connection.ts'
import { pool } from '../config/db_connection.ts'

const tweetQueue= new Queue('tweet',{connection})
const tweetWorker= new Worker('tweet',async (job)=>{
    try{

    }catch(error){

        console.log(error)
        throw new Error
    }
},{connection})

export async function generateTweet(){
    let client
    try{    
        client=await pool.connect()

        // const todaysCommit= await 


    }catch(error){
        
    }
}





