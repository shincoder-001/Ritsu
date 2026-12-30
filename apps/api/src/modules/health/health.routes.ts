import { Router } from "express";

const router = Router();

console.log("HEALTH ROUTES FILE LOADED");

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Ritsu API is running"
    });
});

export default router;