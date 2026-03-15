import {Queue, Worker} from 'bullmq'
import { connection } from '../config/redis_connection.ts'
import type { GitHubWebHook } from '../types/githubWebhook.ts'
import { pool } from '../config/db_connection.ts'

function parseCommitType(message: string): string {
  const match = message.match(/^(\w+)(\(.+\))?!?:/)
  return match ? match[1] : 'chore' // default to chore if no type
}

export const webhookQueue= new Queue ('webhook',{connection})
const webhookWorker= new Worker('webhook', async job=>{
        const data:GitHubWebHook= job.data
        const commit_message=data.head_commit?.message
        const commit_type=parseCommitType(commit_message || "chore:" )
        const commit_id=data.head_commit?.id
        const added=data.head_commit?.added
        const removed=data.head_commit?.removed
        const modified= data.head_commit?.modified
        const repo_name= data.repository.full_name
        const repo_url= data.repository.html_url
        const code_pusher= data.pusher.name
        const branch=data.repository.default_branch
        let client
        try{
         client= await pool.connect()
         const newCommit= await client.query(`insert into commit_history (commit_id ,commit_message ,
                                             added ,removed ,modified,repo_name ,repo_url ,
                                             code_pusher ,branch ,commit_type ) 
                                             values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
                                             `,[commit_id ,commit_message ,
                                             added ,removed ,modified,repo_name ,repo_url ,
                                             code_pusher ,branch ,commit_type])

         
         if(newCommit.rowCount===0){
            throw new Error(`Could not put commit detail into the database`)
         }

         

        }catch(error:any){
            if (error.code === "23505") {
                console.log(`This commit already exists in our system, Thus removing this job form the queue entirely`)
               await job.remove()  
                  return
               }
         console.log(error)
         throw new Error('Could not put commit detail into the database')
        }

},{connection})

webhookWorker.on('completed', async job=>{
   const {commit_id}=job.data.pusher.name
   console.log(`${commit_id} was sucessfully stored in the database`)
})

webhookWorker.on('error', async( error)=>{
   
   console.log(`Failed to store in the database`)
   console.log(error)
})