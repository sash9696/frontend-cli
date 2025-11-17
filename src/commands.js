import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { generateCommitMessage } from "./commit.js";
import { generatePRDescription } from "./pr.js";
import { configure } from "./config.js";
import { showDashboard } from "./dashboard.js";
import { generateStandupSummary } from "./standup.js";

yargs(hideBin(process.argv))
  .command(
    "commit",
    "Generate a commit message from Git changes",
    (yargs) => {
      return yargs
        .option("all", {
          alias: "a",
          type: "boolean",
          description: "Include all changes (not just staged)",
          default: false,
        })
        .option("auto", {
          type: "boolean",
          description: "Automatically commit with generated message",
          default: false,
        });
    },
    async (argv) => {
      try {
        await generateCommitMessage({
          includeAll: argv.all,
          autoCommit: argv.auto,
        });
      } catch (error) {
        console.error("\n❌ Error:", error.message);
        process.exit(1);
      }
    }
  )
  .command(
    "pr",
    "Generate a PR description from branch commits",
    (yargs) => {
      return yargs.option("base", {
        alias: "b",
        type: "string",
        description: "Base branch to compare against",
        default: "main",
      });
    },
    async (argv) => {
      try {
        await generatePRDescription({
          baseBranch: argv.base,
        });
      } catch (error) {
        console.error("\n❌ Error:", error.message);
        process.exit(1);
      }
    }
  )
  .command(
    "config",
    "Configure AI API keys and settings",
    (yargs) => {
      return yargs.option("view", {
        alias: "show",
        type: "boolean",
        description: "View current configuration",
        default: false,
      });
    },
    async (argv) => {
      try {
        if (argv.view) {
          const { viewConfig } = await import("./config.js");
          await viewConfig();
        } else {
          await configure();
        }
      } catch (error) {
        console.error("❌ Error:", error.message);
        process.exit(1);
      }
    }
  )
  .command(
    "test",
    "Test API key connection",
    () => {},
    async (argv) => {
      try {
        console.log("\n🧪 Testing API connection...\n");
        const { testConnection } = await import("./ai.js");
        const result = await testConnection();
        
        if (result.success) {
          console.log("✅", result.message);
        } else {
          console.log("❌", result.message);
          console.log("\n💡 Make sure your API key is set:");
          console.log("   - Environment variable: export OPENAI_API_KEY='your-key'");
          console.log("   - Or run: scribe config\n");
          process.exit(1);
        }
      } catch (error) {
        console.error("❌ Error:", error.message);
        process.exit(1);
      }
    }
  )
  .command(
    "standup",
    "Generate detailed standup summary from recent commits",
    (yargs) => {
      return yargs.option("since", {
        alias: "s",
        type: "number",
        description: "Hours to look back (default: 24)",
        default: 24,
      });
    },
    async (argv) => {
      try {
        await generateStandupSummary({
          sinceHours: argv.since,
        });
      } catch (error) {
        console.error("\n❌ Error:", error.message);
        process.exit(1);
      }
    }
  )
  .command(
    "dashboard",
    "Show developer dashboard with context and quick actions",
    (yargs) => {
      return yargs
        .option("since", {
          alias: "s",
          type: "number",
          description: "Hours to look back for standup (default: 24)",
          default: 24,
        })
        .option("no-standup", {
          type: "boolean",
          description: "Hide standup summary",
          default: false,
        });
    },
    async (argv) => {
      try {
        await showDashboard({
          sinceHours: argv.since,
          showStandup: !argv.noStandup,
        });
      } catch (error) {
        console.error("\n❌ Error:", error.message);
        process.exit(1);
      }
    }
  )
  // Default command - show dashboard when no command provided
  .command(
    "$0",
    "Show developer dashboard (default)",
    () => {},
    async () => {
      try {
        await showDashboard();
      } catch (error) {
        console.error("\n❌ Error:", error.message);
        process.exit(1);
      }
    }
  )
  .demandCommand(0) // Allow no command (defaults to dashboard)
  .help()
  .alias("help", "h")
  .version()
  .alias("version", "v")
  .parse();
