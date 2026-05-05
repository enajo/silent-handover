CREATE TABLE IF NOT EXISTS handovers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  patient_code TEXT NOT NULL,
  language TEXT NOT NULL,

  raw_transcript TEXT NOT NULL,
  translated_transcript TEXT,

  situation TEXT NOT NULL,
  background TEXT NOT NULL,
  assessment TEXT NOT NULL,
  recommendation TEXT NOT NULL,
  red_flags TEXT NOT NULL DEFAULT '[]',

  situation_de TEXT,
  background_de TEXT,
  assessment_de TEXT,
  recommendation_de TEXT,
  red_flags_de TEXT DEFAULT '[]',

  status TEXT NOT NULL DEFAULT 'draft',

  is_archived_for_nurse INTEGER NOT NULL DEFAULT 0,
  is_archived_for_doctor INTEGER NOT NULL DEFAULT 0,

  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  approved_at TEXT,
  sent_at TEXT,
  acknowledged_at TEXT
);