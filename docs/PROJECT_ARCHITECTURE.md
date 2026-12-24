# Project Architecture

## Product direction
Build in two layers: (A) a documentation operating system for service rules, prompts, intake, scope, workflow and QA; (B) an AI employee workstation dashboard that visualizes bounded roles and project stages.

## AI employee roles
- Mika — Project Manager: tracks stages, approvals, deliverables and scope.
- Rex — Researcher: organizes supplied or publicly verified information and flags uncertainty.
- Ari — Documentation Specialist: drafts against an approved outline.
- Luna — Editor: checks clarity, tone, structure and consistency.
- Pip — Designer: prepares layout direction and design briefs.
- Quinn — QA Inspector: checks actual files against approved requirements.
- Nova — Delivery Coordinator: checks packaging, filenames and delivery readiness.

These are workflow roles, not autonomous agents yet.

## Workflow
Intake → analysis → service classification → scope separation → clarification → proposal → client approval → outline → content → design → QA → revisions → delivery → archive.

## Integration roadmap
1. Manual prompt-based workflow.
2. Structured ChatGPT/Claude handoff documents.
3. Optional secure server-side API integrations after requirements and budget are confirmed.
4. Automation only after manual workflows are stable.

## Source-of-truth hierarchy
1. Client-confirmed facts and approved source documents.
2. Approved proposal and scope.
3. Approved outline and recorded decisions.
4. AI-generated drafts, which require review.
