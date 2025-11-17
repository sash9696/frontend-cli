# MVP Plan: Scribe AI Assistant for Frontend Developers

## 🎯 Core Problem Statement

Frontend developers spend **10-15 minutes daily** on repetitive documentation tasks:
- Writing commit messages (3-5 times per day) - **MOST FREQUENT**
- Creating PR descriptions (1-2 times per day) - **HIGH FREQUENCY**
- Daily standup summaries (once per day) - **MEDIUM FREQUENCY**

The MVP focuses on solving the **highest-frequency, highest-value** problems first.

## 🚀 MVP Scope (Phase 1)

### ✅ What's IN the MVP

#### 1. **Commit Message Generator** (Priority 1 - Highest Value)
- **Problem**: Frontend devs write 3-5 commit messages daily, spending 2-3 minutes each
- **Solution**: Auto-generate conventional commit messages from Git diffs
- **Features**:
  - Read staged/unstaged changes from Git
  - Analyze file changes (components, hooks, styles, tests)
  - Generate conventional commit format: `type(scope): subject`
  - Support common frontend commit types: `feat`, `fix`, `style`, `refactor`, `test`, `chore`, `perf`
  - Auto-detect scope from file paths (e.g., `components/`, `hooks/`, `styles/`)
  - Generate body explaining "what" and "why"
  - Copy to clipboard or auto-commit option
- **Time Saved**: ~10-15 minutes per day

#### 2. **PR Description Generator** (Priority 2 - High Value)
- **Problem**: Frontend devs create 1-2 PRs daily, spending 5-7 minutes on descriptions
- **Solution**: Auto-generate PR titles and descriptions from commit history
- **Features**:
  - Read commits since base branch (e.g., `main`, `develop`)
  - Analyze all changes in the PR
  - Generate PR title from commit messages
  - Generate structured PR description:
    - Summary of changes
    - What changed (components, features, fixes)
    - Visual changes (if UI components modified)
    - Testing notes
  - Copy to clipboard for manual paste into GitHub/GitLab
- **Time Saved**: ~5-7 minutes per day

#### 3. **Basic Configuration** (Priority 3 - Essential)
- Simple config file (`.scriberc.json` or `~/.scribe/config.json`)
- AI API key configuration (OpenAI or Anthropic)
- Optional: Custom commit message templates
- Optional: Team-specific PR templates

### ❌ What's OUT of the MVP

- **Jira Integration** - Less frequent for frontend devs, can be Phase 2
- **Daily Summary Generator** - Can be Phase 2, lower priority
- **UI Interface** - CLI only for MVP (faster to build, easier to use)
- **GitHub/GitLab API Integration** - Manual copy/paste is fine for MVP
- **Multi-repository support** - Single repo focus for MVP
- **Advanced templates** - Basic templates only
- **Offline AI models** - Cloud AI only (OpenAI/Anthropic)

## 📋 MVP User Stories

### Story 1: Generate Commit Message
```
As a frontend developer,
I want to generate a commit message from my staged changes,
So that I don't have to manually write commit messages.

Acceptance Criteria:
- Run `scribe commit` in a Git repository
- Tool reads staged changes (or all changes if nothing staged)
- Tool generates conventional commit message
- Message is displayed and copied to clipboard
- Option to auto-commit with generated message
```

### Story 2: Generate PR Description
```
As a frontend developer,
I want to generate a PR description from my branch commits,
So that I can quickly create pull requests.

Acceptance Criteria:
- Run `scribe pr` in a Git repository with a feature branch
- Tool detects current branch and base branch (main/develop)
- Tool reads all commits since base branch
- Tool generates PR title and description
- Output is formatted and copied to clipboard
```

### Story 3: Configure AI Provider
```
As a frontend developer,
I want to configure my AI API key,
So that the tool can generate intelligent content.

Acceptance Criteria:
- Run `scribe config` to set up initial configuration
- Tool prompts for AI provider (OpenAI/Anthropic)
- Tool prompts for API key
- Configuration is saved to `~/.scribe/config.json`
- Tool validates API key before saving
```

## 🏗️ MVP Architecture

### Simplified Component Diagram

```
┌─────────────────────────────────────┐
│         CLI Interface               │
│  - scribe commit                    │
│  - scribe pr                        │
│  - scribe config                    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Core Engine                    │
│  ┌──────────────────────────────┐  │
│  │  Commit Message Generator    │  │
│  │  PR Description Generator    │  │
│  └──────────────────────────────┘  │
└──────────────┬──────────────────────┘
               │
    ┌──────────┴──────────┐
    │                     │
┌───▼────┐         ┌──────▼─────┐
│  Git   │         │  AI Service│
│  Module│         │  (OpenAI/  │
│        │         │  Anthropic)│
└────────┘         └────────────┘
```

