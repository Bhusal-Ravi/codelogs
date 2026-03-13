import * as z from 'zod'
import { StateSchema } from '@langchain/langgraph'
import { CommitHistory, GitHubWebHook } from './githubWebhook'

// stateSchama
export const GraphStateSchema = new StateSchema ( {
  commit_history:z.array(z.string()).optional(),
  cardType:z.string().optional(),
  htmlCard: z.string().optional(),
  twitterHeading: z.string().optional(),
  inputValid: z.boolean().optional(),
  headingValid: z.boolean().optional(),
})

export interface GraphState{
  commit_history:CommitHistory[]
  cardType:string,
  htmlCard: string,
  twitterHeading: string,
  inputValid: boolean,
  headingValid: boolean
}



