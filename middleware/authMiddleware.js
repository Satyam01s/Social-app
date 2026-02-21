const jwt = require("jsonwebtoken");
const SECRET = "MY_SECRET_KEY";

module.exports = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) return res.redirect("/login");

    try {
        const user = jwt.verify(token, SECRET);
        req.user = user;
        next();
    } catch {
        res.redirect("/login");
    }
};