import express from "express";
import TaskController from "../controller/task.controller.js";

const router = express.Router();

router.get("/", TaskController.getAll);
router.get("/:id", TaskController.show);
router.post("/", TaskController.store);
router.put("/:id", TaskController.update);
router.delete("/:id", TaskController.destroy);

export default router;
