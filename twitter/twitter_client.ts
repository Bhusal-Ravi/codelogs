import { TwitterApi } from "twitter-api-v2"
import dotenv from 'dotenv'
dotenv.config()

function formatUnknownError(error: unknown): string {
  if (error instanceof Error) {
    return `${error.name}: ${error.message}`
  }

  if (typeof error === 'string') {
    return error
  }

  try {
    return JSON.stringify(error)
  } catch {
    return 'Unknown non-serializable error'
  }
}



const twitterClient = new TwitterApi({
  appKey:       process.env.CONSUMER_KEY!,
  appSecret:    process.env.CONSUMER_KEY_SECRET!,
  accessToken:  process.env.ACCESS_TOKEN!,
  accessSecret: process.env.ACCESS_TOKEN_SECRET!,
})

 const rwClient = twitterClient.readWrite

 export async function postTweet(screenshot: Buffer, caption: string) {
  try{

 
const mediaId = await rwClient.v1.uploadMedia(screenshot, { mimeType: "png" })

  
  const tweet = await rwClient.v2.tweet({
    text: caption,
    media: { media_ids: [mediaId] },
  })

  return tweet.data.id
   }catch(error){
    console.error('Failed to post tweet:', formatUnknownError(error))
    throw new Error('Tweet post failed', { cause: error as Error })
}  
}