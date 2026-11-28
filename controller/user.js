// const User=require("../models/user");

// module.exports.signup=(req, res) => {
//     res.render("users/signup.ejs");
// };
// module.exports.createuser=async (req, res) => {
//     try {
//         console.log("Signup route reached!");
//         console.log(req.body);

//         let { username, email, password } = req.body;

//         const newUser = new User({
//             username,
//             email
//         });

//         const registeredUser = await User.register(newUser, password);
//         console.log("User registered:", registeredUser.username);
//         req.flash("success", "New user registered successfully!");
//         res.redirect("/listings");

//     } catch (err) {
//         console.log("Signup error:", err);
//         req.flash("error", err.message);
//         res.redirect("/signup");
//     }
// };

// module.exports.renderlogin=async(req,res)=>{
//    res.render("users/login.ejs");
// };

// module.exports.login=async (req, res) => {
//         req.flash("success", "Welcome back!");
//         const redirectUrl = res.locals.redirectUrl || "/listings";
//         res.redirect(redirectUrl);
//     };

// module.exports.logout=(req,res)=>{
//   req.logout((err)=>{
//     if(err){
//         return next(err);
//     }
//     req.flash("success","logged out ");
//     res.render("/listings");
//   });
// };
const User=require("../models/user");

module.exports.signup=(req, res) => {
    res.render("users/signup.ejs");
};
module.exports.createuser=async (req, res) => {
    try {
        console.log("Signup route reached!");
        console.log(req.body);

        let { username, email, password } = req.body;

        const newUser = new User({
            username,
            email
        });

        const registeredUser = await User.register(newUser, password);
        console.log("User registered:", registeredUser.username);
        req.login(registeredUser, (err) => {
            if (err) {
                req.flash("error", err.message);
                return res.redirect("/login");
            }
            req.flash("success", "Welcome! You are now signed up.");
            res.redirect("/listings");
        });

    } catch (err) {
        console.log("Signup error:", err);
        req.flash("error", err.message);
        res.redirect("/signup");
    }
};

module.exports.renderlogin=async(req,res)=>{
   res.render("users/login.ejs");
};

module.exports.login=async (req, res) => {
        req.flash("success", "Welcome back!");
        const redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
    };

module.exports.logout=(req,res,next)=>{
  req.logout((err)=>{
    if(err){
        return next(err);
    }
    req.flash("success","logged out ");
    res.redirect("/listings");
  });
};

