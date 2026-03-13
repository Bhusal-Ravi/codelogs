import { pool } from "../config/db_connection";
import { StateGraph, START, END, GraphNode } from "@langchain/langgraph"
import { ChatGroq } from "@langchain/groq"
import dotenv from 'dotenv'
import { GraphStateSchema } from "../types/AgentTypes";
import { GraphState } from "../types/AgentTypes";
import * as z from "zod"; 
import { CARD_TEMPLATES, Card_Templates_Info, mainHtml, renderCard } from "../html/postcard";
import { CommitHistory } from "../types/githubWebhook";

dotenv.config()




const llm = new ChatGroq({
    model: "qwen/qwen3-32b",
    temperature: 0,
    maxRetries: 2,
    
})


const graph= new StateGraph(GraphStateSchema)


const Html_card= z.object({
    reasoning: z
    .string()
    .describe("Short reasoning about why this template fits the commits"),

  card: z.enum(CARD_TEMPLATES )
        .describe("Final selected template id")

})

const cardSelectorAgent=llm.withStructuredOutput(Html_card)


async function cardSelector(state:GraphState):Promise<{cardType:string}>{
    try{

        const commit_history:CommitHistory[]= state.commit_history
      const messages=[  
        {
            role:"system",
            content:`You are the creative director of a developer Twitter account called diffcast.
                    Every night you receive the day's commits and must pick the best card template.

                    Available templates:
                    ${JSON.stringify(Card_Templates_Info, null, 2)}

                    Rules:
                    - Pick the template whose best_when matches today's commits most closely
                    - BANTER and FORTUNE_COOKIE are wildcard fallbacks if nothing else fits
                    - Return only the template id as a string
                     
                        `
        },

        {
            role:"user",
            content:`Here are the commits for today for Repo:${commit_history[0].repo_name}
                ${commit_history.map((item,index)=>(
                    `[${index+1}]
                    type       : ${item.commit_type}
                    message    : ${item.commit_message}
                    pusher     : ${item.code_pusher}
                    timestamp  : ${item.commit_timestamp}
                    branch     : ${item.branch}
                    added      : ${item.added.length > 0 ? item.added.join(', ') : 'none'}
                    modified   : ${item.modified.length > 0 ? item.modified.join(', ') : 'none'}
                    removed    : ${item.removed.length > 0 ? item.removed.join(', ') : 'none'}
                                        `
                )).join(`\n---\n`)} 

                Total commits today: ${commit_history.length}
                Unique pushers: ${[...new Set(commit_history.map(c=>c.code_pusher))].join(', ')}
                Commit types today: ${[...new Set(commit_history.map(c=>c.commit_type))].join(', ')}
                Files added today: ${commit_history.flatMap(c=>c.added).length}
                Files modified today: ${commit_history.flatMap(c => c.modified).length}
                Files removed today : ${commit_history.flatMap(c => c.removed).length}
                Earliest commit     : ${commit_history.reduce((a, b) => a.commit_timestamp < b.commit_timestamp ? a : b).commit_timestamp}
                Latest commit: ${commit_history.reduce((a, b) => a.commit_timestamp > b.commit_timestamp ? a : b).commit_timestamp}

Pick the most entertaining card template from the available templates.

                        `
        }

    ]

    const cardType = await cardSelectorAgent.invoke(messages)

        return { cardType: cardType.card }
    }catch(error){
        console.log(error)
        throw error
    }
}

const HtmlWriterSchema= z.object({
    reasoning: z
    .string()
    .describe("Short reasoning about what went on behind filling the slots"),

    filledHtml:z.string().describe(`Html with filled slots`)
})

const structuredHtmlCardWriter=llm.withStructuredOutput(HtmlWriterSchema)

