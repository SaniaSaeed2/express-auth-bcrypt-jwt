import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import express from "express";
import bcrypt from "bcrypt";
import User from "./models/user.js";
import jwt from "jsonwebtoken";

const app = express();
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(cookieParser());

app.get("/", (req, res) => {
    res.render("index");
});

app.post('/create', (req, res) => {
    let { username, email, password, age } = req.body;

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {

            let createdUser = await User.create({
                username,
                email,
                password: hash,
                age
            });
            let token = jwt.sign({ email }, process.env.JWT_SECRET);
            res.cookie("token", token);
            res.send(createdUser);
            
        });
    });
});

app.get("/login", function (req, res) {
    res.render("login");
});

app.post("/login", async function (req, res) {
    let user = await User.findOne({ email: req.body.email });

    if (!user) return res.send("something is wrong");

    bcrypt.compare(req.body.password, user.password, function (err, result) {
        if (result) {
            let token = jwt.sign({ email: user.email }, process.env.JWT_SECRET);
            res.cookie("token", token);
            res.send("yes you can login");
        } else {
            res.send("something is wrong");
        }
    });
});

app.get("/logout", function (req, res) {
    res.cookie("token", "");
    res.redirect("/");
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});