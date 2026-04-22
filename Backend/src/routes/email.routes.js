import { Router } from "express";
import {
  getLatestEmails,
  searchEmails,
} from "../controllers/email.controller.js";

const router = Router();

router.get("/latest", getLatestEmails);
router.get("/search", searchEmails);

export default router;
