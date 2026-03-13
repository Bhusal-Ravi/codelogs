import express from 'express'
import gitwebhookRoute from './routes/github_webhook'
import cors from 'cors'
import './queue/webhook_queue'
import { dbConnect } from './config/db_connection'



const app = express()
const corsOptions = {
    origin: true, 
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204,
};
//check db connection
 dbConnect()
 



app.listen(3000,()=>{
    console.log("Server started on port 3000")
})



app.use(cors(corsOptions));
app.use(express.json())
app.use('/api',gitwebhookRoute)

app.get('/',async(req,res)=>{
    res.json("Server Healthy")
})