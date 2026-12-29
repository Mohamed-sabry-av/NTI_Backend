import express from "express";
import connectDB from "./config/db.config.js";
import studentsRouter from "./routes/students.route.js";
import authRouter from "./routes/auth.route.js"

const app = express();

app.use(express.json());

app.use("/students", studentsRouter);
app.use("/auth", authRouter) 

app.use(logger);

function logger(req, res, next) {
  console.log("Logged");
}

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

connectDB()
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => console.log("http://localhost:3000"));
  })
  .catch((err) => {
    console.log(`"DB connection failed:`, err.message);
  });


  // server -> Routes -> Controller -> Model