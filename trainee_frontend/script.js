
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// Fetch tasks from backend
async function getTasks() {
    try {
        const response = await fetch("/api/tasks");

        if (!response.ok) {
            throw new Error("Unable to fetch tasks");
        }

        const tasks = await response.json();

        displayTasks(tasks);
    } catch (error) {
        message.textContent = error.message;
    }
}

// Display tasks
function displayTasks(tasks) {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            updateTask(task.id, checkbox.checked);
        });

        const span = document.createElement("span");
        span.textContent = task.title;

        if (task.completed) {
            span.classList.add("completed");
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        li.append(checkbox, span, deleteButton);

        taskList.appendChild(li);
    });
}

// Add new task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) return;

    try {
        const response = await fetch("/api/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Unable to add task");
        }

        taskInput.value = "";
        message.textContent = "Task added successfully!";

        getTasks();
    } catch (error) {
        message.textContent = error.message;
    }
});

// Update task
async function updateTask(id, completed) {
    try {
        await fetch(`/api/tasks/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ completed })
        });

        getTasks();
    } catch (error) {
        message.textContent = error.message;
    }
}

// Delete task
async function deleteTask(id) {
    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        message.textContent = "Task deleted successfully!";

        getTasks();
    } catch (error) {
        message.textContent = error.message;
    }
}

// Load tasks when page opens
getTasks();
