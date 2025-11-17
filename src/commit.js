import { getDiff, getChangedFiles, commit as gitCommit, isGitRepo } from "./git.js";
import { generateCommitMessage as aiGenerateCommitMessage } from "./ai.js";
import clipboardy from "clipboardy";

// Generate commit message from Git changes
export const generateCommitMessage = async ({ includeAll = false, autoCommit = false }) => {
  try {
    // Check if we're in a Git repo
    if (!(await isGitRepo())) {
      throw new Error("Not a Git repository. Please run this command in a Git repository.");
    }

    console.log("\n📝 Analyzing Git changes...\n");

    // Get Git diff
    const diff = await getDiff(includeAll);
    
    if (!diff || !diff.trim()) {
      throw new Error("No changes detected. Make some changes and try again.");
    }

    // Get changed files for context
    const changedFiles = await getChangedFiles(includeAll);
    console.log(`📁 Changed files: ${changedFiles.length}`);
    changedFiles.slice(0, 5).forEach((file) => console.log(`   - ${file}`));
    if (changedFiles.length > 5) {
      console.log(`   ... and ${changedFiles.length - 5} more`);
    }

    console.log("\n🤖 Generating commit message with AI...\n");

    // Generate commit message using AI
    const message = await aiGenerateCommitMessage(diff, {
      model: "gpt-4o-mini",
    });

    // Copy to clipboard
    try {
      await clipboardy.write(message);
      console.log("✅ Commit message copied to clipboard!\n");
    } catch (clipboardError) {
      console.log("⚠️  Could not copy to clipboard, but message is displayed below.\n");
    }

    // Display the message
    console.log("📋 Generated Commit Message:");
    console.log("─".repeat(60));
    console.log(message);
    console.log("─".repeat(60));

    // Auto-commit if requested
    if (autoCommit) {
      console.log("\n🚀 Auto-committing...");
      try {
        await gitCommit(message);
        console.log("✅ Committed successfully!\n");
      } catch (commitError) {
        console.error("❌ Failed to commit:", commitError.message);
        console.log("\n💡 You can manually commit with:");
        console.log(`   git commit -m "${message.split('\n')[0]}"`);
        throw commitError;
      }
    } else {
      console.log("\n💡 To commit, run:");
      console.log(`   git commit -m "${message.split('\n')[0]}"`);
      console.log("\n   Or use --auto flag to auto-commit:");
      console.log("   scribe commit --auto\n");
    }

    return message;
  } catch (error) {
    if (error.message.includes("Not a Git repository")) {
      throw error;
    }
    if (error.message.includes("No changes")) {
      throw error;
    }
    throw new Error(`Failed to generate commit message: ${error.message}`);
  }
};
