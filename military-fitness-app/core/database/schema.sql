-- Military Fitness Bootcamp Challenge Database Schema

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    rank TEXT NOT NULL DEFAULT 'recruit',
    xp INTEGER NOT NULL DEFAULT 0,
    streak INTEGER NOT NULL DEFAULT 0,
    settings TEXT NOT NULL DEFAULT '{}', -- JSON string
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Missions table
CREATE TABLE IF NOT EXISTS missions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    date TEXT NOT NULL,
    type TEXT NOT NULL,
    target REAL NOT NULL,
    unit TEXT NOT NULL,
    load REAL,
    completed BOOLEAN NOT NULL DEFAULT 0,
    score REAL,
    penalties REAL NOT NULL DEFAULT 0,
    duration INTEGER, -- seconds
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    completed_at TEXT
);

-- Ruck sessions table
CREATE TABLE IF NOT EXISTS ruck_sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    date TEXT NOT NULL,
    distance_m REAL NOT NULL,
    duration_s INTEGER NOT NULL,
    elevation_m REAL NOT NULL DEFAULT 0,
    pack_weight_kg REAL NOT NULL,
    avg_pace_min_per_km REAL NOT NULL,
    gps_track TEXT, -- polyline or JSON
    completed BOOLEAN NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Badges table (predefined badges)
CREATE TABLE IF NOT EXISTS badges (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    criteria TEXT NOT NULL,
    icon TEXT NOT NULL,
    category TEXT NOT NULL,
    xp_reward INTEGER NOT NULL DEFAULT 0,
    rarity TEXT NOT NULL DEFAULT 'common'
);

-- User badges table (earned badges)
CREATE TABLE IF NOT EXISTS user_badges (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    badge_id TEXT NOT NULL REFERENCES badges(id),
    earned_at TEXT NOT NULL DEFAULT (datetime('now')),
    progress REAL DEFAULT 100,
    UNIQUE(user_id, badge_id)
);

-- Ranks table
CREATE TABLE IF NOT EXISTS ranks (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    min_xp INTEGER NOT NULL,
    max_xp INTEGER,
    icon TEXT NOT NULL,
    benefits TEXT NOT NULL DEFAULT '[]' -- JSON array
);

-- Clubs table
CREATE TABLE IF NOT EXISTS clubs (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    description TEXT,
    members_count INTEGER NOT NULL DEFAULT 0,
    is_private BOOLEAN NOT NULL DEFAULT 0,
    max_members INTEGER NOT NULL DEFAULT 50,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Club memberships table
CREATE TABLE IF NOT EXISTS club_memberships (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    club_id TEXT NOT NULL REFERENCES clubs(id),
    role TEXT NOT NULL DEFAULT 'member',
    joined_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(user_id, club_id)
);

-- Workout exercises library
CREATE TABLE IF NOT EXISTS workout_exercises (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    instructions TEXT NOT NULL, -- JSON array
    difficulty TEXT NOT NULL DEFAULT 'beginner',
    target_muscles TEXT NOT NULL DEFAULT '[]', -- JSON array
    equipment TEXT NOT NULL DEFAULT '[]', -- JSON array
    scaling_options TEXT NOT NULL DEFAULT '{}' -- JSON object
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_missions_user_date ON missions(user_id, date);
CREATE INDEX IF NOT EXISTS idx_missions_type ON missions(type);
CREATE INDEX IF NOT EXISTS idx_ruck_sessions_user_date ON ruck_sessions(user_id, date);
CREATE INDEX IF NOT EXISTS idx_user_badges_user ON user_badges(user_id);
CREATE INDEX IF NOT EXISTS idx_club_memberships_user ON club_memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_club_memberships_club ON club_memberships(club_id);