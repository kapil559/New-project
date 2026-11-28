const express = require("express");
const router = express.Router();
const User= require("../models/user.js");
const wrapAsync=require("../utils/wrapAsync");
const passport=require("passport");
const { saveRedirectUrl, isLoggedIn } = require("../middleware.js");
const usercontroller=require("../controller/user");


router.route("/signup")
.get(usercontroller.signup)
.post( wrapAsync(usercontroller.createuser));


router
.route("/login")
.get(wrapAsync(usercontroller.renderlogin))
.post(
    saveRedirectUrl,                 
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
   usercontroller.login
);

router.get("/logout",usercontroller.logout);
module.exports = router;