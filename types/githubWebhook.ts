export interface GitHubWebHook {
ref: string;
  compare: string;
  pusher: {
    name: string;
  };

    repository: {
    full_name: string;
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


