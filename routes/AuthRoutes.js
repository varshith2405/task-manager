import { Router } from "express";
import { register, login, getMe } from "../controllers/AuthController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe); // protect runs first, then getMe

export default router;
