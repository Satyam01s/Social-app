const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

app.use("/", require("./routes/auth"));
app.use("/", require("./routes/posts"));

app.listen(3000, () => console.log("🚀 Server running on 3000"));