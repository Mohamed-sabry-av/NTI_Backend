import express from "express";
import {
  getAll,
  getOne,
  remove,
  update,
} from "../controllers/students.controller.js";
import { validateId } from "../middlewares/validteId.middleware.js";
const router = express.Router();

router.get("/", getAll);
router.get("/:id", validateId, getOne);

router.put("/:id", validateId, update);

router.delete("/:id", validateId, remove);

export default router;
