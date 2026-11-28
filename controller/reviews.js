const Review= require("../models/review");
const Listing=require("../models/listing");

module.exports.createreview = async (req, res) => {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    const newReview = new Review(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    req.flash("success", "Review added!");
    res.redirect(`/listings/${listing._id}`);
};


module.exports.deletereview=async(req,res)=>{
   let  {id,reviewsId}= req.params;
     await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewsId}});
     await Review.findByIdAndDelete(reviewsId);

     res.redirect(`/listings/${id}`);

};