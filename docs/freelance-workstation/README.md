# Freelance Client-to-Document Workstation

A dedicated workflow module for turning client intake information into approved, professionally developed business documents.

## Modules

1. **Client Information Analyzer** — Google Sheets-compatible intake and analysis register. It organizes client answers, flags missing or conflicting information, classifies the primary service, and records follow-up questions. It must not invent facts.
2. **Master Prompt Services** — controlled document-generation workflow producing four separate Word deliverables:
   - Project Proposal (.docx)
   - Table of Contents (.docx)
   - Manuscript Draft (.docx)
   - Page-by-Page Design Guide (.docx)

## Mandatory approval gates

The workflow is sequential. The next stage must not begin until the user/client explicitly approves the current stage.

| Stage | Output | Gate |
|---|---|---|
| 0 | Client intake analysis | Confirm the analysis and resolve critical missing information |
| 1 | Project Proposal.docx | Explicit approval required |
| 2 | Table of Contents.docx | Explicit approval required |
| 3 | Manuscript Draft.docx | Explicit approval required |
| 4 | Page-by-Page Design Guide.docx | Explicit approval required |
| 5 | Reference and image collection | Wait for user to provide images, brand assets, and visual references |
| 6 | Final production brief / final output | Begin only after reference review and approval |

## Core operating rules

- Keep the four Word documents separate.
- Do not combine stages into one document unless explicitly requested.
- Present one stage at a time.
- After delivering a stage, stop and request approval or corrections.
- Do not draft the next stage while approval is pending.
- After the Page-by-Page Design Guide is approved, pause for user-supplied images/references.
- Do not create the final designed file until the user has supplied or confirmed the required visual assets and references.
- Track assumptions, client-supplied facts, unresolved questions, and approved decisions separately.
- Preserve the approved content when moving between stages; changes require a recorded revision.
- Apply the Service Scope Separation and Overlap Prevention rules before proposing deliverables.
- Run the documented QA checklist on every final Word or designed file.

## Service categories

The five core categories are Business Documentation, Customer Experience Materials, Business Operations Manual, Company Profile, and Business Plan. The analyzer must identify the primary category and flag cross-category deliverables for separate approval.

## Current implementation note

The CSV template in this folder can be imported into Google Sheets. It is a starter schema, not a live Google Sheets connection. The Word outputs are specified as .docx deliverables; generation and file delivery must be implemented or performed through an available document-generation workflow.
