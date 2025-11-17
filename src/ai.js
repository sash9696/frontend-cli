import OpenAI from "openai";
import { getConfig } from "./db.js";

// Initialize OpenAI client
let openaiClient = null;

const getOpenAIClient = async () => {
  if (openaiClient) {
    return openaiClient;
  }

  const config = await getConfig();
  
  if (!config.ai?.apiKey) {
    throw new Error(
      "API key not found. Set OPENAI_API_KEY environment variable or run 'scribe config'"
    );
  }

  if (config.ai.provider !== "openai") {
    throw new Error(
      `AI provider is set to '${config.ai.provider}', but OpenAI client is required.`
    );
  }

  openaiClient = new OpenAI({
    apiKey: config.ai.apiKey,
  });

  return openaiClient;
};

// Test API key connection
export const testConnection = async () => {
  try {
    const client = await getOpenAIClient();
    
    // Make a simple API call to test the connection
    const response = await client.models.list();
    return {
      success: true,
      message: "API key is valid and working!",
    };
  } catch (error) {
    if (error.status === 401) {
      return {
        success: false,
        message: "Invalid API key. Please check your OPENAI_API_KEY.",
      };
    }
    throw error;
  }
};

// Generate commit message from Git diff
export const generateCommitMessage = async (diff, options = {}) => {
  const client = await getOpenAIClient();

  const prompt = `You are a helpful assistant that generates conventional commit messages for Git changes.

Analyze the following Git diff and generate a commit message following the conventional commit format:
- Format: type(scope): subject
- Types: feat, fix, docs, style, refactor, test, chore, perf
- Scope: optional, usually the component or area changed
- Subject: brief description (50 chars or less)

Git Diff:
\`\`\`
${diff}
\`\`\`

Generate a commit message with:
1. A header line in conventional commit format
2. A blank line
3. A body explaining what changed and why (if needed)
4. Any related issue numbers or references

Only return the commit message, nothing else.`;

  try {
    const completion = await client.chat.completions.create({
      model: options.model || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert at writing clear, concise Git commit messages following conventional commit standards.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 200,
    });

    const message = completion.choices[0]?.message?.content?.trim();
    if (!message) {
      throw new Error("No response from AI");
    }

    return message;
  } catch (error) {
    if (error.status === 401) {
      throw new Error("Invalid API key. Please check your OPENAI_API_KEY.");
    }
    if (error.status === 429) {
      throw new Error("API rate limit exceeded. Please try again later.");
    }
    throw error;
  }
};

// Generate standup summary from commits
export const generateStandupSummary = async (commitsText, options = {}) => {
  const client = await getOpenAIClient();

  const prompt = `You are a helpful assistant that generates daily standup summaries for developers.

Based on the following Git commits from the last 24 hours, generate a concise standup summary:

Commits:
${commitsText}

Generate a standup summary in this format:
✅ Completed:
   - [List what was completed, based on commit messages]

🚧 In Progress:
   - [List what's currently being worked on, if any WIP commits or ongoing work]

🚫 Blockers:
   - [List any blockers mentioned in commits, or "None" if no blockers]

Keep it concise and professional. Only include items that can be inferred from the commits. If there are no commits indicating in-progress work or blockers, you can omit those sections or say "None".

Only return the formatted standup summary, nothing else.`;

  try {
    const completion = await client.chat.completions.create({
      model: options.model || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert at creating concise, professional standup summaries from Git commit history.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    const summary = completion.choices[0]?.message?.content?.trim();
    if (!summary) {
      throw new Error("No response from AI");
    }

    return summary;
  } catch (error) {
    if (error.status === 401) {
      throw new Error("Invalid API key. Please check your OPENAI_API_KEY.");
    }
    if (error.status === 429) {
      throw new Error("API rate limit exceeded. Please try again later.");
    }
    throw error;
  }
};

// Generate PR description from commits
export const generatePRDescription = async (commits, diff, options = {}) => {
  const client = await getOpenAIClient();

  const commitsText = commits
    .map((c) => `- ${c.message} (${c.hash.substring(0, 7)})`)
    .join("\n");

  const prompt = `You are a helpful assistant that generates pull request descriptions.

Based on the following commits and changes, generate a comprehensive PR description:

Commits:
${commitsText}

Git Diff Summary:
\`\`\`
${diff.substring(0, 2000)}${diff.length > 2000 ? "\n... (truncated)" : ""}
\`\`\`

Generate a PR description with:
1. First line should be a clear title (can be based on the main commit) - this will be used as the PR title
2. A summary section explaining what this PR does
3. A changes section listing what was modified
4. Any testing notes or considerations

Format:
- First line: PR Title (no markdown, just text)
- Rest: PR Description in Markdown format

Only return the PR title and description, nothing else.`;

  try {
    const completion = await client.chat.completions.create({
      model: options.model || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert at writing clear, comprehensive pull request descriptions that help reviewers understand changes.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const message = completion.choices[0]?.message?.content?.trim();
    if (!message) {
      throw new Error("No response from AI");
    }

    return message;
  } catch (error) {
    if (error.status === 401) {
      throw new Error("Invalid API key. Please check your OPENAI_API_KEY.");
    }
    if (error.status === 429) {
      throw new Error("API rate limit exceeded. Please try again later.");
    }
    throw error;
  }
};
