import express from "express";
const router = express.Router();

import {
  getAll,
  getOne,
  create,
  update,
  remove,
} from "../controllers/students.controller.js";
import { validateBody } from "../middlewares/validateStudent.middleware.js";

router.get("/", getAll);
router.get("/:id", getOne);

router.post("/", validateBody, create);
router.put("/:id", validateBody, update);

router.delete("/:id", remove);

export default router;
