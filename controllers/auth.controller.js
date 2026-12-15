import { User } from "../models/user.model.js";

export async function create(req, res) {
  try {
    const { name, email, track } = req.body;
    const student = await User.create({ name, email, track });
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
