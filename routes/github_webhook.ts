import express from 'express'

const router = express.Router()



router.post('/webhook', async (req,res)=>{
    try{
        const data=req.body
        if(!data){
            res.status(403).json("No data provided")
        }
        console.log(data)
      
    }catch(error){
        console.log(error)
    }
})


export default router
