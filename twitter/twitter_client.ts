import { TwitterApi } from "twitter-api-v2"
import dotenv from 'dotenv'
dotenv.config()




const twitterClient = new TwitterApi({
  appKey:       process.env.CONSUMER_KEY!,
  appSecret:    process.env.CONSUMER_KEY_SECRET!,
  accessToken:  process.env.ACCESS_TOKEN!,
  accessSecret: process.env.ACCESS_TOKEN_SECRET!,
})

 const rwClient = twitterClient.readWrite

 export async function postTweet(screenshot: Buffer, caption: string) {
  try{

 
const mediaId = await rwClient.v1.uploadMedia(screenshot, { type: "png" })

  
  const tweet = await rwClient.v2.tweet({
    text: caption,
    media: { media_ids: [mediaId] },
  })

  return tweet.data.id
   }catch(error){
    console.log(error)
    throw new Error
}  
}