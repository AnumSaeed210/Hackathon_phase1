# API Usage Guide: Phase I Todo App

**Version**: 1.0.0
**Base URL**: `http://localhost:8000`
**Auth**: None (Phase I is single-user, ephemeral)

## Quick Start

1. Start the server (see [quickstart.md](../quickstart.md))
2. Browser auto-opens to `http://localhost:8000`
3. UI uses these endpoints under the hood

## Endpoint Reference

### GET /

Serves the main application UI (HTML/CSS/JS).

**Usage**:
```bash
curl http://localhost:8000/
```

**Response**: HTML page

---

### GET /todos

Retrieve all tasks in creation order.

**Usage**:
```bash
curl http://localhost:8000/todos
```

**Response** (200 OK):
```json
[
  {"id": 1, "title": "Buy groceries", "done": false},
  {"id": 2, "title": "Write documentation", "done": true}
]
```

---

### POST /add

Create a new task.

**Query Parameters**:
- `task` (required): Task title (1-500 characters, trimmed)

**Usage**:
```bash
curl -X POST "http://localhost:8000/add?task=Buy%20groceries"
```

**JavaScript Example**:
```javascript
fetch('/add?task=' + encodeURIComponent('Buy groceries'))
  .then(r => r.json())
  .then(data => console.log(data));
```

**Response** (200 OK):
```json
{"id": 1, "title": "Buy groceries", "done": false}
```

**Error** (400 Bad Request):
```json
{"error": "Title cannot be empty"}
```

---

### PUT /update

Update an existing task's title.

**Query Parameters**:
- `id` (required): Task ID (integer >= 1)
- `task` (required): New title (1-500 characters, trimmed)

**Usage**:
```bash
curl -X PUT "http://localhost:8000/update?id=1&task=Buy%20milk"
```

**JavaScript Example**:
```javascript
fetch('/update?id=1&task=' + encodeURIComponent('Buy milk'), {method: 'PUT'})
  .then(r => r.json())
  .then(data => console.log(data));
```

**Response** (200 OK):
```json
{"id": 1, "title": "Buy milk", "done": false}
```

**Error** (404 Not Found):
```json
{"error": "Task not found"}
```

---

### POST /toggle

Toggle a task's completion status.

**Query Parameters**:
- `id` (required): Task ID (integer >= 1)

**Usage**:
```bash
curl -X POST "http://localhost:8000/toggle?id=1"
```

**JavaScript Example**:
```javascript
fetch('/toggle?id=1', {method: 'POST'})
  .then(r => r.json())
  .then(data => console.log(data));
```

**Response** (200 OK):
```json
{"id": 1, "title": "Buy groceries", "done": true}
```

**Error** (404 Not Found):
```json
{"error": "Task not found"}
```

---

### DELETE /delete

Permanently remove a task.

**Query Parameters**:
- `id` (required): Task ID (integer >= 1)

**Usage**:
```bash
curl -X DELETE "http://localhost:8000/delete?id=1"
```

**JavaScript Example**:
```javascript
fetch('/delete?id=1', {method: 'DELETE'})
  .then(r => r.json())
  .then(data => console.log(data));
```

**Response** (200 OK):
```json
{"success": true, "message": "Task deleted"}
```

**Error** (404 Not Found):
```json
{"error": "Task not found"}
```

---

## Error Handling

All endpoints may return errors:

| Status Code | Meaning | Example Message |
|-------------|---------|-----------------|
| 200 | Success | (varies by endpoint) |
| 400 | Bad Request | "Title cannot be empty", "Invalid task ID" |
| 404 | Not Found | "Task not found" |

**JavaScript Error Handling Example**:
```javascript
fetch('/toggle?id=999', {method: 'POST'})
  .then(r => {
    if (!r.ok) {
      return r.json().then(err => { throw err.error; });
    }
    return r.json();
  })
  .then(data => console.log('Success:', data))
  .catch(err => console.error('Error:', err));
```

---

## Interactive API Documentation

FastAPI provides interactive docs at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

These allow you to test endpoints directly from the browser.
