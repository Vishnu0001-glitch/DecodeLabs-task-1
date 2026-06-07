const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
const users = [
    { id: 1, name: "Vishnu" },
    { id: 2, name: "Rahul" }
];

// Test Route
app.get("/users", (req, res) => {
    res.json(users);
    });
// post route
app.post("/users", (req, res) => {
    const newUser = req.body;

    users.push(newUser);

    res.json({
        message: "User added successfully",
        user: newUser
    });
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});