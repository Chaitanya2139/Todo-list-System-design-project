const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./Task');

const app = express();
app.use(cors());
app.use(express.json());


// Connect to your DB (Local or Atlas)
mongoose.connect('mongodb://localhost:27017/todo_design');

// 1. GET (Read All)
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// 2. POST (Create)
app.post('/tasks', async (req, res) => {
    const newTask = new Task(req.body);
    await newTask.save();
    res.json(newTask);
});

// 3. PUT (Update Status or Description)
app.put('/tasks/:id', async (req, res) => {
    const { status, description } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
        req.params.id, 
        { status, description }, 
        { new: true } // Returns the modified document
    );
    res.json(updatedTask);
});

// 4. DELETE (Remove Task)
app.delete('/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted successfully" });
});

app.listen(8080, () => console.log("Server running on port 8080"));