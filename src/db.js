import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

// Config file path: ~/.scribe/config.json
const CONFIG_DIR = path.join(os.homedir(), ".scribe");
const CONFIG_PATH = path.join(CONFIG_DIR, "config.json");

// Ensure config directory exists
const ensureConfigDir = async () => {
  try {
    await fs.access(CONFIG_DIR);
  } catch {
    await fs.mkdir(CONFIG_DIR, { recursive: true });
  }
};

// Get configuration (checks env vars first, then config file)
export const getConfig = async () => {
  await ensureConfigDir();
  
  // Check environment variables first (more secure)
  const envOpenAIKey = process.env.OPENAI_API_KEY;
  const envAnthropicKey = process.env.ANTHROPIC_API_KEY;
  
  if (envOpenAIKey) {
    return {
      ai: {
        provider: "openai",
        apiKey: envOpenAIKey,
        source: "environment",
      },
    };
  }
  
  if (envAnthropicKey) {
    return {
      ai: {
        provider: "anthropic",
        apiKey: envAnthropicKey,
        source: "environment",
      },
    };
  }
  
  // Fall back to config file
  try {
    const config = await fs.readFile(CONFIG_PATH, "utf-8");
    const parsed = JSON.parse(config);
    return {
      ...parsed,
      ai: {
        ...parsed.ai,
        source: "config_file",
      },
    };
  } catch (error) {
    // Return default config if file doesn't exist
    return {
      ai: {
        provider: "openai",
        apiKey: "",
        source: "none",
      },
    };
  }
};

// Save configuration
export const saveConfig = async (config) => {
  await ensureConfigDir();
  await fs.writeFile(CONFIG_PATH, JSON.stringify(config, null, 2), "utf-8");
  return config;
};
