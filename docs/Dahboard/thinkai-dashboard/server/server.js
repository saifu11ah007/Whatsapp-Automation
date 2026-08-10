const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const customerRoutes = require("./routes/customerRoutes");
const connectDB = require("./config/db");
const messageRoutes = require("./routes/messageRoutes");
const sendRoutes = require("./routes/sendRoutes");
dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/customers", customerRoutes);
app.use("/api/send-message", sendRoutes);
app.use("/api/messages", messageRoutes);
app.get("/", (req, res) => {
    res.send("ThinkAI Dashboard Backend");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
    console.log(`Server running on ${PORT}`)
);