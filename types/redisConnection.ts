export interface RedisConnection{
  username:string,
  password:string,
  host:string,
  port:number,
  retryStrategy:(times:number)=>number | null
}