require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const geocodingClient = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

(async () => {
  console.log("TOKEN LOADED:", !!process.env.MAP_TOKEN);
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

  const listings = await Listing.find({});
  for (const l of listings) {
    const res = await geocodingClient
      .forwardGeocode({ query: l.location, limit: 1 })
      .send();
    const f = res.body.features[0];
    if (!f) {
      console.log("NO MATCH:", l.title, "->", l.location);
      continue;
    }
    // updateOne skips validators/hooks, so old listings without an owner etc. still work
    await Listing.updateOne({ _id: l._id }, { $set: { geometry: f.geometry } });
    console.log("OK:", l.title, f.geometry.coordinates);
  }
  await mongoose.disconnect();
})();