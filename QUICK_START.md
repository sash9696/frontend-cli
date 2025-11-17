# Scribe CLI - Quick Start

## ✅ Commands Registered

The `scribe` command is now available globally on your system!

## Available Commands

### 1. **Configure AI Settings**
```bash
scribe config
```
Prompts for:
- AI Provider (openai/anthropic)
- API Key

Configuration saved to: `~/.scribe/config.json`

### 2. **Generate Commit Message**
```bash
# Generate from staged changes
scribe commit

# Generate from all changes (staged + unstaged)
scribe commit --all
# or
scribe commit -a

# Auto-commit with generated message
scribe commit --auto
```

### 3. **Generate PR Description**
```bash
# Generate PR description (defaults to main branch)
scribe pr

# Generate PR description with custom base branch
scribe pr --base develop
# or
scribe pr -b develop
```

### 4. **Help & Version**
```bash
# Show help
scribe --help
scribe commit --help
scribe pr --help

# Show version
scribe --version
```

## Current Status

✅ **Working:**
- Command registration (`npm link` completed)
- Command structure and help system
- Configuration management
- Command-line argument parsing

🚧 **Placeholders (Next Steps):**
- Git integration (reading diffs)
- AI integration (generating content)
- Clipboard functionality
- Auto-commit functionality

## Testing

Try it out:
```bash
# See all commands
scribe --help

# Test config (will prompt for API key)
scribe config

# Test commit (shows placeholder for now)
scribe commit

# Test PR (shows placeholder for now)
scribe pr
```

## Next Development Steps

1. Install Git library: `npm install simple-git`
2. Install AI SDK: `npm install openai`
3. Implement Git diff reading
4. Implement AI content generation
5. Add clipboard support

