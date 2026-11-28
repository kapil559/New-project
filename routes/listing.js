const express=require("express");
const router =express.Router({mergeParams :true});
const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingcontroller=require("../controller/listing.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
.route("/")
.get( wrapAsync(listingcontroller.index))
.post( 
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingcontroller.createListing)
);
//new route
router.get("/new", wrapAsync(listingcontroller.newform));


router
.route("/:id")
.get( wrapAsync (listingcontroller.showlisting))

router.put(
    "/:id",
    isLoggedIn,
    isOwner,
    upload.single("image"),
    validateListing,
    wrapAsync(listingcontroller.updateListing)
)

 

router
.route("/:id")
.get(wrapAsync(listingcontroller.showlisting))
.put(
    isLoggedIn,
    isOwner,
    upload.single("image"),
    validateListing,
    wrapAsync(listingcontroller.updateListing)
)
.delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingcontroller.destroylisting)
);
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingcontroller.editlisting));



router.use((err,req,res,next)=>{
    let {statuscode=500,message="something went wrong"}=err;
    res.render("error.ejs",{message});
});


module.exports=router;