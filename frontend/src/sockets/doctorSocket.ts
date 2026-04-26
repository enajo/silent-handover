import { io, Socket } from "socket.io-client";
import { Handover } from "../types/handover";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

let socket: Socket | null = null;

export function getDoctorSocket(): Socket {
  if (!socket) {
    socket = io(API_URL, {
      transports: ["websocket"]
    });

    socket.emit("join_doctor_dashboard");
  }

  return socket;
}

export function listenForNewHandovers(callback: (handover: Handover) => void) {
  const doctorSocket = getDoctorSocket();
  doctorSocket.on("new_handover", callback);

  return () => {
    doctorSocket.off("new_handover", callback);
  };
}

export function listenForAcknowledgedHandovers(callback: (handover: Handover) => void) {
  const doctorSocket = getDoctorSocket();
  doctorSocket.on("handover_acknowledged", callback);

  return () => {
    doctorSocket.off("handover_acknowledged", callback);
  };
}