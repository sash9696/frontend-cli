# Domain Model

## Entities

- `Developer`
- `Project`
- `JiraTicket`
- `Commit`
- `PullRequest`
- `DailySummary`
- `Template`
- `Configuration`

## Attributes and Operations

### `Developer`

- ID: string
- Name: string
- Email: string
- Preferences: DeveloperPreferences
- `generateJiraTicket(input: string, project: Project)`
- `generateCommitMessage(diff: GitDiff, type?: CommitType)`
- `generatePullRequest(commits: Commit[], baseBranch: string)`
- `generateDailySummary(timeRange: TimeRange)`

### `Project`

- ID: string
- Name: string
- Repository: GitRepository
- JiraProject: string
- Templates: Template[]
- Guidelines: ProjectGuidelines
- `getRecentCommits(timeRange: TimeRange)`
- `getGitDiff(commitHash: string)`

### `JiraTicket`

- ID: string
- Title: string
- Description: string
- Type: TicketType (Bug | Feature | Task | Story | Epic)
- Priority: Priority
- Labels: string[]
- AcceptanceCriteria: string[]
- `createViaAPI(api: JiraAPI)`
- `formatForManualCreation()`

### `Commit`

- Hash: string
- Message: string
- Author: string
- Date: Date
- Diff: GitDiff
- Type: CommitType
- `generateMessage(diff: GitDiff, guidelines: CommitGuidelines)`

### `PullRequest`

- ID: string
- Title: string
- Description: string
- BaseBranch: string
- HeadBranch: string
- Commits: Commit[]
- RelatedTickets: string[]
- `createViaAPI(api: GitHubAPI | GitLabAPI)`
- `formatForManualCreation()`

### `DailySummary`

- Date: Date
- CompletedWork: string[]
- InProgress: string[]
- Blockers: string[]
- TimeRange: TimeRange
- `generateFromCommits(commits: Commit[])`
- `formatForStandup(guidelines: StandupGuidelines)`

### `Template`

- ID: string
- Type: TemplateType (Jira | Commit | PR | Summary)
- Content: string
- Variables: string[]
- `render(data: TemplateData)`

### `Configuration`

- DeveloperID: string
- ProjectID: string
- JiraConfig: JiraConfiguration
- GitConfig: GitConfiguration
- AIConfig: AIConfiguration
- Templates: Template[]
- `loadFromFile(path: string)`
- `saveToFile(path: string)`
