import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// In-memory data (resets when the server restarts)
let nextId = 4;
let tasks = [
  { id: 1, text: "Reply to emails", done: false },
  { id: 2, text: "Go for a walk", done: true },
  { id: 3, text: "Read one chapter", done: false },
];

// List all tasks
app.get("/api/tasks", (req, res) => res.json(tasks));

// Add a task
app.post("/api/tasks", (req, res) => {
  const text = (req.body.text || "").trim();
  if (!text) return res.status(400).json({ error: "Task text is required." });
  const task = { id: nextId++, text, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

// Toggle done / edit text
app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found." });
  if (typeof req.body.done === "boolean") task.done = req.body.done;
  if (typeof req.body.text === "string" && req.body.text.trim()) {
    task.text = req.body.text.trim();
  }
  res.json(task);
});

// Delete a task
app.delete("/api/tasks/:id", (req, res) => {
  const before = tasks.length;
  tasks = tasks.filter((t) => t.id !== Number(req.params.id));
  if (tasks.length === before) {
    return res.status(404).json({ error: "Task not found." });
  }
  res.status(204).end();
});

// In production, serve the built React app
if (process.env.NODE_ENV === "production") {
  const dist = path.join(__dirname, "../client/dist");
  app.use(express.static(dist));
  app.get("*", (req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
