import { Router } from "express";
import { uploadAudio } from "../middleware/upload.middleware";
import { transcribeController } from "../controllers/transcribe.controller";

const router = Router();

router.post("/", uploadAudio.single("audio"), transcribeController);

export default router;