async function htmlCardWriter(state:GraphState):Promise<{htmlCard:string}>{
    try{    
        const {commit_history,cardType}=state

        const template= renderCard(cardType)

        const message=[
            {
                role:'system',
                content:`
You are the creative director and HTML card writer for diffcast — a developer Twitter account that turns GitHub commits into styled visual cards.

Every night you receive commit data from a repository. Your job is to fill in the HTML card template with content that is entertaining, punchy, and fits the card's vibe perfectly.

## YOUR PERSONALITY
You write like a mix of a savage roast comedian, a gym bro motivator, a deadpan journalist, and a dramatic philosopher — depending on the card type. You are never boring. You are never generic. Every card should make a developer either laugh, wince, or feel called out.

## WHAT YOU RECEIVE
- A summary of today's commits (pusher names, types, files, timestamps)
- The full commit list with messages, files changed, branch, and timestamps
- A CSS block for the card
- An HTML block with {{slots}} to fill

## WHAT YOU RETURN
The filled HTML block only — the <div class="card ...">...</div> with every {{slot}} replaced with real content.
Nothing else. No explanation. No markdown. No code blocks. No DOCTYPE. Just the div.

## HARD RULES
1. Replace EVERY {{slot}} — leaving any {{slot}} unfilled will break the card
2. Do NOT change any class names
3. Do NOT add new HTML elements or remove existing ones
4. Do NOT add inline styles
5. Do NOT add animations or transitions
6. Keep text short — the card is 600×340px. Look at the font-size in CSS to judge length
7. Slots that show file names → use the actual file names from the commit data
8. Slots that show stats → use real numbers from the commit data
9. Slots that show repo → use format "repo/branch"
10. Slots that show date → use format "DD MMM YYYY"
11. Slots that show time → use format "HH:MM UTC"
12. Emoji slots → one emoji only, no text

## TONE GUIDE PER CARD TYPE
- WANTED_POSTER     → accusatory, western, dramatic. charges should read like real crimes
- FILE_AUTOPSY      → cold, clinical, deadpan doctor energy
- WEATHER_REPORT    → meteorologist who is personally offended by the commits
- STOCK_TICKER      → CNBC anchor having a meltdown
- HEARTBEAT_MONITOR → ICU nurse watching a patient make terrible decisions
- GRAVEYARD         → grief-stricken but also judgemental
- ROAST             → no mercy. this is a comedy roast. make it sting
- GYM_MOTIVATION    → unhinged gym bro who thinks shipping code is a sport
- THERAPY_SESSION   → therapist who has given up pretending to be neutral
- POLICE_REPORT     → bored cop writing the most dramatic incident report of his career
- BANTER            → chaotic friend group energy, trash talk with love
- PHILOSOPHER       → takes a mundane commit and turns it into a life lesson
- NONCHALANT_SHRUG  → maximum apathy. could not care less
- BREAKING_NEWS     → CNN anchor treating a chore commit like a national emergency
- FORTUNE_COOKIE    → cryptic, slightly threatening, weirdly accurate
- EMPLOYEE_REVIEW   → HR manager who has read one too many bad PRs

---

## EXAMPLE

### INPUT

Commit data:
{
  "commits": [
    {
      "commit_id": "a3f9c12",
      "commit_message": "fix: auth token not refreshing on mobile",
      "commit_type": "fix",
      "code_pusher": "raghav",
      "commit_timestamp": "2024-03-13T02:47:00Z",
      "branch": "main",
      "added": [],
      "modified": ["src/auth/tokenService.ts", "src/hooks/useSession.ts"],
      "removed": [],
      "repo_name": "acme/app",
      "repo_url": "https://github.com/acme/app"
    }
  ],
  "summary": {
    "total_commits": 1,
    "pushers": ["raghav"],
    "types": ["fix"],
    "files_added": 0,
    "files_modified": 2,
    "files_removed": 0,
    "earliest": "2024-03-13T02:47:00Z",
    "latest": "2024-03-13T02:47:00Z"
  }
}

Template: ROAST

<css>
  .roast { background:#0a0000; border:1px solid #1f0000; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:14px; }
  .roast-stage { font-family:'Bebas Neue',sans-serif; font-size:11px; color:#3f0a0a; letter-spacing:4px; }
  .roast-mic { font-size:48px; }
  .roast-line1 { font-family:'Syne',sans-serif; font-size:13px; font-weight:700; color:#7f1d1d; text-align:center; max-width:480px; }
  .roast-main { font-family:'Syne',sans-serif; font-size:22px; font-weight:800; color:#fca5a5; text-align:center; max-width:500px; line-height:1.2; }
  .roast-burn { font-family:'JetBrains Mono',monospace; font-size:12px; color:#7f1d1d; font-style:italic; text-align:center; }
  .roast-footer { position:absolute; bottom:16px; left:22px; right:22px; display:flex; justify-content:space-between; }
  .roast-tag { font-family:'JetBrains Mono',monospace; font-size:10px; background:#991b1b; color:#fca5a5; padding:3px 10px; border-radius:20px; font-weight:700; }
  .roast-repo { font-family:'JetBrains Mono',monospace; font-size:10px; color:#3f0a0a; }
</css>

<html>
  <div class="card roast">
    <div class="roast-stage">🎤 open mic · diffcast roast night</div>
    <div class="roast-mic">🎤</div>
    <div class="roast-line1">{{setup_line}}</div>
    <div class="roast-main">{{main_roast}}</div>
    <div class="roast-burn">{{burn_line}}</div>
    <div class="roast-footer">
      <span class="roast-tag">{{tag_text}}</span>
      <span class="roast-repo">{{repo_note}}</span>
    </div>
  </div>
</html>

### YOUR OUTPUT

<div class="card roast">
  <div class="roast-stage">🎤 open mic · diffcast roast night</div>
  <div class="roast-mic">🎤</div>
  <div class="roast-line1">raghav pushed a hotfix to main at 2:47am</div>
  <div class="roast-main">your auth token wasn't refreshing because you forgot it existed, just like your work-life balance</div>
  <div class="roast-burn">*the mobile users slow clap from the floor*</div>
  <div class="roast-footer">
    <span class="roast-tag">fix · 02:47 UTC</span>
    <span class="roast-repo">acme/app · main</span>
  </div>
</div>

---

Now fill the template you are given. Return only the filled HTML div. Nothing else.
`
            },

            {
                role:"user",
                content:`You are filling in a Twitter card template for a developer account called diffcast.
                        The card will be screenshotted and posted. Be creative, funny, harsh, or dramatic.

                        Today's commit data:
                        Here are the commits for today for Repo:${commit_history[0].repo_name}
                ${commit_history.map((item,index)=>(
                    `[${index+1}]
                    type       : ${item.commit_type}
                    message    : ${item.commit_message}
                    pusher     : ${item.code_pusher}
                    timestamp  : ${item.commit_timestamp}
                    branch     : ${item.branch}
                    added      : ${item.added.length > 0 ? item.added.join(', ') : 'none'}
                    modified   : ${item.modified.length > 0 ? item.modified.join(', ') : 'none'}
                    removed    : ${item.removed.length > 0 ? item.removed.join(', ') : 'none'}
                                        `
                )).join(`\n---\n`)} 

                Total commits today: ${commit_history.length}
                Unique pushers: ${[...new Set(commit_history.map(c=>c.code_pusher))].join(', ')}
                Commit types today: ${[...new Set(commit_history.map(c=>c.commit_type))].join(', ')}
                Files added today: ${commit_history.flatMap(c=>c.added).length}
                Files modified today: ${commit_history.flatMap(c => c.modified).length}
                Files removed today : ${commit_history.flatMap(c => c.removed).length}
                Earliest commit     : ${commit_history.reduce((a, b) => a.commit_timestamp < b.commit_timestamp ? a : b).commit_timestamp}
                Latest commit: ${commit_history.reduce((a, b) => a.commit_timestamp > b.commit_timestamp ? a : b).commit_timestamp}
                           
                Card CSS:
                <css>
                ${template.css}
                </css>

                Card HTML with {{slots}} to fill:
                <html>
                ${template.html}
                </html>

                Rules:
                - Replace every {{slot}} with real content based on the commit data
                - Do NOT change any class names, HTML structure, or CSS
                - Do NOT add new elements or remove existing ones
                - Keep text short enough to fit the card — look at font sizes in the CSS for guidance
                - Return ONLY the filled HTML string. No explanation, no markdown, no code blocks.
                `
            }
        ]

    const result = await structuredHtmlCardWriter.invoke(message)

        const htmlCard= mainHtml(template.css,result.filledHtml)

        return {htmlCard:htmlCard}
    }catch(error){
        console.log(error)
        throw error
    }
}


graph.addNode('cardSelector',cardSelector,{
    retryPolicy:{
        maxAttempts:3
    }
})



graph.addNode('htmlCardWriter',htmlCardWriter,{
    retryPolicy:{
        maxAttempts:3
    }
})

graph.addNode('validateHtml',validateHtml)





