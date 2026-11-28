// const Listing= require("../models/listing");
// const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
// const maptoken=process.env.MAP_TOKEN;
// const geocodingClient = mbxGeocoding({ accessToken:maptoken });


// module.exports.index =async(req,res)=>{
//      const alllistings= await Listing.find({});
//         res.render("listings/index.ejs",{alllistings});
//     };


//     module.exports.newform=async(req, res) => {
//         if (!req.isAuthenticated()) {
//             req.session.redirectUrl = req.originalUrl;   // save where they wanted to go
//             req.flash("error", "you must be logged in");
//             return res.redirect("/login");
//         }
//         res.render("listings/new.ejs");
//     };  



// module.exports.showlisting=async(req,res)=>{
//        let  {id}=req.params;
//        const listing= await  Listing.findById(id).populate("reviews").populate("owner");
//        if(!listing){
//           req.flash("error","listing does not exist");
//           res.render("/listings");
//        }
//        res.render("listings/show.ejs",{listing});
//     };



//     module.exports.createListing = async (req, res, next) => {
//   try {
    

//     const response = await geocodingClient
//       .forwardGeocode({
//         query: req.body.listing.location,
//         limit: 1,
//       })
//       .send();
//       console.log("TOKEN LOADED:", !!process.env.MAP_TOKEN);
// console.log("FEATURES:", response.body.features.length);

//     const newListing = new Listing(req.body.listing);
//     newListing.owner = req.user._id;

//     if (req.file) {
//       newListing.image = { url: req.file.path, filename: req.file.filename };
//     }
// if (!response.body.features.length) {
//   req.flash("error", "Could not find that location. Please enter a valid one.");
//   return res.redirect("/listings/new");
// }
//       newListing.geometry = response.body.features[0].geometry;
//     await newListing.save();
    

//     req.flash("success", "New listing created successfully");
//     res.redirect("/listings");
//   } catch (err) {
//     console.error("CREATE LISTING ERROR:", err);
//     next(err);
//   }
// };

//     module.exports.editlisting=async (req, res) => {
//     let { id } = req.params;
//     const listing = await Listing.findById(id);
//     if(!listing){
//         req.flash("error","Listing you requested does not exist");
//         res.redirect("/listings");
//     }
//      let originalimageurl = listing.image.url;
//     originalimageurl = originalimageurl.replace(
//         "/upload",
//         "/upload/h_300,w_250"
//     );
//     res.render("listings/edit", { listing });
// };

// module.exports.updateListing = async (req, res) => {
//     const { id } = req.params;
//     let listing = await Listing.findByIdAndUpdate(
//         id,
//         { ...req.body.listing },
//         { new: true }
//     );
//     if (!listing) {
//         req.flash("error", "Listing not found");
//         return res.redirect("/listings");
//     }
//     if (req.file) {
//         listing.image = {
//             url: req.file.path,
//             filename: req.file.filename
//         };
//         await listing.save();
//     }
//     req.flash("success", "Listing updated successfully");
//     res.redirect(`/listings/${id}`);
// };
//     module.exports.deletelisting=async(req,res)=>{
//     let {id}= req.params;
//     let deleteListings =await Listing.findByIdAndDelete(id);
//     console.log(deleteListings);
//     req.flash("success","  listing deleted successfully");
//     res.redirect("/listings");
// };

const Listing= require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const maptoken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken:maptoken });


module.exports.index =async(req,res)=>{
     const alllistings= await Listing.find({});
        res.render("listings/index.ejs",{alllistings});
    };


    module.exports.newform=async(req, res) => {
        if (!req.isAuthenticated()) {
            req.session.redirectUrl = req.originalUrl;   // save where they wanted to go
            req.flash("error", "you must be logged in");
            return res.redirect("/login");
        }
        res.render("listings/new.ejs");
    };  



module.exports.showlisting=async(req,res)=>{
       let  {id}=req.params;
       const listing= await  Listing.findById(id).populate("reviews").populate("owner");
       if(!listing){
          req.flash("error","listing does not exist");
          res.render("/listings");
       }
       res.render("listings/show.ejs",{listing});
    };



    module.exports.createListing = async (req, res, next) => {
  try {
    console.log("CREATE REACHED, user:", req.user && req.user.username);
console.log("BODY:", req.body);

    const response = await geocodingClient
      .forwardGeocode({
        query: req.body.listing.location,
        limit: 1,
      })
      .send();
      console.log("TOKEN LOADED:", !!process.env.MAP_TOKEN);
console.log("FEATURES:", response.body.features.length);

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;

    if (req.file) {
      newListing.image = { url: req.file.path, filename: req.file.filename };
    }
if (!response.body.features.length) {
  req.flash("error", "Could not find that location. Please enter a valid one.");
  return res.redirect("/listings/new");
}
      newListing.geometry = response.body.features[0].geometry;
    await newListing.save();
    

    req.flash("success", "New listing created successfully");
    res.redirect("/listings");
  } catch (err) {
    console.error("CREATE LISTING ERROR:", err);
    next(err);
  }
};

    module.exports.editlisting=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing you requested does not exist");
        res.redirect("/listings");
    }
     let originalimageurl = listing.image.url;
    originalimageurl = originalimageurl.replace(
        "/upload",
        "/upload/h_300,w_250"
    );
    res.render("listings/edit", { listing });
};

module.exports.updateListing = async (req, res, next) => {
  try {
    const { id } = req.params;
    const response = await geocodingClient
      .forwardGeocode({ query: req.body.listing.location, limit: 1 })
      .send();
    if (!response.body.features.length) {
      req.flash("error", "Could not find that location. Please enter a valid one.");
      return res.redirect(`/listings/${id}/edit`);
    }
    const listing = await Listing.findByIdAndUpdate(
      id,
      { ...req.body.listing },
      { new: true }
    );
    if (!listing) {
      req.flash("error", "Listing not found");
      return res.redirect("/listings");
    }
    listing.geometry = response.body.features[0].geometry;
    if (req.file) {
      listing.image = { url: req.file.path, filename: req.file.filename };
    }
    await listing.save();
    req.flash("success", "Listing updated successfully");
    res.redirect(`/listings/${id}`);
  } catch (err) {
    next(err);
  }
};
    module.exports.deletelisting=async(req,res)=>{
    let {id}= req.params;
    let deleteListings =await Listing.findByIdAndDelete(id);
    console.log(deleteListings);
    req.flash("success","  listing deleted successfully");
    res.redirect("/listings");
};
module.exports.destroylisting = module.exports.deletelisting;
