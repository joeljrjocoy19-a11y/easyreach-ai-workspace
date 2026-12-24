# AI Integration Notes — ChatGPT and Claude

## Current mode
Manual copy/paste using approved project handoff documents.

## Future mode
A secure backend may call provider APIs only after an operator triggers an approved task.

## Safeguards
- API keys remain server-side in environment variables or a secret manager.
- Never expose keys in browser code, Git history, screenshots or logs.
- Require human approval before client-facing messages, proposals and final delivery.
- Isolate client data by project and access policy.
- Log task status without unnecessary sensitive content.
- Maintain a manual fallback.
- Verify current provider API docs, model availability, pricing and terms before implementation.

No live API calls are implemented in this starter.
