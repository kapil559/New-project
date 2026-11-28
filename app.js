if(process.env.NODE_ENV !="production"){
require('dotenv').config();}

const express= require("express");
const app =express();
const mongoose=require("mongoose");
const path= require("path");
const   methodOverride=require("method-override");
const ejsMate= require("ejs-mate")
const listingsRouter=require("./routes/listing.js");
const reviewsRouter =require("./routes/review.js");
const userRouter=require("./routes/user.js");
const session=require("express-session");
const MongoStore = require('connect-mongo');
const flash=require("connect-flash");
const passport= require("passport");
const LocalStrategy= require("passport-local");
const User= require("./models/user.js");
const { listingSchema } = require("./schema.js");
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
app.set("view engine","ejs");
 app.set("views",path.join(__dirname,"views"));

const dbUrl=process.env.ATLASDB_URL;

main()
.then(()=>{
    console.log("connected to db");
})
.catch((err)=>{
    console.log(err);

});

async function main() {
    await mongoose.connect(dbUrl);
}


 app.get("/", (req, res) => {
  res.redirect("/listings");
});
const store = MongoStore.default.create({
    mongoUrl: dbUrl,
    crypto: { secret: process.env.SECRET },
    touchAfter: 24 * 3600,
});
store.on("error",()=>{
    console.log("ERROR IN MONGO SESSION STORE",err);
});
const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
};

app.use(session(sessionOptions));

// Flash messages
app.use(flash());

// Passport configuration
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
app.use((req, res, next) => {
    
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.curruser = req.user;
    next();
});

// app.get("/register",(req,res)=>{
//     let {name="kapil"}=req.query;
//     req.session.name=name;
//     res.redirect("/hello");
// });
// app.get("/hello",(req,res)=>{
//     res.send(`hello, ${req.session.name}`);
// });
app.use("/",userRouter);
app.use("/listings",listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);


// app.get("/testListing",async(req,res)=>{
//     let smapleListing= new Listing({
//         title:"My New Villa",
//         description:" By the beach",
//         price:1200,
//         location:"Pune",
//         country:"India",
//     });

//     await smapleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");

// });


//reviews


app.listen(8000,()=>{
    console.log(" server is listening on port");
});
app.use((err, req, res, next) => {
    console.error(err);
    const { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).send(message);
});
