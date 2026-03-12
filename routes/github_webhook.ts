import express from 'express'
import { GitHubWebHook } from '../types/githubWebhook'
const router = express.Router()



router.post('/webhook', async (req,res)=>{
    try{
        const data:GitHubWebHook=req.body
        if(!data){
          return  res.status(403).json("No data provided")
        }
        
        

        return res.status(200).json("All required data obtainedd")
      
    }catch(error){
        console.log(error)
    }
})


export default router
