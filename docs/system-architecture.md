# System Architecture

## Overview

The system follows a client-server architecture with real-time communication.

---

## Components

### Frontend
- React (UI)
- Audio recording
- SBAR editing interface

### Backend
- Express API
- Business logic
- SQLite database

### AI Layer
- OpenAI API
- Fallback logic if unavailable

### Real-Time Layer
- Socket.IO
- Push notifications to doctor dashboard

---

## Data Flow

1. Audio → Backend
2. Backend → AI (transcription + SBAR)
3. AI → Structured JSON
4. Nurse → Verification
5. Backend → Database
6. Backend → Doctor (WebSocket)

---

## Key Design Choice

Human-in-the-loop validation ensures safety and accountability.