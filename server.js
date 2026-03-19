const express = require("express")
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");

const app = express()
dotenv.config();

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

connectDB();

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Backend Class..!"
    })
})


const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log(`this port is  running on ${PORT}`)
})