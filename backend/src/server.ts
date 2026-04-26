import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import path from "path";
import { Server } from "socket.io";

import { initializeDatabase } from "./db/database";
import { errorMiddleware } from "./middleware/error.middleware";
import transcribeRoutes from "./routes/transcribe.routes";
import sbarRoutes from "./routes/sbar.routes";
import handoverRoutes from "./routes/handovers.routes";
import { registerDoctorSocket } from "./sockets/doctor.socket";

dotenv.config();

const app = express();
const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PATCH", "DELETE"]
  }
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get("/", (_req, res) => {
  res.send("Silent Handover Backend Running");
});

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "silent-handover-backend"
  });
});

app.use("/api/transcribe", transcribeRoutes);
app.use("/api/sbar", sbarRoutes);
app.use("/api/handovers", handoverRoutes);

registerDoctorSocket(io);

app.use(errorMiddleware);

const PORT = process.env.PORT || 4000;

initializeDatabase()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to initialize backend:", error);
    process.exit(1);
  });