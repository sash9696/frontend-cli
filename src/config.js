import { getConfig, saveConfig } from "./db.js";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

// Configuration manager for AI API keys and settings
export const configure = async () => {
  const rl = readline.createInterface({ input, output });
  
  try {
    // Check if config already exists
    const existingConfig = await getConfig();
    const hasExistingConfig = existingConfig.ai?.apiKey;
    const isFromEnv = existingConfig.ai?.source === "environment";
    
    if (isFromEnv) {
      console.log("\n⚠️  API key is set via environment variable.");
      console.log(`   Provider: ${existingConfig.ai.provider}`);
      console.log(`   Variable: ${existingConfig.ai.provider === "openai" ? "OPENAI_API_KEY" : "ANTHROPIC_API_KEY"}\n`);
      console.log("Environment variables take precedence over config file.");
      console.log("To use config file instead, unset the environment variable.\n");
      return;
    }
    
    if (hasExistingConfig) {
      console.log("\n🔧 Scribe Configuration\n");
      console.log("Current configuration:");
      console.log(`  Provider: ${existingConfig.ai.provider}`);
      console.log(`  API Key: ${existingConfig.ai.apiKey.substring(0, 8)}...`);
      console.log(`  Updated: ${existingConfig.updatedAt || "Never"}\n`);
      
      const overwrite = await rl.question("Overwrite existing configuration? (y/N): ");
      if (overwrite.trim().toLowerCase() !== "y") {
        console.log("Configuration unchanged.");
        return;
      }
      console.log("");
    } else {
      console.log("\n🔧 Scribe Configuration\n");
      console.log("Configure your AI provider and API key.");
      console.log("\n💡 Tip: You can also use environment variables:");
      console.log("   export OPENAI_API_KEY='your-key'");
      console.log("   export ANTHROPIC_API_KEY='your-key'\n");
    }
    
    // Get AI provider
    const provider = await rl.question(
      `AI Provider (openai/anthropic) [${existingConfig.ai?.provider || "openai"}]: `
    );
    const selectedProvider = provider.trim() || existingConfig.ai?.provider || "openai";
    
    if (!["openai", "anthropic"].includes(selectedProvider)) {
      throw new Error("Provider must be 'openai' or 'anthropic'");
    }
    
    // Get API key
    const apiKeyPrompt = hasExistingConfig 
      ? "New API Key (press Enter to keep current): "
      : "API Key: ";
    const apiKey = await rl.question(apiKeyPrompt);
    
    const finalApiKey = apiKey.trim() || existingConfig.ai?.apiKey;
    if (!finalApiKey) {
      throw new Error("API key is required");
    }
    
    // Basic API key validation (format check)
    if (selectedProvider === "openai" && !finalApiKey.startsWith("sk-")) {
      console.log("⚠️  Warning: OpenAI API keys usually start with 'sk-'");
      const proceed = await rl.question("Continue anyway? (y/N): ");
      if (proceed.trim().toLowerCase() !== "y") {
        console.log("Configuration cancelled.");
        return;
      }
    }
    
    // Save configuration
    const config = {
      ai: {
        provider: selectedProvider,
        apiKey: finalApiKey,
      },
      updatedAt: new Date().toISOString(),
    };
    
    await saveConfig(config);
    console.log("\n✅ Configuration saved to ~/.scribe/config.json");
    console.log(`   Provider: ${selectedProvider}`);
    console.log(`   API Key: ${finalApiKey.substring(0, 8)}...`);
  } catch (error) {
    console.error(`\n❌ Error: ${error.message}`);
    process.exit(1);
  } finally {
    rl.close();
  }
};

// View current configuration
export const viewConfig = async () => {
  const config = await getConfig();
  
  if (!config.ai?.apiKey) {
    console.log("\n⚠️  No configuration found.");
    console.log("\nYou can set up your API key in two ways:");
    console.log("  1. Environment variable: export OPENAI_API_KEY='your-key'");
    console.log("  2. Config file: Run 'scribe config'\n");
    return;
  }
  
  const source = config.ai.source || "config_file";
  const sourceLabel = source === "environment" ? "Environment Variable" : "Config File";
  
  console.log("\n📋 Current Configuration\n");
  console.log(`Provider: ${config.ai.provider}`);
  console.log(`API Key: ${config.ai.apiKey.substring(0, 8)}...${config.ai.apiKey.substring(config.ai.apiKey.length - 4)}`);
  console.log(`Source: ${sourceLabel}`);
  
  if (source === "config_file") {
    console.log(`Updated: ${config.updatedAt || "Never"}`);
    console.log(`Config file: ~/.scribe/config.json`);
  } else {
    console.log(`Environment: ${config.ai.provider === "openai" ? "OPENAI_API_KEY" : "ANTHROPIC_API_KEY"}`);
  }
  console.log("");
};

