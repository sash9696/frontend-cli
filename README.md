# Scribe AI Developer Assistant

**AI Powered Developer Productivity Assistant**

## Overview

Scribe AI Developer Assistant is an intelligent productivity tool that automates repetitive documentation tasks for software developers. The tool reduces time spent on creating Jira tickets, writing commit messages, and generating daily standup summaries by 30-40%, saving developers 3-4 hours per week.

## Problem Statement

### Target Job Outline

Developers currently spend around 15-20 minutes daily creating Jiras (title, description, etc.), commit messages, and daily summaries manually. These tasks can be automated using an AI-powered Node.js CLI or lightweight UI tool. The tool will generate structured (based on organization and team guidelines) Jira tickets, consistent Git commit messages, and automatic daily updates from developer activity, reducing repetitive manual work.

### Problem in Target Job

The productivity is lost due to repetitive documentation tasks, inconsistent ticket formats, commit messages, and time spent switching between various tools. These inefficiencies slow down progress and reduce coding and planning focus.

### Cause of Problem

No unified tool to automate Jira documentation and communication. Manual updates without structured assistance lead to inconsistent formatting and time loss.

### Solution Overview

Create an AI-based assistant that can integrate with developer workflows:

1. **Jira Generator** – Converts short text inputs into detailed, structured tickets
2. **Commit Messages, PR Title and Description Generator** – Reads git diffs to produce standardized commit messages
3. **Daily Summary** – Auto-generate standup updates from recent commits

### Expected Impact

- **Work Hour Reduction**: 30-40% less time spent on documentation and reporting
- **Consistency**: Standardized Jiras and commit messages
- **Productivity**: Estimated 3-4 hours saved per developer per week (30 hours per month)

## Features

- 🤖 **AI-Powered Generation**: Uses advanced AI to understand context and generate relevant documentation
- 📝 **Jira Ticket Generator**: Converts short descriptions into structured Jira tickets with proper formatting
- 💬 **Commit Message Generator**: Reads Git diffs and generates conventional commit messages
- 🔀 **PR Generator**: Creates pull request titles and descriptions from commit history
- 📊 **Daily Summary Generator**: Automatically generates standup updates from recent activity
- ⚙️ **Configurable Templates**: Supports organization-specific templates and guidelines
- 🔌 **Seamless Integration**: Works with Git, Jira, GitHub, and GitLab
- 🖥️ **CLI & UI**: Supports both command-line and lightweight UI interfaces

## Project Structure

```
scribe-ai-assistant/
├── documents/
│   ├── requirements.md      # Architectural requirements
│   ├── project-spec.md      # Project specification
│   ├── domain-model.md       # Domain model and entities
│   ├── design-doc.md        # High-level design document
│   └── mvp-plan.md          # MVP plan for frontend developers
└── README.md                 # This file
```

## Documentation

- **[MVP Plan](./documents/mvp-plan.md)** - 🚀 **Start here!** Focused 4-week MVP plan targeting frontend developers' core problems
- [Requirements](./documents/requirements.md) - Business goals, constraints, and quality attributes
- [Project Specification](./documents/project-spec.md) - System context and functional requirements
- [Domain Model](./documents/domain-model.md) - Entities, attributes, and operations
- [Design Document](./documents/design-doc.md) - High-level architecture and design decisions

## Getting Started

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd scribe-ai-assistant

# Install dependencies
npm install

# Link the CLI globally
npm link
```

### Configuration

You can configure your API key in two ways:

**Option 1: Environment Variable (Recommended)**
```bash
# Set in your shell profile (~/.zshrc or ~/.bashrc)
export OPENAI_API_KEY='your-api-key-here'

# Or use a .env file (copy .env.example to .env)
cp .env.example .env
# Then edit .env with your actual key
```

**Option 2: Config File**
```bash
scribe config
# Follow the interactive prompts
```

View your current configuration:
```bash
scribe config --view
```

### Usage

```bash
# Generate commit message
scribe commit

# Generate PR description
scribe pr

# Configure API keys
scribe config
```

## Architecture

Scribe AI Assistant is built with a modular architecture:

- **Core Engine**: Node.js-based processing engine with plugin-based generators
- **CLI Interface**: Command-line tool for fast, automated workflows
- **Lightweight UI**: Optional web-based interface for visual interactions
- **Integration Modules**: Git, Jira, GitHub/GitLab, and AI service integrations
- **Configuration Manager**: Template and settings management

For detailed architecture information, see the [Design Document](./documents/design-doc.md).

## Technology Stack

- **Runtime**: Node.js (v18+)
- **CLI Framework**: Commander.js or Yargs
- **UI Framework**: React (web) or Electron (desktop)
- **Git Operations**: simple-git or nodegit
- **AI Integration**: OpenAI SDK, Anthropic SDK, or local models
- **Testing**: Jest, Playwright

## Roadmap

### MVP (4 Weeks) - 🎯 Current Focus
- **Week 1**: Foundation (CLI, Git integration, AI setup)
- **Week 2**: Commit Message Generator
- **Week 3**: PR Description Generator
- **Week 4**: Polish & Testing

See the [MVP Plan](./documents/mvp-plan.md) for detailed MVP scope and timeline.

### Future Phases
1. **Phase 2**: Daily Summary Generator, GitHub/GitLab API integration
2. **Phase 3**: Jira Integration, Lightweight UI
3. **Phase 4**: Advanced templates, team features

See the [Design Document](./documents/design-doc.md) for full roadmap.

## Contributing

_Contributing guidelines will be added as the project develops._

## License

_License information will be added._

## Contact

_Contact information will be added._
