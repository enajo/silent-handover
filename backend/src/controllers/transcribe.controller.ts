import { Request, Response, NextFunction } from "express";
import fs from "fs";
import { transcribeAudio } from "../services/transcription.service";

export async function transcribeController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No audio file uploaded" });
    }

    const language = req.body.language;
    const transcript = await transcribeAudio(req.file.path, language);

    fs.unlink(req.file.path, () => {});

    return res.json({
      transcript
    });
  } catch (error) {
    if (req.file?.path) {
      fs.unlink(req.file.path, () => {});
    }

    next(error);
  }
}