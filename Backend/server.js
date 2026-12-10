require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = require("./src/app");
const connectToDB = require("./src/config/database");

const PORT = process.env.PORT || 3000;

const server = express();

server.get("/health", (req, res) => {
    const connected = mongoose.connection.readyState === 1;

    return res.status(connected ? 200 : 503).json({
        status: connected ? "healthy" : "unavailable",
        database: connected ? "connected" : "disconnected"
    });
});

server.use("/api", (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            message: "Database temporarily unavailable. Please try again."
        });
    }

    next();
});

server.use(app);

async function startServer() {
    try {
        await connectToDB();

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Application startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
