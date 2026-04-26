import { Request, Response, NextFunction } from "express";
import {
  acknowledgeHandover,
  archiveHandoverForRole,
  archiveManyForRole,
  clearHistoryForRole,
  createHandover,
  getDoctorHistory,
  getNurseHistory
} from "../services/handover.service";
import { emitHandoverAcknowledged, emitNewHandover } from "../services/socket.service";

function getRole(value: unknown): "nurse" | "doctor" {
  return value === "doctor" ? "doctor" : "nurse";
}

export async function createHandoverController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const handover = await createHandover(req.body);
    emitNewHandover(handover);

    return res.status(201).json(handover);
  } catch (error) {
    next(error);
  }
}

export async function nurseHistoryController(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const handovers = await getNurseHistory();
    return res.json(handovers);
  } catch (error) {
    next(error);
  }
}

export async function doctorHistoryController(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const handovers = await getDoctorHistory();
    return res.json(handovers);
  } catch (error) {
    next(error);
  }
}

export async function acknowledgeHandoverController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);
    const handover = await acknowledgeHandover(id);

    emitHandoverAcknowledged(handover);

    return res.json(handover);
  } catch (error) {
    next(error);
  }
}

export async function archiveHandoverController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);
    const role = getRole(req.query.role);

    await archiveHandoverForRole(id, role);

    return res.json({ success: true });
  } catch (error) {
    next(error);
  }
}

export async function archiveManyController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const role = getRole(req.query.role);
    const ids = Array.isArray(req.body.ids) ? req.body.ids.map(Number) : [];

    await archiveManyForRole(ids, role);

    return res.json({ success: true });
  } catch (error) {
    next(error);
  }
}

export async function clearHistoryController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const role = getRole(req.query.role);

    await clearHistoryForRole(role);

    return res.json({ success: true });
  } catch (error) {
    next(error);
  }
}