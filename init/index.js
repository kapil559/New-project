// const mongoose=require("mongoose");
// const initData = require("./data.js");
// const Listing =require("../models/listing.js");


// const  MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
 

// main()
// .then(()=>{
//     console.log("connected to db");
// })
// .catch(()=>{
//     console.log(err);

// });

// async function main() {
//     await mongoose.connect(MONGO_URL);
// }

// const initDB = async ()=>{
//     // await Listing.deletemany({});
//     await Listing.insertMany(initData.data);
//      console.log("data was initialized");
//      console.log("initData.data");
//      console.log("initData.data.length");

require("dotenv").config({ path: "../.env" });
console.log("DB URL:", process.env.ATLASDB_URL);  
// }
// initDB();
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const dbUrl=process.env.ATLASDB_URL



async function main() {
  await mongoose.connect(dbUrl);
}
const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "6ad9e28f45441c4e75ba6ac2",
  }));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

main()
  .then(() => {
    console.log("Connected to DB");
    return initDB();
  })
  .catch((err) => console.log(err))
  .finally(() => mongoose.connection.close());