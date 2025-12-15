import User from "../models/User.mjs";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// =========================
// ⭐ FETCH ALL USERS
// =========================
const users = async (req, res) => {
  try {
    const user = await User.find();
    if (user.length > 0) {
      res.status(200).json({ message: "Show All Users", users: user });
    } else {
      res.status(404).json({ message: "No User Found" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// =========================
// ⭐ SIGNUP
// =========================
const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const checkUser = await User.findOne({ email });
    if (checkUser) return res.status(400).json({ message: "User already exists 🚫" });

    const hashedPassword = bcrypt.hashSync(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: role || "attendee",
    });

    const savedUser = await newUser.save();

    return res.status(201).json({
      message: "Account created successfully 🎉",
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        role: savedUser.role,
      },
      token: generateToken(savedUser),
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Signup failed ❌", error: error.message });
  }
};

// =========================
// ⭐ LOGIN
// =========================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "Incorrect credentials ❌" });

    const matchPass = bcrypt.compareSync(password, user.password);
    if (!matchPass) return res.status(401).json({ message: "Incorrect credentials ❌" });

    return res.status(200).json({
      message: "Login successful ✔",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token: generateToken(user),
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Login failed ❌", error: error.message });
  }
};

// =========================
// ⭐ PROFILE GET
// =========================
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =========================
// ⭐ PROFILE UPDATE
// =========================
const updateProfile = async (req, res) => {
  try {
    const { name, phone, address, bio } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone, address, bio },
      { new: true, runValidators: true }
    ).select("-password");

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =========================
// ⭐ DELETE USER (Admin Only)
// =========================
// Delete a user (admin only)
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.remove();
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// EXPORT CONTROLLER
const authController = {
  signup,
  login,
  users,
  getProfile,
  updateProfile,
  deleteUser, // <-- added here
};

export default authController;
