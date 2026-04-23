const express = require("express");
const User = require("../classes/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Home route
router.get("/", (req, res) => {
    res.send("Login System Running");
});

// Register route
router.post("/register", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = new User(username, password);

    const result = await user.register();

    res.send(result);
});

// Login route
router.post("/login", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = new User(username, password);

    const success = await user.login();

    if (success) {
        req.session.user = username;
        res.send("Login successful");
    } else {
        res.send("Invalid credentials");
    }
});

// Protected dashboard
router.get("/dashboard", authMiddleware, (req, res) => {
    res.send("Welcome " + req.session.user);
});

// Logout route
router.get("/logout", (req, res) => {
    req.session.destroy(function (err) {
        if (err) {
            res.send("Error logging out");
        } else {
            res.send("Logout successful");
        }
    });
});

module.exports = router;
