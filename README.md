# Silent Handover

AI-assisted multilingual triage handover system for high-acuity chest pain admissions.

## Problem

During the first minutes of emergency intake, communication breakdowns—especially with non-native speakers—lead to delays in diagnosis and treatment. Critical information is often lost between patient, nurse, and doctor.

## Solution

Silent Handover captures multilingual patient speech, converts it into structured SBAR clinical summaries, and delivers it in real-time to doctors, while keeping the nurse in control.

## Features

- 🎤 Audio recording + transcription
- 🌍 Multilingual intake (German, Turkish, Arabic)
- 🤖 AI-generated SBAR summaries
- 🧑‍⚕️ Nurse verification before sending
- ⚡ Real-time doctor dashboard (WebSockets)
- 🗂 History + archive management

---

## Tech Stack

Frontend:
- React + Vite + TypeScript

Backend:
- Node.js + Express + TypeScript
- SQLite database
- Socket.IO

AI:
- OpenAI API (fallback mode if no key)

---

## Quick Start (IMPORTANT FOR GRADING)

### 1. Install dependencies

```bash
cd backend
npm install

cd ../frontend
npm install