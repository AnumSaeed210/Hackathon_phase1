# Tasks: Phase I Browser Todo App

**Input**: Design documents from `/specs/001-browser-todo-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Not required for Phase I per specification

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `phase1/src/`, `phase1/static/`
- Paths shown below use the phase1 structure defined in plan.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create phase1 directory structure per implementation plan
- [ ] T002 Create phase1/requirements.txt with FastAPI and uvicorn dependencies
- [ ] T003 Initialize FastAPI application skeleton in phase1/main.py

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Create in-memory task storage (Python list) in phase1/main.py
- [ ] T005 Implement task ID counter using itertools.count() in phase1/main.py
- [ ] T006 [P] Create HTML template for UI in phase1/static/index.html
- [ ] T007 [P] Create CSS styling for UI in phase1/static/style.css
- [ ] T008 [P] Create JavaScript skeleton in phase1/static/app.js
- [ ] T009 Configure FastAPI to serve static files from phase1/static/
- [ ] T010 Configure uvicorn server to run on port 8000
- [ ] T011 Implement browser auto-launch on server startup using webbrowser module
- [ ] T012 Create root route (GET /) to serve index.html in phase1/main.py

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View All Todos (Priority: P1) 🎯 MVP

**Goal**: Display all existing tasks in a list in the browser interface

**Independent Test**: Start the application and verify a task list displays in the browser (even if empty initially)

### Implementation for User Story 1

- [ ] T013 [P] [US1] Implement GET /todos endpoint in phase1/main.py (returns empty list initially)
- [ ] T014 [US1] Implement fetchTodos() function in phase1/static/app.js
- [ ] T015 [US1] Implement renderTodos() function to display tasks in phase1/static/app.js
- [ ] T016 [US1] Call fetchTodos() and renderTodos() on page load in phase1/static/app.js
- [ ] T017 [US1] Add empty list message in phase1/static/index.html ("No tasks yet - create one above!")

**Checkpoint**: At this point, users can see the task list (empty initially)

---

## Phase 4: User Story 2 - Create New Todo (Priority: P1) 🎯 MVP

**Goal**: Allow users to create new tasks by entering a title

**Independent Test**: Enter a task title and confirm it appears in the task list

### Implementation for User Story 2

- [ ] T018 [P] [US2] Implement POST /add endpoint in phase1/main.py with title validation
- [ ] T019 [US2] Implement createTodo() function with title validation (1-500 chars, non-empty) in phase1/main.py
- [ ] T020 [US2] Return 400 error for empty or invalid titles in phase1/main.py
- [ ] T021 [US2] Implement addTask(taskTitle) function in phase1/static/app.js
- [ ] T022 [US2] Add input field for task title in phase1/static/index.html
- [ ] T023 [US2] Add "Add" button to submit new task in phase1/static/index.html
- [ ] T024 [US2] Add form submission handler in phase1/static/app.js
- [ ] T025 [US2] Call fetchTodos() and renderTodos() after successful add in phase1/static/app.js
- [ ] T026 [US2] Add error display for validation failures in phase1/static/app.js
- [ ] T027 [US2] Clear input field after successful task creation in phase1/static/app.js

**Checkpoint**: At this point, users can create new tasks and see them appear

---

## Phase 5: User Story 3 - Toggle Task Completion (Priority: P1) 🎯 MVP

**Goal**: Allow users to toggle task completion status between complete and incomplete

**Independent Test**: Toggle a task's completion status and verify the display updates

### Implementation for User Story 3

- [ ] T028 [P] [US3] Implement POST /toggle endpoint in phase1/main.py
- [ ] T029 [US3] Implement toggleTodo(id) function in phase1/main.py with 404 error for missing ID
- [ ] T030 [US3] Add checkbox/toggle button for each task in phase1/static/app.js renderTodos()
- [ ] T031 [US3] Implement toggleTask(id) function in phase1/static/app.js
- [ ] T032 [US3] Add visual distinction for completed tasks (strikethrough or color) in phase1/static/style.css
- [ ] T033 [US3] Update task display after successful toggle in phase1/static/app.js

**Checkpoint**: At this point, users can toggle task completion status

---

## Phase 6: User Story 4 - Edit Task Title (Priority: P2)

**Goal**: Allow users to edit task titles

**Independent Test**: Edit a task title and confirm the new title displays correctly

### Implementation for User Story 4

- [ ] T034 [P] [US4] Implement PUT /update endpoint in phase1/main.py
- [ ] T035 [US4] Implement updateTodo(id, task) function in phase1/main.py with title validation
- [ ] T036 [US4] Return 400 error for empty titles during edit in phase1/main.py
- [ ] T037 [US4] Return 404 error for non-existent task ID in phase1/main.py
- [ ] T038 [US4] Add "Edit" button for each task in phase1/static/app.js renderTodos()
- [ ] T039 [US4] Implement editTask(id) function in phase1/static/app.js
- [ ] T040 [US4] Add inline edit mode for task title in phase1/static/app.js
- [ ] T041 [US4] Add save/cancel buttons for edit mode in phase1/static/app.js
- [ ] T042 [US4] Call updateTodo API and refresh display in phase1/static/app.js

**Checkpoint**: At this point, users can edit task titles

---

## Phase 7: User Story 5 - Delete Task (Priority: P2)

**Goal**: Allow users to delete existing tasks

**Independent Test**: Delete a task and confirm it no longer appears in the list

### Implementation for User Story 5

- [ ] T043 [P] [US5] Implement DELETE /delete endpoint in phase1/main.py
- [ ] T044 [US5] Implement deleteTodo(id) function in phase1/main.py with 404 error for missing ID
- [ ] T045 [US5] Return success confirmation after deletion in phase1/main.py
- [ ] T046 [US5] Add "Delete" button for each task in phase1/static/app.js renderTodos()
- [ ] T047 [US5] Implement deleteTask(id) function in phase1/static/app.js
- [ ] T048 [US5] Add confirmation prompt before deletion (optional, good UX) in phase1/static/app.js
- [ ] T049 [US5] Remove task from display after successful deletion in phase1/static/app.js
- [ ] T050 [US5] Re-fetch tasks after deletion to maintain correct order in phase1/static/app.js

**Checkpoint**: At this point, users can delete tasks and see them removed

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T051 [P] Add loading states during API calls in phase1/static/app.js
- [ ] T052 [P] Improve styling for task list (spacing, colors, typography) in phase1/static/style.css
- [ ] T053 Add responsive design for mobile devices in phase1/static/style.css
- [ ] T054 [P] Add error handling for network failures in phase1/static/app.js
- [ ] T055 Add keyboard shortcuts (Enter to submit task) in phase1/static/app.js
- [ ] T056 Test all 5 user stories work independently
- [ ] T057 Run quickstart.md validation from plan.md
- [ ] T058 Verify browser auto-opens to localhost:8000
- [ ] T059 Verify data resets on server restart (Phase I constraint)
- [ ] T060 Verify no database dependencies or errors
- [ ] T061 Test edge cases: empty titles, long titles (500+ chars), special characters
- [ ] T062 Test rapid successive operations (quick creates, toggles)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - User stories can then proceed in priority order (P1 → P2)
  - User stories 1-3 (P1) should be completed before P2 stories
- **Polish (Phase 8)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - Works independently but displays tasks created
- **User Story 3 (P1)**: Can start after Foundational (Phase 2) - Operates on existing tasks (US2 provides tasks)
- **User Story 4 (P2)**: Can start after Foundational (Phase 2) - Operates on existing tasks
- **User Story 5 (P2)**: Can start after Foundational (Phase 2) - Operates on existing tasks

### Within Each User Story

- API endpoints before client-side functions
- Client-side functions before UI elements
- UI elements before event handlers
- Core implementation before integration

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, user stories can proceed in priority order
- All [P] tasks within a user story can run in parallel (T018/T021, T028/T030, T034/T038, T043/T046)
- Styling and UI tasks can be worked on in parallel with backend tasks

---

## Implementation Strategy

### MVP First (User Stories 1-3 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (View)
4. Complete Phase 4: User Story 2 (Create)
5. Complete Phase 5: User Story 3 (Toggle)
6. **STOP and VALIDATE**: Test P1 stories independently - all should work
7. Demo MVP (create, view, toggle tasks)

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 (View) → Test independently → Display works
3. Add User Story 2 (Create) → Test independently → Can add tasks
4. Add User Story 3 (Toggle) → Test independently → Can manage tasks
5. Add User Story 4 (Edit) → Test independently → Can correct mistakes
6. Add User Story 5 (Delete) → Test independently → Can clean up list
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:
1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (View)
   - Developer B: User Story 2 (Create)
   - Developer C: User Story 3 (Toggle)
3. After P1 stories complete:
   - Developer A: User Story 4 (Edit)
   - Developer B: User Story 5 (Delete)
   - Developer C: Polish and styling
4. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- P1 stories (1-3) represent the MVP - prioritize these first
- P2 stories (4-5) add polish and usability
- Phase I constraint: All data stored in RAM only - resets on restart
- Phase I constraint: No database or file storage dependencies
- Phase I constraint: Must auto-launch browser at localhost:8000
