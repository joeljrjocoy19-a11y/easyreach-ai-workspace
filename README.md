# EasyReach Digital Studio — AI Workspace

> Turning Business Ideas into Structured Professional Solutions.

Welcome to the development repository for the **EasyReach Digital Studio AI Workspace** — a hybrid documentation operating system and AI employee dashboard for managing client projects across five professional services.

## Start here

If you are viewing this repository on GitHub, select the **Code** tab and open the folders below. The source files are organized in the repository; this is not an empty project.

| Folder | What it contains |
|---|---|
| [`app/`](./app/) | React + Vite dashboard prototype |
| [`docs/`](./docs/) | Project architecture, workflow, service scope, intake and QA guidance |
| [`prompts/`](./prompts/) | Shared AI instructions and integration notes |
| [`services/`](./services/) | Separate modules for each of the five services |

## Five core services

1. Business Documentation
2. Customer Experience Materials
3. Business Operations Manual
4. Company Profile
5. Business Plan

## AI employee team

- **Mika** — Project Manager
- **Rex** — Researcher
- **Ari** — Documentation Specialist
- **Luna** — Editor
- **Pip** — Designer
- **Quinn** — QA Inspector
- **Nova** — Delivery Coordinator

These are currently role definitions and workflow helpers, not autonomous agents.

## Run the dashboard locally

Requirements: Node.js (LTS) and npm.

```bash
git clone https://github.com/joeljrjocoy19-a11y/easyreach-ai-workspace.git
cd easyreach-ai-workspace/app
npm install
npm run dev
```

Open the local address printed by Vite in your terminal.

## Current development status

- [x] Repository structure and shared documentation foundation
- [x] Five service folders created
- [x] React dashboard prototype added
- [ ] Insert and verify the exact approved Master Prompts for all five services
- [ ] Build functional project intake, assignment and progress tracking
- [x] Add secure backend integration scaffold and AI Studio interface for ChatGPT and Claude
- [ ] Deploy and configure the API with private provider keys
- [x] Add server-side Supabase token verification, per-user record API and RLS schema scaffold
- [ ] Add frontend sign-in/session interface and connect browser records to cloud sync
- [ ] Add audit logging, account recovery, deployment hardening and migration tools
- [ ] Complete persistent cloud storage integration and final QA workflow

**Important:** ChatGPT and Claude integration code is now scaffolded, but live API requests require deploying the separate `server/` service and configuring provider keys as private environment secrets. Never put API keys in frontend code or commit them to this public repository. Service Master Prompt files remain placeholders until the approved original prompt text is added.

## Project structure

```text
easyreach-ai-workspace/
├── app/        # Dashboard application
├── server/     # Secure API and Supabase schema scaffold
├── docs/       # Operating rules and project documentation
├── prompts/    # Shared AI instructions
└── services/   # Five service-specific modules
```

---
Built for the EasyReach Digital Studio workflow.
## Freelance Client-to-Document Workstation

A new gated workflow module is available at [`docs/freelance-workstation/`](./docs/freelance-workstation/). It includes a Google Sheets-importable client intake field template, an approval tracker, and the Master Prompt Services workflow for separate Project Proposal, Table of Contents, Manuscript Draft, and Page-by-Page Design Guide Word deliverables. Each stage is locked until explicit approval; after the design guide is approved, the workflow pauses for user-provided images and references.
