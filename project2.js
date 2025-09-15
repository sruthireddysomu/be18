// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory todo store
let todos = [];

// 🎯 Add Task → POST /todos
app.post('/todos', (req, res) => {
  const { id, task, status } = req.body;
  if (!id || !task || !status) {
    return res.status(400).json({ error: 'id, task, and status are required.' });
  }

  const exists = todos.find(t => t.id === id);
  if (exists) {
    return res.status(409).json({ error: 'Task with this ID already exists.' });
  }

  const newTodo = { id, task, status };
  todos.push(newTodo);
  res.status(201).json({ ...newTodo, status: 'Task added' });
});

// 🎯 Get All Tasks → GET /todos
app.get('/todos', (req, res) => {
  res.status(200).json(todos);
});

// 🎯 Get Task by ID → GET /todos/:id
app.get('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.status(200).json(todo);
});

// 🎯 Update Task → PUT /todos/:id
app.put('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { task, status } = req.body;

  const todo = todos.find(t => t.id === id);
  if (!todo) {
    return res.status(404).json({ error: 'Task not found' });
  }

  if (task !== undefined) todo.task = task;
  if (status !== undefined) todo.status = status;

  res.status(200).json({ ...todo, status: 'Task updated' });
});

// 🎯 Delete Task → DELETE /todos/:id
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;

  todos = todos.filter(t => t.id !== id);

  if (todos.length === initialLength) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.status(200).json({ status: 'Task deleted' });
});

// 🎯 Filter by Status → GET /todos/status/:status
app.get('/todos/status/:status', (req, res) => {
  const status = req.params.status.toLowerCase();
  const filtered = todos.filter(t => t.status.toLowerCase() === status);

  res.status(200).json(filtered);
});

// 🎯 Clear All Tasks → DELETE /todos
app.delete('/todos', (req, res) => {
  todos = [];
  res.status(200).json({ status: 'All tasks cleared' });
});

// 🚀 Start server
app.listen(PORT, () => {
  console.log(`✅ Todo Task Manager API running at http://localhost:${PORT}`);
});
