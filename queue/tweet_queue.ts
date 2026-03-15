import {Queue, Worker} from 'bullmq'
import { connection } from '../config/redis_connection.ts'
import { pool } from '../config/db_connection.ts'
import { compiledGraph } from '../agents/twitterpostgen.ts'
import { screenShotCard } from '../browser/pupetter_screenshot.ts'
import { postTweet } from '../twitter/twitter_client.ts'

const tweetQueue= new Queue('tweet',{connection})
const tweetWorker= new Worker('tweet',async (job)=>{
    try{
        const repo_url= job.data[0].repo_url
        const repo_name=job.data[0].repo_name


        const answer= await compiledGraph.invoke({commit_history:job.data})

        const {htmlCard,twitterHeading}=answer

        console.log("htmlcard",htmlCard,'twitterHeading',twitterHeading)
        
        twitterHeading?.concat(`\n Repo: ${repo_name} \n Github: ${repo_url}  `)
        if(!htmlCard || !twitterHeading) throw new Error

        const screenshot= await screenShotCard(htmlCard)

        console.log('screenshot',screenshot)

        const tweetid= await postTweet(screenshot,twitterHeading)

        console.log('tweetid',tweetid)


    }catch(error){

        console.log(error)
        throw new Error
    }
},{connection})

export async function generateTweet(){
    let client
    try{    
        client=await pool.connect()

        const lastPostDate= await client.query(`select posted_at from generated_tweets
                                                order by posted_at desc
                                                limit 1        `)

       const lastPostTime = lastPostDate.rows[0]?.posted_at ?? new Date(0)

        const todaysCommit= await client.query(`select * from commit_history
                                                where commit_timestamp > $1
                                                order by commit_timestamp
                                                desc`,[lastPostTime])

        if(todaysCommit.rowCount===0) return
        
            console.log(todaysCommit.rows)
        tweetQueue.add(`${todaysCommit.rows[0].commit_id}`,todaysCommit.rows)

    }catch(error){
        
    }
}





