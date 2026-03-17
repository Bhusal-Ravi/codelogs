# Twitter/X Automation System

## Overview

An AI-powered automation system that generates and posts daily Twitter/X content based on your GitHub commits.

## How It Works

- Every **5 hours**, a cron job schedules a post creation job
- The system reads **webhooks from the GitHub API** to register daily commit details
- Commit data is stored in a **PostgreSQL Supabase** database
- Based on the day's overall commits, it generates a **caption + image** and posts to X/Twitter

## Tech Stack

- **AI/LLM:** Groq LLM provider — ~7,200 tokens used per post (input + output; varies by number of daily commits)
- **Image Generation:** Puppeteer (HTML + CSS rendering)
- **Queue Management:** BullMQ for scheduling and managing AI/agentic workloads
- **Database:** PostgreSQL via Supabase
- **Webhook Source:** GitHub API

## Requirements

- A paid X/Twitter subscription with API access is required to automate daily posts to X.com
- If personal device's vram and ram can support small LLm models you can use those as well instead of relying on Groq
- Or If you have a Open Ai Api the llm use is written in Open AI Api calling format , Thus just changing the name of the model and the sdk provider can work

## Who Is This For?

- Developers who want to **automatically share their daily work** on social media
- Anyone with **X.com paid API credits** looking to streamline their developer presence


Here are some demo:
<img width="531" height="453" alt="Screenshot 2026-03-16 141239" src="https://github.com/user-attachments/assets/cb3d1798-7fc3-48fd-9711-2a93d4feea45" />
