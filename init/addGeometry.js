require("dotenv").config();
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocodingClient = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

// yahan wahi database rakho jo app.js me hai
const MONGO_URL = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
    const listings = await Listing.find({});

    for (const listing of listings) {
        const query = [listing.location, listing.country].filter(Boolean).join(", ");

        if (!query) {
            console.log("Location missing:", listing.title);
            continue;
        }

        try {
            const response = await geocodingClient
                .forwardGeocode({ query, limit: 1 })
                .send();

            const feature = response.body.features[0];

            if (!feature) {
                console.log("Not found:", listing.title, "-", query);
                continue;
            }

            await Listing.updateOne(
                { _id: listing._id },
                { $set: { geometry: feature.geometry } }
            );
            console.log("Updated:", listing.title, "->", query);
        } catch (err) {
            console.log("Error:", listing.title, "-", err.message);
        }
    }
}

main()
    .catch(console.error)
    .finally(() => mongoose.disconnect());