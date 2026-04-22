import { Router } from "express";
import { googleLogin, googleCallBack } from "../controllers/auth.controller.js";

const router = Router();

router.get("/google", googleLogin);
router.get("/google/callback", googleCallBack);

export default router;
