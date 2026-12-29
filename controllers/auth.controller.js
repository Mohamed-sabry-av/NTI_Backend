import bcrypt from "bcrypt";
import { User } from "../models/user.model.js";

export async function register(req, res) {
  try {
    const { name, email, password, track } = req.body;

    if (!name || !email || !password || !track) {
      return res.status(400).json({ message: " something is messing " });
    }

    if (typeof password !== "string" || password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password: hashed, track });

    res.status(201).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string") {
      return res
        .status(400)
        .json({ message: "email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email " });
    }
    // if(!user){return res.status(401).json({message:"Invalid email or password"})}

    const isMatch = await bcrypt.compare(password, user.password);
    // if(!isMatch)return res.status(401).json({message:"Invalid email or password"})
    if (!isMatch)
      return res.status(401).json({ message: " password is wrong" });

    res.status(200).json({ message: "logged in" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
