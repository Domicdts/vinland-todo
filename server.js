const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Enable support for reading JSON data from the frontend
app.use(express.json());

// We tell the server: "Automatically serve all files from our folder" (html, css, js)
app.use(express.static(path.join(__dirname)));

// Our temporary database
let todos = [];

//Endpoint #1 Give the frontend a list of all tasks
app.get('/api/todos', (req, res) => {
    res.json(todos);
});

//Endpoint #2  Accept a new task from the frontend and save it
app.post('/api/todos', (req, res) => {
    const newTodo = {
        id: Date.now(), // Unique ID (time in milliseconds)
        text: req.body.text // The text sent by the front-end
    };
    
    todos.push(newTodo); // put an array
    res.status(201).json(newTodo); // We respond: "Successfully created"
});

// Start the server
app.listen(PORT, () => {
    console.log('Сервер запущен! Открой в браузере: http://localhost:${PORT}');
});

// Endpoint #3: Delete a task by its unique ID
// The ':id' icon means that the frontend will send a specific task number directly in the address (for example, /api/todos/1715674)\
app.delete('/api/todos/:id', (req, res) => {
    //Extract the ID from the address bar.
    //Since everything from the address comes in text form, we convert it into a number using Number()
    const todoId = Number(req.params.id);

    // Rewriting our task array
    // The .filter() function takes the old array and leaves in it ONLY those tasks that
    // whose ID does NOT match the one we want to delete. This means the task we need simply crashes.
    todos = todos.filter(todo => todo.id !== todoId);

    // We respond to the frontend: "Everything is ready, the task was deleted successfully" (We send a 200 OK status)
    res.status(200).json({ succes: true });
});