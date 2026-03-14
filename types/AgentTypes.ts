import * as z from 'zod'
import { StateSchema } from '@langchain/langgraph'
import type { CommitHistory } from './githubWebhook.ts'





export const CommitHistorySchema = z.object({
    commit_id: z.string(),
    commit_message: z.string(),
    commit_timestamp: z.string(),
    added: z.array(z.string()),
    removed: z.array(z.string()),
    modified: z.array(z.string()),
    repo_name: z.string(),
    repo_url: z.string(),
    code_pusher: z.string(),
    branch: z.string(),
    commit_type: z.string()
})

// stateSchama
export const GraphStateSchema = new StateSchema ( {
  commit_history:z.array(CommitHistorySchema).optional(),
  cardType:z.string().optional(),
  htmlCard:z.string().optional(),
  htmlreason:z.string().optional(),
  isHtmlValid:z.boolean().optional(),
  twitterHeading: z.string().optional(),

})

export interface GraphState{
  commit_history:CommitHistory[]
  cardType:string,
  htmlCard: string,
  htmlreason:string,
  isHtmlValid:boolean,
  twitterHeading: string,
  
 
}



