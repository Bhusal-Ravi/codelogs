import express from 'express'
import cron from 'node-cron';
import gitwebhookRoute from './routes/github_webhook'
import cors from 'cors'
import './queue/webhook_queue'
import { dbConnect } from './config/db_connection'
import { generateTweet } from './queue/tweet_queue';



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

cron.schedule('0 */5 * * *', ()=>{
    console.log('5 HOUR cron activated')
    generateTweet()
})


app.use(cors(corsOptions));
app.use(express.json())
app.use('/api',gitwebhookRoute)

app.get('/',async(req,res)=>{
    res.json("Server Healthy")
})