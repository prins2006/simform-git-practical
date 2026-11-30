
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

// Serve frontend files
app.use(express.static(
    path.join(__dirname, "../trainee_frontend")
));

// Sample tasks
let tasks = [
    { id: 1, title: "Learn Git", completed: false },
    { id: 2, title: "Learn Node.js", completed: false }
];

let nextId = 3;

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        message: "Backend is running successfully"
    });
});

// Get all tasks
app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

// Create task
app.post("/api/tasks", (req, res) => {
    const title = req.body.title?.trim();

    if (!title) {
        return res.status(400).json({
            error: "Task title is required"
        });
    }

    const task = {
        id: nextId++,
        title,
        completed: false
    };

    tasks.push(task);

    res.status(201).json(task);
});

// Update task
app.put("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    if (typeof req.body.completed === "boolean") {
        task.completed = req.body.completed;
    }

    if (typeof req.body.title === "string") {
        const title = req.body.title.trim();

        if (!title) {
            return res.status(400).json({
                error: "Task title cannot be empty"
            });
        }

        task.title = title;
    }

    res.json(task);
});

// Delete task
app.delete("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const oldLength = tasks.length;

    tasks = tasks.filter(t => t.id !== id);

    if (tasks.length === oldLength) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    res.status(204).send();
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
