const mongoose = require("mongoose");

async function connectToDB() {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing");
    }

    const maxRetries = 5;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            await mongoose.connect(process.env.MONGO_URI, {
                serverSelectionTimeoutMS: 10000,
                connectTimeoutMS: 10000
            });

            console.log("Connected to Database");
            return;

        } catch (err) {
            console.error(
                `MongoDB connection attempt ${attempt}/${maxRetries} failed: ${err.name}`
            );

            if (attempt === maxRetries) {
                throw new Error("Database connection retries exhausted");
            }

            const delay = Math.min(2000 * 2 ** (attempt - 1), 10000);

            console.log(`Retrying in ${delay / 1000} seconds...`);

            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}

module.exports = connectToDB;
