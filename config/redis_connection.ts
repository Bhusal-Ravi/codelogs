import dotenv from 'dotenv'
import type { RedisConnection } from '../types/redisConnection.ts'
dotenv.config()



export const connection:RedisConnection = {
    username: process.env.REDIS_USERNAME!,
    password: process.env.REDIS_PASSWORD!,
    host: process.env.REDIS_HOST!,
    port: Number(process.env.REDIS_PORT),
    
    retryStrategy: (times) => {
        if (times > 10) {
            console.error('Redis max reconnection attempts reached')
            return null
        }
        return Math.min(times * 100, 30000)
    }
}
