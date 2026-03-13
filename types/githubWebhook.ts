export interface GitHubWebHook {

compare: string;
pusher: {
    name: string;
  };

    repository: {
    full_name: string;
     html_url:string;
     default_branch: string;
  };

   

    head_commit: {
    id: string;
    message: string;
    timestamp: string;
    added: string[];
    removed: string[];
    modified: string[];
  } | null;
}


export interface CommitHistory {
    commit_id:string  ,
    commit_message:string  ,
    commit_timestamp:string,
    added:string[] ,
    removed:string[],
    modified:string[],
    repo_name:string,
    repo_url:string,
    code_pusher:string ,
    branch:string ,
    commit_type:string 
}





