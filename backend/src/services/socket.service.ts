import { io } from "../server";
import { Handover } from "../types/handover";

export function emitNewHandover(handover: Handover) {
  io.emit("new_handover", handover);
}

export function emitHandoverAcknowledged(handover: Handover) {
  io.emit("handover_acknowledged", handover);
}