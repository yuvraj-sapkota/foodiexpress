const User = require("../models/User");

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All field must be required" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({ message: "Account created successfully", user });
  } catch (error) {
    console.log("Error while register user");
    res
      .status(500)
      .json({ messasge: "Error while register", error: error.message });
  }
};

module.exports = { registerUser };
