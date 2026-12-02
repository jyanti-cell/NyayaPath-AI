
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

function createToken(user) {
  return jwt.sign(
    { id: user._id.toString() },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// REGISTER
export async function register(req, res) {
  try {
    const { name, username, email, password } = req.body;

    if (
      !name?.trim() ||
      !username?.trim() ||
      !email?.trim() ||
      !password
    ) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required."
      });
    }

    if (username.trim().length < 3) {
      return res.status(400).json({
        status: "error",
        message: "Username must contain at least 3 characters."
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        status: "error",
        message: "Password must contain at least 8 characters."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim();

    const existingUser = await User.findOne({
      $or: [
        { email: normalizedEmail },
        { username: normalizedUsername }
      ]
    });

    if (existingUser) {
      return res.status(409).json({
        status: "error",
        message: "Email or username already registered."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: name.trim(),
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword
    });

    return res.status(201).json({
      status: "success",
      message: "Account created successfully.",
      token: createToken(user),
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Register error:", error);

    return res.status(500).json({
      status: "error",
      message: "Registration failed."
    });
  }
}

// LOGIN
export async function login(req, res) {
  try {
    const { username, email, password } = req.body;

    const loginId = (email || username || "").trim();

    if (!loginId || !password) {
      return res.status(400).json({
        status: "error",
        message: "Username/email and password are required."
      });
    }

    const user = await User.findOne({
      $or: [
        { email: loginId.toLowerCase() },
        { username: loginId }
      ]
    }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        status: "error",
        message: "Invalid username/email or password."
      });
    }

    return res.json({
      status: "success",
      message: "Login successful.",
      token: createToken(user),
      user: {
        id: user._id,
        name: user.name || user.username,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      status: "error",
      message: "Login failed."
    });
  }
}

// USER PROFILE
export async function getProfile(req, res) {
  try {
    const user = await User.findById(req.user.id)
      .select("name username email createdAt");

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User not found."
      });
    }

    return res.json({
      status: "success",
      user
    });

  } catch (error) {
    console.error("Profile error:", error);

    return res.status(500).json({
      status: "error",
      message: "Could not load profile."
    });
  }
}
