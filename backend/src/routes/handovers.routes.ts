import { Router } from "express";
import {
  acknowledgeHandoverController,
  archiveHandoverController,
  archiveManyController,
  clearHistoryController,
  createHandoverController,
  doctorHistoryController,
  nurseHistoryController
} from "../controllers/handovers.controller";

const router = Router();

router.post("/", createHandoverController);

router.get("/nurse", nurseHistoryController);
router.get("/doctor", doctorHistoryController);

router.patch("/:id/acknowledge", acknowledgeHandoverController);

router.patch("/:id/archive", archiveHandoverController);
router.patch("/archive-many", archiveManyController);
router.patch("/clear-history", clearHistoryController);

export default router;