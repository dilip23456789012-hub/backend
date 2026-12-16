
const express = require("express");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Backend Development!");
});

// About route
// app.get("/about", (req, res) => {
//     res.send("Learning Node.js and Express.js");
// });

// Import student routes
const studentRoutes = require("./routes/studentRoutes");

app.use("/students", studentRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
