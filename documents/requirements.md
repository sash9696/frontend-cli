# Architectural Requirements

This is a living document with the architectural requirements of Scribe AI Developer Assistant.

For more information, check out the [Project Spec](./project-spec.md).

## Business Goals

| Stakeholder                 | Goal                                                                                         | Context                                                                                              |
| --------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Development Team            | Reduce time spent on documentation tasks by 30-40%                                          | Developers currently spend 15-20 minutes daily on manual Jira creation, commit messages, and daily summaries. |
| Engineering Manager         | Improve consistency in Jira tickets and commit messages across the team                      | Manual updates without structured assistance leads to inconsistent formatting and communication.     |
| Individual Developers       | Save 3-4 hours per week on repetitive documentation tasks                                   | Time saved can be redirected to coding and planning, improving overall productivity and focus.       |
| Organization                | Standardize documentation formats based on organization and team guidelines                  | Consistent documentation improves collaboration, reduces confusion, and enhances project tracking.  |

## Constraints

| Constraint                                                              | Context                                                                                                                              |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| [Technical] Must integrate with existing developer workflows            | The tool should work seamlessly with Git, Jira, and daily standup processes without disrupting current workflows.                    |
| [Technical] Must support both CLI and lightweight UI interfaces         | Different developers have different preferences - some prefer CLI tools, others prefer visual interfaces.                            |
| [Technical] Must be able to read Git diffs and repository information  | The tool needs access to Git history and changes to generate meaningful commit messages and daily summaries.                          |
| [Business] Must respect organization and team guidelines                | Generated content must follow existing templates, formats, and standards established by the organization.                            |
| [Technical] Must work offline or with minimal API dependencies          | Developers should be able to use core features even when network connectivity is limited.                                            |

## Quality Attributes

| Quality Attribute | Scenario                                                                                                      | Priority |
| ----------------- | ------------------------------------------------------------------------------------------------------------- | -------- |
| Usability         | A developer can generate a Jira ticket from a short text input in under 30 seconds.                         | High     |
| Performance       | The tool should generate commit messages and summaries within 5 seconds of processing Git diffs.             | High     |
| Accuracy          | Generated Jira tickets, commit messages, and summaries should be accurate and contextually relevant.          | High     |
| Consistency       | All generated content should follow standardized formats and templates consistently.                          | High     |
| Integration       | The tool should integrate seamlessly with Git, Jira API, and developer workflows without manual intervention. | Medium   |
| Extensibility     | The tool should be easily extensible to support additional documentation types and integrations.              | Medium   |
| Privacy           | The tool should not expose sensitive code or information to external services without proper safeguards.      | Medium   |
| Portability       | The tool should work across different operating systems (macOS, Linux, Windows).                            | Low      |

## Influential Functional Requirements

### Jira Ticket Generation
- Convert short text inputs into detailed, structured Jira tickets
- Include proper title, description, acceptance criteria, and labels
- Follow organization-specific templates and guidelines
- Support different ticket types (bug, feature, task, story)

### Commit Message Generation
- Read Git diffs to understand code changes
- Generate standardized commit messages following conventional commit format
- Support different commit types (feat, fix, docs, style, refactor, test, chore)
- Include relevant context and scope information

### Pull Request Generation
- Generate PR titles and descriptions from commit history and changes
- Include summary of changes, testing notes, and related tickets
- Follow team-specific PR templates

### Daily Summary Generation
- Automatically generate standup updates from recent commits
- Include completed work, in-progress items, and blockers
- Format according to team standup guidelines
- Track activity across multiple repositories if needed

## Other Influencers

- Developers use various Git workflows (GitFlow, GitHub Flow, etc.) and the tool should adapt accordingly
- Different teams may have different Jira project structures and field requirements
- Some developers prefer CLI tools for speed, while others prefer UI for clarity
- The tool should support both local AI models and cloud-based AI services
- Integration with existing CI/CD pipelines may be required in the future
