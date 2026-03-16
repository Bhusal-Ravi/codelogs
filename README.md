Twitter automation System.
(Caption + Image) creation using Ai automation. Around 7.2k token (input + output) used per post generation (depends upon how many commits you had in the day)
Using Groq llm provider
Pupetter for (Html+Css) Image generation.
If you have a paid version of twitter/X subscription you can you your api to automate daily posts into X.com
Currently this system reads for webhooks from the Github Api to register daily commits details in the Postgress Supabase database
BullMq for queuing the automation Ai/Agentic work.
Every five hour a cron job schedules a X/twitter post creation job and generates a Caption and Image based on the overall commits of the day
If any developers want to share their daily work in social media and has some X.com paid credits they can use this system


Here are some demo:
<img width="531" height="453" alt="Screenshot 2026-03-16 141239" src="https://github.com/user-attachments/assets/cb3d1798-7fc3-48fd-9711-2a93d4feea45" />
