import express from "express";

import testRouter from "./test.route.js";
import taskRouter from "./task.route.js";

const router = express.Router();

router.use("/", testRouter);
router.use("/tasks", taskRouter);

export default router;
