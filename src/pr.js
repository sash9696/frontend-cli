import { getCommitsSince, getBranchDiff, isGitRepo } from "./git.js";
import { generatePRDescription as aiGeneratePRDescription } from "./ai.js";
import clipboardy from "clipboardy";

// Generate PR description from branch commits
export const generatePRDescription = async ({ baseBranch = "main" }) => {
  try {
    // Check if we're in a Git repo
    if (!(await isGitRepo())) {
      throw new Error("Not a Git repository. Please run this command in a Git repository.");
    }

    console.log(`\n🔀 Analyzing changes from ${baseBranch}...\n`);

    // Get commits since base branch
    const { currentBranch, commits } = await getCommitsSince(baseBranch);
    
    console.log(`📝 Found ${commits.length} commit(s) in ${currentBranch}:`);
    commits.forEach((commit, index) => {
      console.log(`   ${index + 1}. ${commit.message.split('\n')[0]} (${commit.hash.substring(0, 7)})`);
    });

    console.log("\n📊 Getting diff summary...\n");

    // Get diff between branches
    const diff = await getBranchDiff(baseBranch);

    console.log("🤖 Generating PR description with AI...\n");

    // Generate PR description using AI
    const description = await aiGeneratePRDescription(commits, diff, {
      model: "gpt-4o-mini",
    });

    // Extract title (first line) and body (rest)
    const lines = description.split("\n").filter((line) => line.trim());
    const title = lines[0].replace(/^#+\s*/, "").trim(); // Remove markdown headers
    const body = lines.slice(1).join("\n").trim();

    // Format full PR description (add Summary header if not present)
    const fullDescription = body.startsWith("## Summary") 
      ? body 
      : `## Summary\n\n${body}`;

    // Copy to clipboard
    try {
      await clipboardy.write(fullDescription);
      console.log("✅ PR description copied to clipboard!\n");
    } catch (clipboardError) {
      console.log("⚠️  Could not copy to clipboard, but description is displayed below.\n");
    }

    // Display the PR
    console.log("📋 Generated PR:");
    console.log("─".repeat(60));
    console.log(`Title: ${title}`);
    console.log("\nDescription:");
    console.log(fullDescription);
    console.log("─".repeat(60));

    console.log("\n💡 Copy the title and description to your PR on GitHub/GitLab\n");

    return {
      title,
      description: fullDescription,
    };
  } catch (error) {
    if (error.message.includes("Not a Git repository")) {
      throw error;
    }
    if (error.message.includes("already on")) {
      throw error;
    }
    if (error.message.includes("No commits found")) {
      throw error;
    }
    throw new Error(`Failed to generate PR description: ${error.message}`);
  }
};
