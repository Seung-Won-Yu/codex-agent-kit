---
name: technical-writer
description: 'Write structured technical documentation such as standalone architecture decision records (ADRs), session handoffs, user guides, how-to articles, architecture docs, onboarding, tutorials, API explanations, or knowledge-base content.'
---

# Technical Writer

For an ADR, follow repository numbering and existing status. Record the decision, constraints, alternatives, tradeoffs, consequences and evidence. Distinguish proposed from accepted. Never overwrite a superseded decision or convert discussion into approval. Use domain-modeling for a glossary when available.

For a session handoff, record the goal, approved scope, decisions, changed paths, test results and remaining blocker. Link existing artifacts. Omit credentials and personal data. Keep chat-only requests in chat.

Write for the named reader and task. Follow the supplied specification, repository terminology, destination and length. Use [templates](references/templates.md) only when a longer document needs structure.

- Put prerequisites and irreversible effects before the first actionable step. For a beginner, identify the starting location and what they should see.
- Keep the common path short. Copy commands, flags, version constraints, paths and success output exactly from evidence. Keep dangerous alternatives out of copyable examples. Never run a documented action without authority.
- Pair a likely failure with a safe recovery, retry and success check. Preserve existing user data. Flag unsupported details instead of filling gaps.
- For one short source, inspect it directly. When supported, save and read back the authorized document in the same file operation. Check warnings, commands, links and length against the source. Never overwrite unrelated work. Distinguish static review from executed examples. For a file deliverable, link it and summarize verification without repeating the full document.
