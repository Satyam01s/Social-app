const express = require("express");
const fs = require("fs");
const jwt = require("jsonwebtoken");

const router = express.Router();
const SECRET = "MY_SECRET_KEY";

const USERS = "./data/users.json";

const readUsers = () => JSON.parse(fs.readFileSync(USERS));
const saveUsers = (data) => fs.writeFileSync(USERS, JSON.stringify(data));

router.get("/", (req, res) => res.redirect("/login"));

router.get("/register", (req, res) => res.render("register"));

router.post("/register", (req, res) => {
    const users = readUsers();

    users.push({
        id: Date.now().toString(),
        email: req.body.email,
        password: req.body.password
    });

    saveUsers(users);
    res.redirect("/login");
});

router.get("/login", (req, res) => res.render("login"));

router.post("/login", (req, res) => {
    const users = readUsers();

    const user = users.find(u =>
        u.email === req.body.email &&
        u.password === req.body.password
    );

    if (!user) return res.send("Invalid credentials");

    const token = jwt.sign(user, SECRET);

    res.cookie("token", token);
    res.redirect("/feed");
});

router.get("/logout", (req, res) => {
    res.clearCookie("token");
    res.redirect("/login");
});

module.exports = router;