const express=require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync=require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview,isLoggedIn}=require("../middleware.js");
const reviewcontroller=require("../controller/reviews.js");
router.post(
    "/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewcontroller.createreview)
);
router.delete(
    "/:reviewsId",
    isLoggedIn,
    wrapAsync(reviewcontroller.deletereview)
);
module.exports=router;