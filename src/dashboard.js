import { isGitRepo, getCommitsSince } from "./git.js";
import simpleGit from "simple-git";
import os from "node:os";

// Get time-based greeting
const getGreeting = () => {
  const hour = new Date().getHours();
  const time = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  if (hour >= 5 && hour < 12) {
    return { emoji: "🌅", text: "Good Morning", time };
  } else if (hour >= 12 && hour < 17) {
    return { emoji: "🌆", text: "Good Afternoon", time };
  } else if (hour >= 17 && hour < 21) {
    return { emoji: "🌇", text: "Good Evening", time };
  } else {
    return { emoji: "🌙", text: "Good Evening", time };
  }
};

// Get current Git branches
const getBranches = async () => {
  if (!(await isGitRepo())) {
    return null;
  }

  try {
    const git = simpleGit(process.cwd());
    const branches = await git.branchLocal();
    const currentBranch = branches.current;
    const allBranches = branches.all.filter((b) => b !== currentBranch);

    // Get status for current branch
    const status = await git.status();
    const ahead = status.ahead;
    const behind = status.behind;
    const filesChanged = status.files.length;

    return {
      current: {
        name: currentBranch,
        ahead,
        behind,
        filesChanged,
        hasChanges: filesChanged > 0,
      },
      other: allBranches.slice(0, 5), // Show max 5 other branches
    };
  } catch (error) {
    return null;
  }
};

// Get recent commits for standup
const getRecentCommits = async (hours = 24) => {
  if (!(await isGitRepo())) {
    return [];
  }

  try {
    const git = simpleGit(process.cwd());
    const since = new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
    
    const log = await git.log({
      since,
      maxCount: 50,
    });

    return log.all.map((commit) => ({
      hash: commit.hash.substring(0, 7),
      message: commit.message,
      author: commit.author_name,
      date: commit.date,
    }));
  } catch (error) {
    return [];
  }
};

// Generate standup summary from commits
const generateStandupSummary = (commits) => {
  if (commits.length === 0) {
    return {
      completed: [],
      inProgress: [],
      blockers: [],
    };
  }

  // Group commits by type
  const completed = [];
  const inProgress = [];
  const blockers = [];

  commits.forEach((commit) => {
    const msg = commit.message.toLowerCase();
    
    // Check for blockers
    if (msg.includes("blocker") || msg.includes("blocked") || msg.includes("waiting")) {
      blockers.push(commit.message.split("\n")[0]);
      return;
    }

    // Check for in-progress indicators
    if (msg.includes("wip") || msg.includes("work in progress") || msg.includes("in progress")) {
      inProgress.push(commit.message.split("\n")[0]);
      return;
    }

    // Everything else is completed
    completed.push(commit.message.split("\n")[0]);
  });

  return {
    completed: completed.slice(0, 5), // Max 5 items
    inProgress: inProgress.slice(0, 3),
    blockers: blockers.slice(0, 3),
  };
};

// Get username from system
const getUsername = () => {
  return os.userInfo().username || "Developer";
};

// Main dashboard function
export const showDashboard = async (options = {}) => {
  const { sinceHours = 24, showStandup = true } = options;

  // Get greeting
  const greeting = getGreeting();
  const username = getUsername();

  console.log(`\n${greeting.emoji} ${greeting.text}, ${username}! (${greeting.time})\n`);

  // Check if in Git repo
  const inGitRepo = await isGitRepo();

  if (!inGitRepo) {
    console.log("⚠️  Not in a Git repository.");
    console.log("   Navigate to a Git repo to see full dashboard.\n");
    return;
  }

  // Get branches
  const branches = await getBranches();
  if (branches) {
    console.log("🌿 Current Branch");
    const current = branches.current;
    console.log(`   ${current.name}`);
    
    if (current.ahead > 0) {
      console.log(`   📤 ${current.ahead} commit(s) ahead`);
    }
    if (current.behind > 0) {
      console.log(`   📥 ${current.behind} commit(s) behind`);
    }
    if (current.filesChanged > 0) {
      console.log(`   📝 ${current.filesChanged} file(s) changed`);
    }
    
    if (branches.other.length > 0) {
      console.log(`\n   Other branches: ${branches.other.slice(0, 3).join(", ")}`);
      if (branches.other.length > 3) {
        console.log(`   ... and ${branches.other.length - 3} more`);
      }
    }
    console.log("");
  }

  // Get standup summary
  if (showStandup) {
    const commits = await getRecentCommits(sinceHours);
    const standup = generateStandupSummary(commits);

    console.log(`📝 Standup Summary (Last ${sinceHours}h)`);
    
    if (standup.completed.length > 0) {
      console.log("  ✅ Completed:");
      standup.completed.forEach((item) => {
        console.log(`     - ${item}`);
      });
    }

    if (standup.inProgress.length > 0) {
      console.log("  🚧 In Progress:");
      standup.inProgress.forEach((item) => {
        console.log(`     - ${item}`);
      });
    }

    if (standup.blockers.length > 0) {
      console.log("  🚫 Blockers:");
      standup.blockers.forEach((item) => {
        console.log(`     - ${item}`);
      });
    }

    if (
      standup.completed.length === 0 &&
      standup.inProgress.length === 0 &&
      standup.blockers.length === 0
    ) {
      console.log("  ℹ️  No commits in the last 24 hours");
    }

    console.log("");
  }

  // Quick actions
  console.log("⚡ Quick Actions");
  console.log("  [1] scribe commit     - Generate commit message");
  console.log("  [2] scribe pr         - Generate PR description");
  console.log("  [3] scribe standup    - Detailed standup summary");
  console.log("  [4] scribe config     - Configure settings");
  console.log("");

  return {
    greeting,
    branches,
    standup: showStandup ? generateStandupSummary(await getRecentCommits(sinceHours)) : null,
  };
};

