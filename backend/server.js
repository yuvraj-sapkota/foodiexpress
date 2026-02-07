const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();
const PORT = process.env.PORT;

app.use("/api/auth", authRoutes); // api/auth/register

app.listen(PORT, () => {
  console.log(`Server is running on the port ${PORT}`);
});
