# EasyReach Digital Studio — AI Workspace

Hybrid documentation operating system and AI employee workstation for the five core services:
1. Business Documentation
2. Customer Experience Materials
3. Business Operations Manual
4. Company Profile
5. Business Plan

## Current milestone
Repository scaffold and dashboard prototype. AI employees are role definitions and workflow helpers; no live ChatGPT or Claude API calls are configured yet.

## Structure
- `docs/`: operating procedures, scope rules, intake, handoff and QA
- `prompts/`: universal project instruction and AI integration notes
- `services/`: five isolated service playbooks and Master Prompt placeholders
- `app/`: React + Vite workstation prototype

## Run dashboard locally
Requires Node.js 20+.
```bash
cd app
npm install
npm run dev
```

## Important
Keep this repository private. Never commit client personal data, confidential files, passwords, API keys, or access tokens. Keep provider API keys on a secure server, never in frontend code. Replace service Master Prompt placeholders with the exact approved prompts before using this system for paid client work.

## Working principle
Client-confirmed facts and approved source documents are the source of truth. AI drafts require human review. Client approval is required at defined project gates.
