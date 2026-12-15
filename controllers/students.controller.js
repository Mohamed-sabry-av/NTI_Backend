let students = [
  { id: 1, name: "Ali", track: "Backend" },
  { id: 2, name: "Sara", track: "Frontend" },
];
let nextId = 3;

export function getAll(req, res) {
  res.json(students);
}

export function getOne(req, res) {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
}

export function create(req, res) {
  const { name, track } = req.body;
  const newStudent = { id: nextId++, name, track };
  students.push(newStudent);
  res.status(201).json({ student: newStudent, time: req.sa3aa });
}

export function update(req, res) {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  student.name = req.body.name;
  student.track = req.body.track;
  res.json(student);
}

export function remove(req, res) {
  const id = Number(req.params.id);
  if (!students.some((s) => s.id === id)) {
    return res.status(404).json({ message: "Student not found" });
  }
  students = students.filter((s) => s.id !== id);
  res.status(204).send();
}

export { getAll, getOne, create, update, remove };
