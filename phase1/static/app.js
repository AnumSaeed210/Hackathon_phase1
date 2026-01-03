// Phase I Browser Todo App - Client-side logic

// Task list container
const taskListElement = document.getElementById('taskList');
const errorElement = document.getElementById('error');
const taskInput = document.getElementById('taskInput');

// Add Enter key listener for task input
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Fetch all tasks from API
async function fetchTodos() {
    try {
        const response = await fetch('/todos');
        if (!response.ok) {
            throw new Error('Failed to fetch tasks');
        }
        const tasks = await response.json();
        return tasks;
    } catch (error) {
        showError('Network error: Could not fetch tasks');
        console.error('Fetch error:', error);
        return [];
    }
}

// Render tasks to DOM
function renderTodos(tasks) {
    // Clear task list
    taskListElement.innerHTML = '';

    // Check if empty
    if (tasks.length === 0) {
        taskListElement.innerHTML = '<p class="empty-message">No tasks yet - create one above!</p>';
        return;
    }

    // Create task elements
    tasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'task' + (task.done ? ' completed' : '');
        taskElement.setAttribute('data-id', task.id);

        taskElement.innerHTML = '
            <input type="checkbox" class="task-checkbox" ' + (task.done ? 'checked' : '') + '
                   onclick="toggleTask(' + task.id + ')" />
            <span class="task-title">' + escapeHtml(task.title) + '</span>
            <div class="task-actions">
                <button class="edit-btn" onclick="editTask(' + task.id + ')">Edit</button>
                <button class="delete-btn" onclick="deleteTask(' + task.id + ')">Delete</button>
            </div>
        ';

        taskListElement.appendChild(taskElement);
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show error message
function showError(message) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    setTimeout(() => {
        errorElement.style.display = 'none';
    }, 5000);
}

// Add a new task
async function addTask() {
    const taskTitle = taskInput.value.trim();

    // Client-side validation
    if (!taskTitle) {
        showError('Please enter a task title');
        return;
    }

    if (taskTitle.length > 500) {
        showError('Task title must be 500 characters or less');
        return;
    }

    try {
        const response = await fetch('/add?task=' + encodeURIComponent(taskTitle), {
            method: 'POST'
        });

        if (!response.ok) {
            const error = await response.json();
            showError(error.detail || 'Failed to add task');
            return;
        }

        // Clear input and refresh
        taskInput.value = '';
        const tasks = await fetchTodos();
        renderTodos(tasks);
    } catch (error) {
        showError('Network error: Could not add task');
        console.error('Add error:', error);
    }
}

// Toggle task completion
async function toggleTask(id) {
    try {
        const response = await fetch('/toggle?id=' + id, {
            method: 'POST'
        });

        if (!response.ok) {
            const error = await response.json();
            showError(error.detail || 'Failed to toggle task');
            return;
        }

        // Refresh task list
        const tasks = await fetchTodos();
        renderTodos(tasks);
    } catch (error) {
        showError('Network error: Could not toggle task');
        console.error('Toggle error:', error);
    }
}

// Edit a task
let editingTaskId = null;

async function editTask(id) {
    const taskElement = document.querySelector('[data-id="' + id + '"]');
    const titleElement = taskElement.querySelector('.task-title');
    const currentTitle = titleElement.textContent;

    // Replace title span with input
    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'task-edit-input';
    editInput.value = currentTitle;
    editInput.maxLength = 500;

    // Replace actions with save/cancel buttons
    const actionsElement = taskElement.querySelector('.task-actions');
    actionsElement.innerHTML = '
        <button class="save-btn" onclick="saveEdit(' + id + ')">Save</button>
        <button class="cancel-btn" onclick="cancelEdit(' + id + ')">Cancel</button>
    ';

    // Replace title with input
    taskElement.replaceChild(editInput, titleElement);
    editInput.focus();
    editingTaskId = id;

    // Enter key to save
    editInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            saveEdit(id);
        }
    });
}

async function saveEdit(id) {
    const taskElement = document.querySelector('[data-id="' + id + '"]');
    const editInput = taskElement.querySelector('.task-edit-input');
    const newTitle = editInput.value.trim();

    // Validation
    if (!newTitle) {
        showError('Title cannot be empty');
        return;
    }

    if (newTitle.length > 500) {
        showError('Title must be 500 characters or less');
        return;
    }

    try {
        const response = await fetch('/update?id=' + id + '&task=' + encodeURIComponent(newTitle), {
            method: 'PUT'
        });

        if (!response.ok) {
            const error = await response.json();
            showError(error.detail || 'Failed to update task');
            return;
        }

        // Refresh task list
        editingTaskId = null;
        const tasks = await fetchTodos();
        renderTodos(tasks);
    } catch (error) {
        showError('Network error: Could not update task');
        console.error('Update error:', error);
    }
}

function cancelEdit(id) {
    editingTaskId = null;
    // Refresh to cancel edit mode
    fetchTodos().then(tasks => renderTodos(tasks));
}

// Delete a task
async function deleteTask(id) {
    // Confirm before deletion
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        const response = await fetch('/delete?id=' + id, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const error = await response.json();
            showError(error.detail || 'Failed to delete task');
            return;
        }

        // Refresh task list
        const tasks = await fetchTodos();
        renderTodos(tasks);
    } catch (error) {
        showError('Network error: Could not delete task');
        console.error('Delete error:', error);
    }
}

// Initialize: fetch and render tasks on page load
fetchTodos().then(tasks => renderTodos(tasks));
