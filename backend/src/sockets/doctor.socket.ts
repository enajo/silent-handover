import { Server } from "socket.io";

export function registerDoctorSocket(io: Server) {
  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on("join_doctor_dashboard", () => {
      socket.join("doctor-dashboard");
      console.log(`Doctor dashboard joined: ${socket.id}`);
    });

    socket.on("disconnect", () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
}