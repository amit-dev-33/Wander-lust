const express = require("express");
const router = express.Router();
const User = require("../models/user");
const passport = require("passport");
const { loginSchema } = require("../schema.js");

router.get("/signup", (req, res) => {
  res.render("users/signup.ejs");
});

const validateLogin = (req, res, next) => {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    const msg = result.error.errors.map((e) => e.message).join(", ");
    req.flash("error", msg);
    return res.redirect("/login");
  }

  next();
};

router.post("/signup", async (req, res) => {
  let { username, email, password } = req.body;
  const newUser = new User({ email, username });
  const registeredUser = await User.register(newUser, password);
  console.log("new regestired user: ", registeredUser);
  res.redirect("/listings");
});

// login
router.get("/login", (req, res) => {
  res.render("users/login.ejs");
});

router.post(
  "/login",
  validateLogin,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  async (req, res) => {
    res.send("Welcome to wanderlust");
  },
);

module.exports = router;
