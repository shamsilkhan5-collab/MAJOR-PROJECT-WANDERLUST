const express =  require("express");
const router = express.Router();
const wrapAsync = require("../models/utils/wrapasync.js");
const User = require("../models/user.js");
const passport = require("passport");
const {saveRedirectUrl} =  require("../middleware.js")
const userController = require("../controllers/users.js");
const { route } = require("./user.js");
// for signup
router.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signup));

// for login
router
.route("/login")
.get(userController.renderLoginForm)
.post(saveRedirectUrl,
 passport.authenticate("local", {failureRedirect:'/login', failureFlash: true}),
 userController.login
);

router.get("/logout" ,userController.logout);

module.exports = router;