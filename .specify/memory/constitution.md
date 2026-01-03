<!--
Sync Impact Report:
- Version change: None (initial version: 1.0.0)
- Modified principles: N/A (initial creation)
- Added sections: All sections
- Removed sections: None
- Templates requiring updates:
  - ✅ plan-template.md (aligned with User-First Execution and Ephemeral Storage)
  - ✅ spec-template.md (aligned with Spec-Driven Development)
  - ✅ tasks-template.md (aligned with Modularity & Isolation)
  - ✅ No command files found to update
- Follow-up TODOs: None
-->

# AI-Native Todo Hackathon Constitution

## Core Principles

### I. User-First Execution
Phase I must run in a browser interface while storing todos in memory (RAM). User experience takes precedence over technical purity.

### II. Spec-Driven Development (SDD)
No feature or code implementation is allowed before spec approval. Specifications must define user value, acceptance criteria, and measurable outcomes before any planning or implementation begins.

### III. Ephemeral Storage Guarantee (Phase I)
No database or persistent storage dependency in Phase I. Data resets on restart. This constraint is non-negotiable for Phase I to ensure rapid iteration without infrastructure complexity.

### IV. Modularity & Isolation
Each phase must live in its own sub-folder. Shared logic goes in `common/`. This ensures phases can be developed, tested, and deployed independently without coupling between phases.

### V. Progressive Scaling
Begin lightweight, evolve to full-stack, AI, local K8s, and cloud deployments. Each phase builds incrementally on previous work without requiring rewrites.

### VI. Browser-Only UI (Phase I)
No terminal-console UI is allowed in Phase I. All user interaction must occur through the browser interface served at `localhost:8000`.

## Phase I Standards

- **Backend**: Python FastAPI using in-memory list storage
- **Frontend**: Minimal HTML/CSS/JS served by FastAPI
- **Auto-Launch**: Browser must automatically open at `localhost:8000` when server starts
- **Documentation**: Each phase must include a `spec.md` file documenting all features
- **Code Quality**: Code must be readable, independently runnable, and extensible for future phases

## Phase I Constraints

- Phase I must:
  - Open in browser at `localhost:8000`
  - Store todos only in RAM
  - Not call or require any database
  - Reset data when the server restarts
- Database integration is only allowed starting **Phase II**
- Shared utilities may be imported via:
  ```python
  from common.utils import X
  ```

## Phase Scope Boundaries

- **Phase I**: Browser UI with in-memory storage (current)
- **Phase II**: Persistent storage (database/files) - not yet specified
- **Phase III**: AI integration - not yet specified
- **Phase IV**: Local K8s deployment - not yet specified
- **Phase V**: Cloud deployment - not yet specified

## Governance

- This constitution supersedes all other project practices
- Amendments require documentation, approval, and migration plan
- All feature specifications must reference this constitution for constraints
- Constitution Check in implementation plans must verify compliance before proceeding
- Any deviation from Phase I constraints (e.g., database usage) requires explicit ADR approval

**Version**: 1.0.0 | **Ratified**: 2026-01-03 | **Last Amended**: 2026-01-03
