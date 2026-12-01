const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  await mongoose.connect(MONGO_URL);
  const result = await Listing.updateMany(
    { category: { $exists: false } },
    { $set: { category: "Trending" } }
  );
  console.log("Updated:", result.modifiedCount);
  await mongoose.disconnect();
}

main().catch(console.error);