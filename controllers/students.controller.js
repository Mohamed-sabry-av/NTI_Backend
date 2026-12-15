import { User } from "../models/user.model.js";

// get all
export async function getAll(req, res) {
  try {
    const students = await User.find({ role: "student" });

    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

// get one
export async function getOne(req, res) {
  try {
    const student = await User.findOne({ _id: req.params.id, role: "student" });
    if (!student) return res.status(404).json({ err: "Student not found" });

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

// update
export async function update(req, res) {
  try {
    const { name, track } = req.body;

    const student = await User.findByIdAndUpdate(
      { _id: req.params.id, role: "student" },
      { name, track },
      { returnDocument: "after" },
    );
    if (!student) return res.status(404).json({ err: "Student not found" });

    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}
// remove

export async function remove(req, res) {
  try {
    const student = await User.findByIdAndDelete({
      _id: req.params.id,
      role: "student",
    });
    if (!student) return res.status(404).json({ err: "Student not found" });

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}
