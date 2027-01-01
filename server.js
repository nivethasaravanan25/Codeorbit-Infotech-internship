const express = require("express");
const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Import note routes
const noteRoutes = require("./routes/noteRoutes");

// Welcome route
app.get("/", (req, res) => {
    res.send("Notes CRUD API is running!");
});

// Connect routes
app.use("/notes", noteRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});