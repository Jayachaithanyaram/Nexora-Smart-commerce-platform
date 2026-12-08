const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const healthRoutes = require("./routes/healthRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", healthRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`NEXORA server running on port ${PORT}`);
    });
};

startServer();