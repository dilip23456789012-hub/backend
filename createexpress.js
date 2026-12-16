
const express = require("express");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to My Backend Server");
});

// GET request
app.get("/users", (req, res) => {
    res.json([
        { id: 1, name: "Rahul" },
        { id: 2, name: "Amit" },
        { id: 3, name: "Dilip" }
    ]);
});

// POST request
app.post("/users", (req, res) => {
    const user = req.body;

    res.status(201).json({
        message: "User added successfully",
        data: user
    });
});

// PUT request
app.put("/users/:id", (req, res) => {
    const id = req.params.id;

    res.json({
        message: "User updated successfully",
        userId: id,
        data: req.body
    });
});

// DELETE request
app.delete("/users/:id", (req, res) => {
    const id = req.params.id;

    res.json({
        message: "User deleted successfully",
        userId: id
    });
});

// // Start server
// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });
