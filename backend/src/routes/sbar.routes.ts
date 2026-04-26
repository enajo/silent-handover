import { Router } from "express";
import { sbarController } from "../controllers/sbar.controller";

const router = Router();

router.post("/", sbarController);

export default router;