### Technology Stack (MVP)

- **Runtime**: Node.js (v18+)
- **CLI Framework**: Commander.js (simple, popular)
- **Git Operations**: `simple-git` (lightweight, easy to use)
- **AI Integration**: OpenAI SDK (primary), Anthropic SDK (optional)
- **Configuration**: JSON files with `cosmiconfig` for config discovery
- **Testing**: Jest for unit tests

## 📦 MVP Deliverables

### 1. CLI Tool
- Installable via npm: `npm install -g scribe-ai-assistant`
- Three main commands:
  - `scribe commit` - Generate commit message
  - `scribe pr` - Generate PR description
  - `scribe config` - Configure API keys

### 2. Core Features
- Git diff analysis
- AI-powered content generation
- Conventional commit format support
- PR description templates

### 3. Documentation
- Quick start guide
- Command reference
- Example outputs
- Troubleshooting guide

## ⏱️ MVP Timeline

### Week 1: Foundation
- [ ] Set up Node.js project structure
- [ ] Set up CLI framework (Commander.js)
- [ ] Implement Git integration module
- [ ] Implement basic AI integration (OpenAI)
- [ ] Create configuration manager

### Week 2: Commit Message Generator
- [ ] Implement Git diff reading
- [ ] Build commit message generator
- [ ] Add conventional commit format support
- [ ] Add scope detection for frontend files
- [ ] Add clipboard integration
- [ ] Add auto-commit option

### Week 3: PR Description Generator
- [ ] Implement commit history reading
- [ ] Build PR title generator
- [ ] Build PR description generator
- [ ] Add PR template support
- [ ] Test with various branch scenarios

### Week 4: Polish & Testing
- [ ] Add error handling and validation
- [ ] Write unit tests
- [ ] Write integration tests
- [ ] Create documentation
- [ ] Beta testing with frontend developers
- [ ] Bug fixes and improvements

**Total MVP Timeline: 4 weeks**

## 🎯 Success Metrics

### Primary Metrics
- **Time Saved**: Developers save 15-20 minutes per day
- **Adoption**: At least 5 frontend developers actively using the tool
- **Accuracy**: 80%+ of generated commit messages are used without edits
- **Speed**: Commit message generation in < 5 seconds

### Secondary Metrics
- **User Satisfaction**: 4+ stars in feedback
- **Error Rate**: < 5% of commands fail
- **API Cost**: < $0.10 per developer per day

## 🚧 MVP Risks & Mitigations

### Risk 1: AI Quality
- **Risk**: Generated messages may not be accurate or useful
- **Mitigation**: 
  - Provide easy editing (copy to clipboard)
  - Allow manual override
  - Iterate on prompts based on feedback

### Risk 2: Git Complexity
- **Risk**: Different Git workflows may cause issues
- **Mitigation**:
  - Support common workflows (GitHub Flow, GitFlow)
  - Clear error messages
  - Fallback to manual input

### Risk 3: API Costs
- **Risk**: AI API costs may be high
- **Mitigation**:
  - Use efficient prompts
  - Cache similar diffs
  - Support local models in future

## 🔄 Post-MVP Roadmap

### Phase 2 (Weeks 5-8)
- Daily summary generator
- GitHub/GitLab API integration (auto-create PRs)
- Enhanced templates and customization
- Multi-repository support

### Phase 3 (Weeks 9-12)
- Jira ticket generator
- Lightweight UI (web-based)
- Team configuration sharing
- Analytics and insights

## 📝 MVP Commands Reference

```bash
# Generate commit message from staged changes
scribe commit

# Generate commit message from all changes
scribe commit --all

# Auto-commit with generated message
scribe commit --auto

# Generate PR description
scribe pr

# Generate PR description with custom base branch
scribe pr --base develop

# Configure API keys
scribe config

# Show version
scribe --version
```

## 🎨 Example Outputs

### Commit Message Example
```
feat(components): add user profile card component

- Create UserProfileCard component with avatar, name, and bio
- Add responsive styling for mobile and desktop
- Include loading and error states
- Add unit tests for component rendering

Closes #123
```

### PR Description Example
```
## Summary
Add user profile card component to dashboard

## Changes
- Created new `UserProfileCard` component in `components/`
- Added responsive styles in `styles/profile-card.css`
- Implemented loading and error states
- Added unit tests with React Testing Library

## Visual Changes
- New profile card displays user avatar, name, and bio
- Responsive layout adapts to mobile and desktop screens

## Testing
- Unit tests cover component rendering and states
- Manual testing on Chrome, Firefox, and Safari
```

---

**MVP Goal**: Get frontend developers saving 15-20 minutes per day within 4 weeks, with a focused, high-quality CLI tool that solves their most frequent documentation pain points.

