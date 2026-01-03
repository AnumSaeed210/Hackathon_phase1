# Phase 0 Research: Phase I Browser Todo App

**Date**: 2026-01-03
**Purpose**: Technical research and decision rationale for implementation

## Technical Decisions

### Decision 1: Use Python list for in-memory storage

**Rationale**:
- Fastest and simplest approach for ephemeral Phase I storage
- No serialization overhead
- Native Python data structures for CRUD operations
- Matches constitution requirement for RAM-only storage

**Alternatives considered**:
- Dictionary with task IDs as keys: Faster lookups but harder to maintain order
- In-memory SQLite: Overkill for Phase I, violates "no database" spirit
- Third-party in-memory stores (Redis): Adds unnecessary dependency

### Decision 2: FastAPI over Flask or Django

**Rationale**:
- Built-in OpenAPI documentation at `/docs`
- Type hints for better IDE support and validation
- Async support (though not used in Phase I) enables future scaling
- Minimal boilerplate compared to Django
- Excellent automatic request/response validation via Pydantic

**Alternatives considered**:
- Flask: More flexible, but requires more manual validation setup
- Django: Too heavyweight for single-page Phase I app
- Tornado: More complex async model, unnecessary overhead

### Decision 3: REST API with query parameters

**Rationale**:
- Simple and predictable
- Easy to test with browser or curl
- No need for request body parsing for most operations
- Client-side JavaScript `fetch()` handles naturally

**Alternatives considered**:
- JSON request bodies: More verbose for simple operations
- GraphQL: Overkill for simple CRUD
- WebSocket: Not needed for request/response pattern

### Decision 4: Vanilla JavaScript + fetch() API

**Rationale**:
- No build step required (no npm/webpack)
- Browser-native, works everywhere
- Simple DOM manipulation sufficient for Phase I
- Keeps dependencies minimal

**Alternatives considered**:
- React/Vue: Requires build tooling, overkill for Phase I
- jQuery: Legacy library, vanilla JS sufficient
- HTMX: Interesting but adds learning curve for Phase I

### Decision 5: Auto-launch browser via webbrowser module

**Rationale**:
- Built-in Python standard library (no extra dependency)
- Cross-platform (Windows/macOS/Linux)
- Simple one-line integration in FastAPI startup event

**Alternatives considered**:
- os.startfile (Windows-only): Not portable
- Manual browser opening: Fails constitution auto-launch requirement
- FastAPI OpenAPI docs only: Doesn't meet full UI requirement

## Best Practices Applied

### FastAPI Patterns
- Use Pydantic models for request/response validation
- Implement proper HTTP status codes (200, 400, 404, etc.)
- Handle CORS if needed (not required for localhost-only Phase I)
- Use async route handlers for future scalability (async/await syntax)

### Security Considerations (Phase I)
- HTML escape task titles to prevent XSS (render as text content)
- Validate task title length (500 char max per spec assumptions)
- Strip whitespace from task titles
- Reject empty or whitespace-only titles

### Error Handling
- Return 400 Bad Request for invalid input (empty titles, non-existent IDs)
- Return 404 Not Found for missing tasks on delete/update/toggle
- Return descriptive error messages in response body
- Client-side JavaScript displays error feedback to user

### UI/UX Patterns
- Show empty list message when no tasks exist
- Visual distinction for completed tasks (strikethrough or different color)
- Immediate DOM updates after API operations
- Clear action buttons for each task (edit, delete, toggle)

## Edge Cases and Mitigations

### Edge Case 1: Rapid successive operations
**Mitigation**: JavaScript awaits each fetch before re-enabling buttons, preventing race conditions

### Edge Case 2: Extremely long task titles
**Mitigation**: Server-side validation (500 char max), CSS truncation with ellipsis

### Edge Case 3: Special characters/HTML in titles
**Mitigation**: Render as textContent (DOM API) not innerHTML, prevents XSS

### Edge Case 4: Task ID collisions
**Mitigation**: Use Python's `uuid.uuid4()` or incrementing integer with `itertools.count()`

### Edge Case 5: Server restart data loss
**Mitigation**: Documented behavior (per constitution). Phase II will add persistence.

## Performance Considerations

### Startup Time
- Target <5s to browser launch
- uvicorn "reload" option may increase startup (dev mode only)
- Production uses `uvicorn.run()` without reload

### Response Time
- Target <2s for all operations
- In-memory storage ensures O(1) for add/delete/toggle
- List iteration for view: O(n), acceptable for <100 tasks

### Memory Usage
- Python list overhead minimal (<1MB for <1000 tasks)
- No memory leaks with proper cleanup (not an issue for ephemeral storage)

## No Unresolved Clarifications

All technical questions from plan.md were resolved through research. No NEEDS CLARIFICATION remain.
