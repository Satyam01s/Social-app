const express = require("express");
const fs = require("fs");
const multer = require("multer");

const auth = require("../middleware/authMiddleware");

const router = express.Router();
const POSTS = "./data/posts.json";

const readPosts = () => JSON.parse(fs.readFileSync(POSTS));
const savePosts = (data) => fs.writeFileSync(POSTS, JSON.stringify(data));

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

router.post("/create-post", auth, upload.single("image"), (req, res) => {
    const posts = readPosts();

    posts.push({
        id: Date.now().toString(),
        userId: req.user.id,
        caption: req.body.caption,
        image: req.file.filename
    });

    savePosts(posts);
    res.redirect("/feed");
});

router.get("/feed", auth, (req, res) => {
    const posts = readPosts();

    const page = parseInt(req.query.page) || 1;
    const limit = 4;

    const start = (page - 1) * limit;
    const paginatedPosts = posts.slice(start, start + limit);

    res.render("feed", {
        posts: paginatedPosts,
        page,
        user: req.user
    });
});

router.get("/delete-post/:id", auth, (req, res) => {
    const posts = readPosts();

    const filtered = posts.filter(p =>
        !(p.id === req.params.id && p.userId === req.user.id)
    );

    savePosts(filtered);
    res.redirect("/feed");
});

module.exports = router;