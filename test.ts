// import { compiledGraph } from "./agents/twitterpostgen.ts";

// const mockCommits = [
//   {
//     commit_id: "a1b2c3d4",
//     commit_message: "feat: add user authentication flow",
//     commit_timestamp: "2024-03-13T09:15:00Z",
//     added: ["src/auth/login.ts", "src/auth/register.ts", "src/hooks/useAuth.ts"],
//     removed: [],
//     modified: ["src/app.ts", "src/routes/index.ts"],
//     repo_name: "acme/app",
//     repo_url: "https://github.com/acme/app",
//     code_pusher: "raghav",
//     branch: "main",
//     commit_type: "feat"
//   },
//   {
//     commit_id: "e5f6g7h8",
//     commit_message: "fix: token not refreshing on mobile",
//     commit_timestamp: "2024-03-13T11:42:00Z",
//     added: [],
//     removed: [],
//     modified: ["src/auth/tokenService.ts", "src/hooks/useSession.ts"],
//     repo_name: "acme/app",
//     repo_url: "https://github.com/acme/app",
//     code_pusher: "raghav",
//     branch: "main",
//     commit_type: "fix"
//   },
//   {
//     commit_id: "i9j0k1l2",
//     commit_message: "chore: remove unused dependencies",
//     commit_timestamp: "2024-03-13T13:05:00Z",
//     added: [],
//     removed: ["src/utils/oldHelper.ts", "src/legacy/adapter.ts"],
//     modified: ["package.json", "package-lock.json"],
//     repo_name: "acme/app",
//     repo_url: "https://github.com/acme/app",
//     code_pusher: "priya",
//     branch: "main",
//     commit_type: "chore"
//   },
//   {
//     commit_id: "m3n4o5p6",
//     commit_message: "refactor: split monolithic service into modules",
//     commit_timestamp: "2024-03-13T15:30:00Z",
//     added: ["src/services/userService.ts", "src/services/orderService.ts"],
//     removed: ["src/services/bigService.ts"],
//     modified: ["src/controllers/main.ts"],
//     repo_name: "acme/app",
//     repo_url: "https://github.com/acme/app",
//     code_pusher: "priya",
//     branch: "dev",
//     commit_type: "refactor"
//   },
//   {
//     commit_id: "q7r8s9t0",
//     commit_message: "fix: crash on null user profile",
//     commit_timestamp: "2024-03-13T23:58:00Z",
//     added: [],
//     removed: [],
//     modified: ["src/components/Profile.tsx"],
//     repo_name: "acme/app",
//     repo_url: "https://github.com/acme/app",
//     code_pusher: "arjun",
//     branch: "main",
//     commit_type: "fix"
//   }
// ]

// const answer= await compiledGraph.invoke({commit_history:mockCommits})
// console.log(answer)


import { generateTweet } from "./queue/tweet_queue.ts";

generateTweet()