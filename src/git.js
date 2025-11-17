import simpleGit from "simple-git";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Get Git instance for current working directory
const getGit = () => {
  return simpleGit(process.cwd());
};

// Check if current directory is a Git repository
export const isGitRepo = async () => {
  try {
    const git = getGit();
    await git.status();
    return true;
  } catch (error) {
    return false;
  }
};

// Get Git diff (staged or all changes)
export const getDiff = async (includeAll = false) => {
  const git = getGit();
  
  if (!(await isGitRepo())) {
    throw new Error("Not a Git repository. Please run this command in a Git repository.");
  }

  try {
    if (includeAll) {
      // Get all changes (staged + unstaged)
      const diff = await git.diff();
      return diff;
    } else {
      // Get only staged changes
      const diff = await git.diff(["--staged"]);
      
      // If no staged changes, check if there are any changes at all
      if (!diff.trim()) {
        const status = await git.status();
        if (status.files.length === 0) {
          throw new Error("No changes detected. Stage some files or use --all flag.");
        }
        throw new Error("No staged changes. Stage files with 'git add' or use --all flag for all changes.");
      }
      
      return diff;
    }
  } catch (error) {
    if (error.message.includes("Not a Git repository")) {
      throw error;
    }
    throw new Error(`Failed to get Git diff: ${error.message}`);
  }
};

// Get commit history since base branch
export const getCommitsSince = async (baseBranch = "main") => {
  const git = getGit();
  
  if (!(await isGitRepo())) {
    throw new Error("Not a Git repository. Please run this command in a Git repository.");
  }

  try {
    // Get current branch
    const currentBranch = await git.revparse(["--abbrev-ref", "HEAD"]);
    
    if (currentBranch.trim() === baseBranch.trim()) {
      throw new Error(`You are already on ${baseBranch}. Switch to a feature branch first.`);
    }

    // Get commits between base branch and current branch
    const log = await git.log({
      from: baseBranch,
      to: currentBranch.trim(),
    });

    if (log.all.length === 0) {
      throw new Error(`No commits found between ${baseBranch} and ${currentBranch.trim()}`);
    }

    // Format commits
    const commits = log.all.map((commit) => ({
      hash: commit.hash,
      message: commit.message,
      author: commit.author_name,
      date: commit.date,
    }));

    return {
      currentBranch: currentBranch.trim(),
      baseBranch,
      commits,
    };
  } catch (error) {
    if (error.message.includes("Not a Git repository")) {
      throw error;
    }
    if (error.message.includes("already on")) {
      throw error;
    }
    throw new Error(`Failed to get commit history: ${error.message}`);
  }
};

// Get diff between branches
export const getBranchDiff = async (baseBranch = "main") => {
  const git = getGit();
  
  try {
    const currentBranch = await git.revparse(["--abbrev-ref", "HEAD"]);
    const diff = await git.diff([baseBranch, currentBranch.trim()]);
    return diff;
  } catch (error) {
    throw new Error(`Failed to get branch diff: ${error.message}`);
  }
};

// Get list of changed files
export const getChangedFiles = async (includeAll = false) => {
  const git = getGit();
  
  try {
    const status = await git.status();
    
    if (includeAll) {
      return [...status.files.map((f) => f.path)];
    } else {
      return status.staged.map((f) => f.path);
    }
  } catch (error) {
    throw new Error(`Failed to get changed files: ${error.message}`);
  }
};

// Auto-commit with message
export const commit = async (message) => {
  const git = getGit();
  
  try {
    await git.add(".");
    await git.commit(message);
    return true;
  } catch (error) {
    throw new Error(`Failed to commit: ${error.message}`);
  }
};

