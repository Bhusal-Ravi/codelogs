import express from 'express'
import type { GitHubWebHook } from '../types/githubWebhook.ts'
import { webhookQueue } from '../queue/webhook_queue.ts'
const router = express.Router()



router.post('/webhook', async (req,res)=>{
    try{
        const data:GitHubWebHook=req.body
        if(!data){
          return  res.status(403).json("No data provided")
        }
        
       webhookQueue.add('webhook_data',data, { removeOnComplete: true, removeOnFail: 100,
    attempts: 3,
    backoff: {
      type: 'fixed',
      delay: 1000,
    }, })

        return res.status(200).json("All required data obtained")
      
    }catch(error){
        console.log(error)
    }
})


export default router
