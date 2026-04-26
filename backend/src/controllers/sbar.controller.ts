import { Request, Response, NextFunction } from "express";
import { generateSBAR } from "../services/sbar.service";

export async function sbarController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { transcript } = req.body;

    if (!transcript) {
      return res.status(400).json({ error: "Transcript is required" });
    }

    const sbar = await generateSBAR(transcript);

    return res.json(sbar);
  } catch (error) {
    next(error);
  }
}