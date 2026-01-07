import express from "express";

const router = express.Router();

router.get("/test-success", (req, res) => {
    res.success({ message: "Hello World" });
});

router.get("/test-error", (req, res) => {
    throw Error("Test exception");
});

export default router;
