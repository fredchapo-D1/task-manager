const express = require('express');

const app = express();

app.use(express.json());

let users = [];
let tasks = [];

// REGISTER
app.post('/register', (req, res) => {
  const user = req.body;

  const existingUser = users.find(u => u.email === user.email);

  if (existingUser) {
    return res.json({ message: "User already exists" });
  }

  users.push(user);

  res.json({
    message: "User registered",
    users: users
  });
});

// LOGIN
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);

  if (!user) {
    return res.json({ message: "User not found" });
  }

  if (user.password !== password) {
    return res.json({ message: "Invalid password" });
  }

  res.json({
    message: "Login successful",
    user: user
  });
});
app.post('/tasks', (req, res) => {
  const { email, title, category, deadline } = req.body;

  const task = {
    email,
    title,
    category,
    deadline,
    completed: false
  };

  tasks.push(task);

  res.json({
    message: "Task created",
    tasks: tasks
  });
});
app.get('/tasks/:email', (req, res) => {
  const email = req.params.email;

  const userTasks = tasks.filter(task => task.email === email);

  res.json(userTasks);
});

// HOME
app.get('/', (req, res) => {
  res.send('Task Manager API is running');
});

app.put('/tasks/:index', (req, res) => {
  const index = req.params.index;

  if (!tasks[index]) {
    return res.json({ message: "Task not found" });
  }

  // update task
  tasks[index] = {
    ...tasks[index],
    ...req.body
  };

  res.json({
    message: "Task updated",
    tasks: tasks
  });
});
app.delete('/tasks/:index', (req, res) => {
  const index = req.params.index;

  if (!tasks[index]) {
    return res.json({ message: "Task not found" });
  }

  tasks.splice(index, 1); // remove task

  res.json({
    message: "Task deleted",
    tasks: tasks
  });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
