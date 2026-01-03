"""
Phase I Console Todo App
In-memory task management for terminal/console interface
Stores tasks only in RAM - data resets on restart
"""

# In-memory task storage
# Each task: {"id": int, "title": str, "done": bool}
tasks = []
task_id_counter = 1


def display_menu():
    """Display main menu options"""
    print("\n" + "=" * 50)
    print("  PHASE I CONSOLE TODO APP")
    print("  Tasks stored in RAM only")
    print("=" * 50)
    print("  1. Add Todo")
    print("  2. View Todos")
    print("  3. Update/Edit Todo")
    print("  4. Toggle Complete/Incomplete")
    print("  5. Delete Todo")
    print("  6. Exit")
    print("=" * 50)


def add_todo():
    """Add a new task to list"""
    global task_id_counter

    print("\n--- Add Todo ---")
    title = input("Enter task title: ").strip()

    # Validate input
    if not title:
        print("Error: Task title cannot be empty!")
        return

    if len(title) > 500:
        print("Error: Task title must be 500 characters or less!")
        return

    # Create new task
    new_task = {
        "id": task_id_counter,
        "title": title,
        "done": False
    }
    tasks.append(new_task)
    task_id_counter += 1

    print(f"Task added successfully! (ID: {new_task['id']})")


def view_todos():
    """Display all tasks"""
    print("\n--- View Todos ---")

    if not tasks:
        print("No tasks yet - create one!")
        return

    print(f"\nTotal tasks: {len(tasks)}\n")

    for task in tasks:
        status = "[X]" if task["done"] else "[ ]"
        title_display = task["title"]
        print(f"  [{task['id']}] {status} {title_display}")


def update_todo():
    """Update an existing task title"""
    print("\n--- Update Todo ---")

    if not tasks:
        print("No tasks to update!")
        return

    # Show tasks first
    view_todos()

    # Get task ID
    try:
        task_id = int(input("\nEnter task ID to update: "))
    except ValueError:
        print("Error: Invalid task ID!")
        return

    # Find task
    task = None
    for t in tasks:
        if t["id"] == task_id:
            task = t
            break

    if not task:
        print(f"Error: Task with ID {task_id} not found!")
        return

    # Get new title
    print(f"Current title: {task['title']}")
    new_title = input("Enter new title (or press Enter to cancel): ").strip()

    if not new_title:
        print("Update cancelled.")
        return

    if len(new_title) > 500:
        print("Error: Task title must be 500 characters or less!")
        return

    # Update task
    task["title"] = new_title
    print("Task updated successfully!")


def toggle_todo():
    """Toggle a task between complete and incomplete"""
    print("\n--- Toggle Complete/Incomplete ---")

    if not tasks:
        print("No tasks to toggle!")
        return

    # Show tasks first
    view_todos()

    # Get task ID
    try:
        task_id = int(input("\nEnter task ID to toggle: "))
    except ValueError:
        print("Error: Invalid task ID!")
        return

    # Find task
    task = None
    for t in tasks:
        if t["id"] == task_id:
            task = t
            break

    if not task:
        print(f"Error: Task with ID {task_id} not found!")
        return

    # Toggle status
    task["done"] = not task["done"]
    status = "complete" if task["done"] else "incomplete"
    print(f"Task marked as {status}!")


def delete_todo():
    """Delete a task from list"""
    print("\n--- Delete Todo ---")

    if not tasks:
        print("No tasks to delete!")
        return

    # Show tasks first
    view_todos()

    # Get task ID
    try:
        task_id = int(input("\nEnter task ID to delete: "))
    except ValueError:
        print("Error: Invalid task ID!")
        return

    # Find task index
    task_index = -1
    for i, t in enumerate(tasks):
        if t["id"] == task_id:
            task_index = i
            break

    if task_index == -1:
        print(f"Error: Task with ID {task_id} not found!")
        return

    # Confirm deletion
    task = tasks[task_index]
    confirm = input(f"Delete '{task['title']}'? (y/n): ").strip().lower()

    if confirm == 'y':
        deleted_task = tasks.pop(task_index)
        print(f"Task deleted successfully! (ID: {deleted_task['id']})")
    else:
        print("Deletion cancelled.")


def run():
    """Main application loop"""
    print("\nStarting Phase I Console Todo App...")

    while True:
        display_menu()

        # Get user choice
        choice = input("\nEnter your choice (1-6): ").strip()

        # Process choice
        if choice == "1":
            add_todo()
        elif choice == "2":
            view_todos()
        elif choice == "3":
            update_todo()
        elif choice == "4":
            toggle_todo()
        elif choice == "5":
            delete_todo()
        elif choice == "6":
            print("\nGoodbye! All tasks have been cleared from RAM.")
            break
        else:
            print("Error: Invalid choice! Please enter a number from 1-6.")


if __name__ == "__main__":
    try:
        run()
    except KeyboardInterrupt:
        print("\n\nExiting... (Tasks cleared from RAM)")
    except Exception as e:
        print(f"\nAn error occurred: {e}")
