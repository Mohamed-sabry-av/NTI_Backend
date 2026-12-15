import express from "express";
const router = express.Router();

import { create } from "../controllers/auth.controller.js";

router.post("/", create);


export default router;