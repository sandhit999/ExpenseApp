const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");
const User = require("../models/user-model");
const Categary = require("../models/categary-model");
const Expense = require("../models/expense-model");
const {
  userRegisterValidationShema,
  userLoginValidationSchema,
} = require("../validations/user-validation");

const userCltr = {};

userCltr.list = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "something went wrong" });
  }
};

userCltr.register = async (req, res) => {
  const body = req.body;
  const { error, value } = userRegisterValidationShema.validate(body, {
    abortEarly: false,
  });
  if (error) {
    return res.status(400).json({ error: error.details });
  }
  try {
    // check if the user email is already exist
    const userByEmail = await User.findOne({ email: value.email });
    if (userByEmail) {
      return res.status(400).json({ error: "email already exist" });
    }
    // create a new user
    const user = new User(value);
    const salt = await bcryptjs.genSalt();
    const hash = await bcryptjs.hash(user.password, salt);
    user.password = hash;
    // check the user count
    const userCount = await User.countDocuments();
    if (userCount == 0) {
      user.role = "admin";
    }
    await user.save();
    res.status(200).json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "something went wrong" });
  }
};

userCltr.login = async (req, res) => {
  const body = req.body;
  const { error, value } = userLoginValidationSchema.validate(body, {
    abortEarly: false,
  });
  if (error) {
    return res.status(400).json({ error: error.message });
  }
  const user = await User.findOne({ email: value.email });

  // handle the errors first
  if (!user) {
    return res.status(401).json({ error: "invalid email / password" });
  }
  // compare the provided password with the stored hashed password to verify the users credential
  const passwordMatch = await bcryptjs.compare(value.password, user.password);
  if (!passwordMatch) {
    return res.status(401).json({ error: "invalid email / password" });
  }
  await User.findByIdAndUpdate(user._id, { $inc: { loginCount: 1 } });
  // generate a JWT (JSON Web Token) containing relevant user information
  const tokenData = { userId: user._id, role: user.role };
  console.log(tokenData);
  const token = jwt.sign(tokenData, process.env.JWT_SECRETE, {
    expiresIn: "7d",
  });
  res.json({ token: token });
};

userCltr.account = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "something went wrong" });
  }
};

userCltr.remove = async (req, res) => {
  const { id } = req.params;

  try {
    // Try deleting the user by ID
    const deletedUser = await User.findByIdAndDelete(id);

    // If no user found, return 404
    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      message: "User deleted successfully",
      user: deletedUser,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = userCltr;
