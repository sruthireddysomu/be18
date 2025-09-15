// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory student store
let students = [];

// 🎯 Add Student → POST /students
app.post('/students', (req, res) => {
  const { id, name, grade } = req.body;
  if (!id || !name || grade === undefined) {
    return res.status(400).json({ error: 'id, name, and grade are required.' });
  }

  const exists = students.find(s => s.id === id);
  if (exists) {
    return res.status(409).json({ error: 'Student with this ID already exists.' });
  }

  const newStudent = { id, name, grade };
  students.push(newStudent);
  res.status(201).json({ ...newStudent, status: 'Student added' });
});

// 🎯 Get All Students → GET /students
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// 🎯 Get Student by ID → GET /students/:id
app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  res.status(200).json(student);
});

// 🎯 Update Student Grade → PUT /students/:id
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { grade } = req.body;

  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  if (grade === undefined) {
    return res.status(400).json({ error: 'New grade is required.' });
  }

  student.grade = grade;
  res.status(200).json({ ...student, status: 'Grade updated' });
});

// 🎯 Delete Student by ID → DELETE /students/:id
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = students.length;

  students = students.filter(s => s.id !== id);

  if (students.length === initialLength) {
    return res.status(404).json({ error: 'Student not found' });
  }

  res.status(200).json({ status: 'Student deleted' });
});

// 🎯 Search by Name → GET /students/search/:name
app.get('/students/search/:name', (req, res) => {
  const name = req.params.name.toLowerCase();
  const matches = students.filter(s => s.name.toLowerCase().includes(name));

  res.status(200).json(matches);
});

// 🎯 Class Strength → GET /students/count
app.get('/students/count', (req, res) => {
  res.status(200).json({ count: students.length });
});

// 🎯 Pass/Fail Check → GET /students/passfail/:id
app.get('/students/passfail/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  const status = student.grade >= 40 ? 'Pass' : 'Fail';
  res.status(200).json({ id: student.id, name: student.name, grade: student.grade, result: status });
});

// 🚀 Start server
app.listen(PORT, () => {
  console.log(`🎓 Student Management API running at http://localhost:${PORT}`);
});
