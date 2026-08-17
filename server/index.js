const express = require("express")
const cors = require("cors")
require("dotenv").config()

const authroutes = require('./routes/authroutes')
const allroutes = require('./routes/allRoutes')

const db = require("./config/db")

const server = express()

server.use(cors())
server.use(express.json())
server.use("/api/auth", authroutes)
server.use("/api",allroutes)


server.get("/", (req, res) => {
    res.json({
        message: "Server Started"
    })
})

server.get("/api/test-db", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 + 1 AS result");

        res.json({
            message: "MySQL connection successful",
            result: rows[0].result
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "MySQL connection failed",
            error: error.message
        });
    }
});

server.listen(5000, () => {
    console.log("Server started");
});