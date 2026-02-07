const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const con = await mongoose.connect(process.env.MONGO_URL);
    console.log("Mongo db connected successfully");
  } catch (error) {
    console.log("Error while connection mongodb", error);
  }
};

module.exports = connectDB;
