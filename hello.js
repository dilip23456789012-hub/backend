const express = require("express");

const app = express();

app.use(express.json());

// GET request
app.get("/users", (req, res) => {
    res.send("Getting all users");
});

// POST request
app.post("/users", (req, res) => {
    res.status(201).json({
        message: "User created successfully",
        user: req.body
    });
});

// GET students
app.get("/students", (req, res) => {
    res.status(200).json({
        message: "All students",
        students: ["Rahul", "Amit", "Dilip"]
    });
});

// Start server
// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });