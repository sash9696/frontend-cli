# Project Spec

## 0. Project Overview

**Scribe AI Developer Assistant** is an AI-powered productivity tool designed to automate repetitive documentation tasks for software developers. The tool reduces the time developers spend on creating Jira tickets, writing commit messages, and generating daily standup summaries by leveraging AI to generate structured, consistent documentation.

The goal of this project is to create a unified tool that integrates with developer workflows to automate documentation tasks, saving developers 3-4 hours per week and improving consistency across team communications.

## 1. Scribe AI Developer Assistant System

_This section describes the entire Scribe system. This includes the users of the system, as well as all the applications, services, and integrations the system is made of._

### System Context

_This is a zoomed out view of the Scribe system and the context around it. The system context diagram follows the guidelines of the C4 Model for visualizing software architecture._

#### System Users

- **👨‍💻 Developer** — Software developers who use the tool to generate Jira tickets, commit messages, PR descriptions, and daily summaries. They interact with the tool via CLI or lightweight UI.
- **👔 Engineering Manager** — Team leads who benefit from consistent documentation and improved team productivity metrics.
- **🏢 Organization** — Companies and teams that establish guidelines and templates that the tool should follow.

#### External Systems

- **Git Repository** — Version control system where developers commit code. The tool reads Git history, diffs, and repository information.
- **Jira API** — Project management system API used to create and update tickets programmatically.
- **AI Service** — External AI service (OpenAI, Anthropic, or local models) used to generate intelligent content from developer inputs.
- **GitHub/GitLab API** — Version control platform APIs used to create pull requests and interact with repository metadata.

#### System Context Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Scribe AI Assistant                       │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   CLI Tool   │  │  Lightweight │  │   Config     │     │
│  │              │  │     UI       │  │   Manager    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Core AI Assistant Engine                      │  │
│  │  - Jira Generator                                      │  │
│  │  - Commit Message Generator                           │  │
│  │  - PR Generator                                       │  │
│  │  - Daily Summary Generator                            │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
         │              │              │              │
         │              │              │              │
    ┌────▼────┐   ┌────▼────┐   ┌────▼────┐   ┌────▼────┐
    │   Git   │   │   Jira  │   │    AI   │   │ GitHub/ │
    │   Repo  │   │   API   │   │ Service │   │ GitLab  │
    └─────────┘   └─────────┘   └─────────┘   └─────────┘
```

### System Containers

_These are the building blocks of the system._

- **CLI Tool** [Node.js] — Command-line interface for developers who prefer terminal-based workflows. Provides commands for generating Jira tickets, commit messages, PRs, and summaries.
- **Lightweight UI** [Electron/Web] — Graphical user interface for developers who prefer visual interactions. Provides forms and previews for generated content.
- **Core Engine** [Node.js] — The main processing engine that coordinates between Git operations, AI services, and external APIs. Contains the business logic for all generators.
- **Config Manager** [Node.js] — Manages organization-specific templates, guidelines, and API credentials. Stores user preferences and team settings.
- **Git Integration** [Node.js] — Module that interfaces with Git repositories to read diffs, commit history, and repository metadata.
- **Jira Integration** [Node.js] — Module that interfaces with Jira API to create and update tickets.
- **AI Integration** [Node.js] — Module that interfaces with AI services (OpenAI, Anthropic, or local models) to generate intelligent content.

---

## 2. Scribe AI Developer Assistant Application

_This section describes the application in more detail. It's meant to give you a high-level understanding of the app we're designing the architecture for._

### Functional Requirements

_This section lists the main functional requirements of Scribe AI Developer Assistant._

#### Jira Ticket Generation

- Developers can input a short description of work or issue
- The tool generates a structured Jira ticket with:
  - Title (following team conventions)
  - Detailed description
  - Acceptance criteria
  - Labels and components
  - Priority and story points (if applicable)
- The tool can create tickets directly via Jira API or output formatted text for manual creation
- The tool follows organization-specific templates and guidelines
- The tool supports different ticket types (Bug, Feature, Task, Story, Epic)

#### Commit Message Generation

- The tool reads Git diffs to understand code changes
- Developers can specify commit type or let the tool infer it
- The tool generates commit messages following conventional commit format:
  - `type(scope): subject`
  - Detailed body explaining what and why
  - Footer with related ticket references
- The tool can automatically stage and commit with generated message
- The tool supports different commit types (feat, fix, docs, style, refactor, test, chore, perf)

#### Pull Request Generation

- The tool reads recent commits and Git diffs to understand changes
- The tool generates PR title and description including:
  - Summary of changes
  - What was changed and why
  - Testing notes
  - Related Jira tickets
  - Breaking changes (if any)
- The tool can create PRs directly via GitHub/GitLab API or output formatted text
- The tool follows team-specific PR templates

#### Daily Summary Generation

- The tool analyzes recent commits and activity to generate standup updates
- The tool generates summaries including:
  - Completed work (from recent commits)
  - In-progress items (from current branch and uncommitted changes)
  - Blockers (if any, from commit messages or manual input)
- The tool formats output according to team standup guidelines
- The tool can track activity across multiple repositories
- The tool supports different time ranges (yesterday, last 24 hours, this week)

#### Configuration and Customization

- Developers can configure organization-specific templates
- Developers can set up API credentials for Jira, GitHub, GitLab
- Developers can customize AI prompts and generation parameters
- Developers can save and share team configurations
- The tool supports multiple profiles for different projects/teams

#### Integration

- The tool integrates with Git to read repository state
- The tool integrates with Jira API for ticket creation
- The tool integrates with GitHub/GitLab API for PR creation
- The tool can work offline for basic features (using local AI models)
- The tool supports webhook integrations for automated workflows

### Architectural Requirements

👉🏽 Check out the [requirements doc](./requirements.md).
