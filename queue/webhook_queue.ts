import {Queue, Worker} from 'bullmq'
import { connection } from '../config/redis_connection'



export const webhookQueue= new Queue ('webhook',{connection})
const webhookWorker= new Worker('webhook', async job=>{
       
},{connection})


webhookWorker.on('error', async error=>{
   console.log(error)
})