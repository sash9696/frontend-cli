import { isGitRepo } from "./git.js";
import { generateStandupSummary as aiGenerateStandup } from "./ai.js";
import clipboardy from "clipboardy";
import simpleGit from "simple-git";

// Helper to get recent commits (duplicate from git.js for standup)
const getRecentCommitsForStandup = async (hours = 24) => {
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

// Generate detailed standup summary using AI
export const generateStandupSummary = async ({ sinceHours = 24 } = {}) => {
  try {
    if (!(await isGitRepo())) {
      throw new Error("Not a Git repository. Please run this command in a Git repository.");
    }

    console.log(`\n📝 Generating standup summary (last ${sinceHours}h)...\n`);

    // Get recent commits
    const commits = await getRecentCommitsForStandup(sinceHours);

    if (commits.length === 0) {
      console.log("ℹ️  No commits found in the last 24 hours.");
      console.log("   Make some commits to generate a standup summary.\n");
      return;
    }

    console.log(`📊 Found ${commits.length} commit(s):`);
    commits.slice(0, 5).forEach((commit, index) => {
      console.log(`   ${index + 1}. ${commit.message.split("\n")[0]} (${commit.hash})`);
    });
    if (commits.length > 5) {
      console.log(`   ... and ${commits.length - 5} more`);
    }

    console.log("\n🤖 Generating standup summary with AI...\n");

    // Format commits for AI
    const commitsText = commits
      .map((c) => `- ${c.message} (${c.hash})`)
      .join("\n");

    // Generate standup using AI
    const summary = await aiGenerateStandup(commitsText, {
      model: "gpt-4o-mini",
    });

    // Copy to clipboard
    try {
      await clipboardy.write(summary);
      console.log("✅ Standup summary copied to clipboard!\n");
    } catch (clipboardError) {
      console.log("⚠️  Could not copy to clipboard, but summary is displayed below.\n");
    }

    // Display the summary
    console.log("📋 Standup Summary:");
    console.log("─".repeat(60));
    console.log(summary);
    console.log("─".repeat(60));
    console.log("\n💡 Copy and paste this into your standup channel!\n");

    return summary;
  } catch (error) {
    if (error.message.includes("Not a Git repository")) {
      throw error;
    }
    throw new Error(`Failed to generate standup summary: ${error.message}`);
  }
};

