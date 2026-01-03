# Quickstart: Phase I Browser Todo App

**Purpose**: Get the todo application running in 5 minutes or less
**Requirements**: Python 3.13+, web browser
**Storage**: In-memory RAM only (data resets on restart)

## Prerequisites

1. **Python 3.13+** installed
   ```bash
   python --version  # Should be 3.13 or higher
   ```

2. **pip** (Python package manager) available
   ```bash
   pip --version
   ```

## Installation

### 1. Create Phase I Directory

Navigate to project root and create the phase structure:

```bash
# From repository root
mkdir phase1
cd phase1
```

### 2. Create requirements.txt

Create `phase1/requirements.txt`:
```text
fastapi>=0.104.0
uvicorn[standard]>=0.24.0
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

Expected output:
```
Successfully installed fastapi-... uvicorn-...
```

## Running the Application

### Start the Server

```bash
uvicorn main:app --reload --port 8000
```

**What happens**:
1. FastAPI server starts on port 8000
2. Browser automatically opens to `http://localhost:8000`
3. Interactive API docs available at `http://localhost:8000/docs`

### Verify It's Working

When the browser opens, you should see:
- An input field to enter new tasks
- A list of tasks (empty initially)
- Buttons to edit, delete, and toggle tasks

Test creating a task:
1. Type "Buy groceries" in the input field
2. Click "Add" or press Enter
3. Task appears in the list below

## Basic Usage

### Create a Task
1. Enter task title (e.g., "Write documentation")
2. Click "Add" or press Enter
3. Task appears with "incomplete" status

### Mark Task Complete
1. Click the checkbox or "Toggle" button next to a task
2. Task becomes visually marked (strikethrough or color change)
3. Click again to mark incomplete

### Edit a Task
1. Click "Edit" button on a task
2. Modify the title in the edit field
3. Save changes (or cancel to keep original)

### Delete a Task
1. Click "Delete" button on a task
2. Task is removed from the list (cannot be undone)

### View All Tasks
All tasks display on the main page in creation order.

## Stopping the Server

Press `Ctrl+C` in the terminal where the server is running.

**Important**: All tasks are stored in RAM. They will be lost when the server stops (per Phase I design).

## Common Issues

### Port 8000 Already in Use

**Error**: `Address already in use`

**Solution**: Kill the process using port 8000 or use a different port:
```bash
uvicorn main:app --port 8001
```
Then open `http://localhost:8001`

### Module Not Found Errors

**Error**: `ModuleNotFoundError: No module named 'fastapi'`

**Solution**: Ensure you installed dependencies:
```bash
cd phase1
pip install -r requirements.txt
```

### Browser Doesn't Auto-Open

If browser doesn't open automatically:
1. Manually navigate to `http://localhost:8000`
2. Check server is running (no errors in terminal)

## Testing the API Manually

You can test endpoints with curl or the interactive docs:

### Interactive Docs
Visit: `http://localhost:8000/docs`

### Using curl

```bash
# Get all tasks
curl http://localhost:8000/todos

# Add a task
curl -X POST "http://localhost:8000/add?task=Test%20task"

# Toggle task 1
curl -X POST "http://localhost:8000/toggle?id=1"

# Update task 1
curl -X PUT "http://localhost:8000/update?id=1&task=Updated%20title"

# Delete task 1
curl -X DELETE "http://localhost:8000/delete?id=1"
```

## File Structure

After installation, your `phase1/` directory should contain:

```
phase1/
├── main.py              # FastAPI application (you'll create this)
├── requirements.txt     # Dependencies (created above)
├── static/
│   ├── index.html       # UI HTML (you'll create this)
│   ├── style.css        # Styling (you'll create this)
│   └── app.js          # Client-side logic (you'll create this)
└── README.md           # This file
```

**Note**: Implementation files (`main.py`, `static/`) will be created by Claude Code during `/sp.implement` phase. This quickstart prepares the environment.

## Next Steps

1. ✅ Environment ready (completed above)
2. **Run `/sp.tasks`**: Generate implementation tasks
3. **Run `/sp.implement`**: Execute tasks via Claude Code
4. **Test**: Verify all 5 features work independently

## Validation Checklist

After implementation, verify:
- [ ] Server starts without errors
- [ ] Browser auto-opens to `http://localhost:8000`
- [ ] Can create tasks
- [ ] Can view tasks
- [ ] Can toggle task completion
- [ ] Can edit task titles
- [ ] Can delete tasks
- [ ] Data resets when server restarts (check by stopping/starting)
- [ ] No database errors or dependencies
- [ ] Interactive API docs work at `/docs`

All items should pass ✅ before considering Phase I complete.
