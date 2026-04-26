import fs from "fs";

export function cleanupAudio(filePath?: string) {
  if (!filePath) return;

  fs.unlink(filePath, (error) => {
    if (error && error.code !== "ENOENT") {
      console.warn(`Failed to delete temporary audio file: ${filePath}`);
    }
  });
}