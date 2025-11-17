# Setting Up Your OpenAI API Key

## Quick Setup

### Option 1: Environment Variable (Recommended)

**For current session:**
```bash
export OPENAI_API_KEY='your-actual-api-key-here'
```

**To make it permanent (add to ~/.zshrc or ~/.bashrc):**
```bash
echo 'export OPENAI_API_KEY="your-actual-api-key-here"' >> ~/.zshrc
source ~/.zshrc
```

**Then test it:**
```bash
scribe test
```

### Option 2: Config File

```bash
scribe config
# Enter: openai
# Enter: your-actual-api-key-here
```

**Then test it:**
```bash
scribe test
```

### Option 3: .env File (requires dotenv)

If you want to use a `.env` file, you'll need to:
1. Install dotenv: `npm install dotenv`
2. Load it in your code
3. Or use a tool like `source .env` before running commands

## Verify Your Setup

```bash
# Check what's configured
scribe config --view

# Test the API key
scribe test
```

## Troubleshooting

**If `scribe test` fails:**
- Make sure your API key starts with `sk-` (for OpenAI)
- Check that the key is valid at https://platform.openai.com/api-keys
- Ensure you have credits/quota in your OpenAI account
- Try setting it as environment variable: `export OPENAI_API_KEY='your-key'`

