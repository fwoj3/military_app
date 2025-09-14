# Plan

Got it — here’s a tighter, polished English prompt you can paste into Claude Code (with the color system translated and refined).

# Prompt for Claude Code (paste as-is)

I want a mobile app called **Military Fitness Bootcamp Challenge** — a gamified strength & endurance program inspired by basic military training. Build a **production-ready scaffold** with example data and tests.

## Product goals

* Users complete **daily missions** (push-ups, sprints, **rucking** with a backpack, intervals, core).
* Earn **ranks** (Recruit → Private → Corporal → …) and **badges** (e.g., “Ranger 10 km”, “1,000 push-ups”).
* **Platoons/Clubs** (small communities), **leaderboards**, **weekly challenges**, **streaks**, and **DNF penalties** (missed mission).
* 2026 trend focus: **outdoor training + rucking** — include tracking for distance, pace, elevation, and pack weight.
* Target users: candidates for fitness tests and OCR races, plus anyone seeking discipline and competition.

## Tech stack & tooling

* **React Native + TypeScript + Expo** (default). Flutter acceptable, but prefer RN.
* **React Navigation**; state with **Zustand** (or Redux Toolkit).
* **SQLite/WatermelonDB** for offline-first; sync (mock API) on reconnect.
* **expo-location / sensors** for GPS; **HealthKit/Google Fit** integration (mock).
* **i18n** (EN/PL), **RTL-ready**, **Accessibility** (contrast, scalable text).
* **Jest** (unit), **Detox** (E2E), **ESLint/Prettier**, simple **CI** (GitHub Actions).

## Architecture

* Folders: `app/` (navigation), `features/` (missions, rucking, ranks, badges, social), `core/` (auth, api, db, theme, i18n), `ui/` (components), `lib/` (algorithms).
* Theming via **semantic tokens** (`primary`, `surface`, `success`, `warning`, `danger`, `accent`), with **Light & Dark** modes.
* Feature flags for optional functions.

## Data models (TypeScript types + SQLite schema + seed)

* `User { id, name, email, rank, xp, streak, settings { units:"metric|imperial", ruckWeightKg, notifications } }`
* `Mission { id, date, type:"pushups|sprints|ruck|strength|intervals|core", target, unit, load, completed, score, penalties }`
* `RuckSession { id, date, distanceM, durationS, elevationM, packWeightKg, gpsTrack: polyline }`
* `Badge { id, name, criteria, icon, earnedAt? }`
* `Rank { id, name, minXp }`
* `Club { id, name, code, membersCount }`
* `LeaderboardEntry { userId, xpWeek, xpAll }`
* `WorkoutLibrary` with exercise definitions, scaling, and progressions.

## Core logic

* **XP & ranks**: XP = base per mission type × intensity multiplier × execution quality; rank up when `minXp` is crossed.
* **Streaks**: +1 per day with ≥1 mission; one **grace day** per week to protect streaks.
* **Penalties**: −10% daily XP for DNF of a planned mission.
* **Progression**: auto-scaling from an initial assessment (levels A/B/C).
* **Rucking**: pace, distance, estimated energy; auto-pause when stationary; GPX import/export (mock).
* **Mission planner**: generator for 4/5/6 days/week over 8 weeks with microcycles.

## Screens (implement with mock data)

1. Onboarding + **Initial Assessment** (push-ups in 2 min, plank, 1 km time trial)
2. Home/Dashboard: today’s mission, rank, streak, badges, ruck summary
3. **Mission Detail**: steps, timers, rep counter, optional “drill instructor” audio cues
4. **Rucking Tracker**: map, distance, pace, pack weight, auto-pause, SQLite save
5. **Rank & Badges**: badge grid (locked/unlocked), progress bar to next rank
6. **Leaderboards**: weekly / all-time, filter by platoon
7. **Clubs/Platoon**: join via code, placeholder chat (mock), roster
8. Calendar, history, stats
9. Settings: units, pack weight, notifications, data export, theme
10. Paywall: **Freemium** + **Pro** (pro plans, premium clubs)

## Safety & health

* “Readiness check” screen (RPE, fatigue, injuries) → suggest deload when needed.
* Warm-up/cool-down prompts; difficulty scaling.

## Notifications

* Local: “Reveille! Mission at 06:00”, streak reminders.
* Push (mock): club challenges and weekly goals.

## UI/UX

* Aesthetic: **tactical / field manual**, bold headings, subtle animations.
* Components: **MissionCard**, **ProgressRing**, **RuckMap**, **RankChip**, **BadgeGrid**, **StreakFlame**.

## Deliverables (from you)

1. Project tree + key files
2. Implement at least 5 screens (Home, Mission, Rucking, Badges, Leaderboard) with mock data
3. **Theme layer** with tokens and 2 themes (Light/Dark) wired into RN
4. SQLite schemas + seed inserts
5. Mission generator + XP + rank up + streak logic
6. Tests: 1–2 unit tests per reducer/algorithm + 1 Detox E2E scenario
7. npm scripts, README with run steps + TODOs (integrations)
8. `COLORS.md` mapping HEX → semantic tokens (use palettes below)

---

## Color system (military vibe + strong readability)

### Palette A — “Camo Classic” (default)

* `--primary` (Ranger Green): **#2E4A3B**
* `--primary-600`: **#385B48** · `--primary-400`: **#3F6B53**
* `--surface` (Sand): **#E7E2D6**
* `--surface-variant`: **#D8D1C2**
* `--background`: **#F4F2EC**
* `--text` (Dark): **#17211B**
* `--muted` (Coyote Brown): **#8C6D3B**
* `--accent` (Safety Orange – CTA): **#FF6A00**
* `--success` (OD Green): **#3E6B4F**
* `--warning` (Amber): **#F2A900**
* `--danger` (Signal Red): **#C62828**
* `--outline`: **#4B5A50**

Usage: Primary for buttons, Accent for key CTAs (“Start Mission”), Muted for rank/badge chips, Surface/Background for cards and app background; Success/Warning/Danger strictly for states.

### Palette B — “Night Ops” (dark theme)

* `--bg` (Near-Black): **#0D1210**
* `--surface`: **#151C19**
* `--primary` (Forest): **#2F5D47**
* `--text` (Light): **#E7EFEA**
* `--muted`: **#6A7B72**
* `--accent` (Infrared): **#FF3B30**
* `--success`: **#3DDC84**
* `--warning`: **#FFC233**
* `--danger`: **#FF453A**
* `--outline`: **#2A3A33**

### Palette C — “Modern Tactical” (sporty)

* `--primary` (Deep Olive): **#3C5F52**
* `--surface`: **#F0F3F2**
* `--background`: **#FFFFFF**
* `--accent` (Electric Lime – progress/metrics): **#A3FF12**
* `--secondary` (Steel): **#6B7C86**
* `--text`: **#0F1412**
* `--success`: **#1FA773**
* `--warning`: **#F4B000**
* `--danger`: **#D92D20**
* `--outline`: **#D2D9D6**

**Accessibility & consistency**

* Aim for **WCAG AA 4.5:1** contrast for text (e.g., `#2E4A3B` on `#E7E2D6` passes).
* Reserve **Accent** for the most important actions (Start/Stop, Complete Mission).
* Icons & charts: stick to **primary/muted**; use **danger/warning/success** only for status.
* Keep animations subtle (spring/opacity), no flashing red.

**Semantic token example**

```
color.primary = #2E4A3B
color.accent = #FF6A00
color.bg = #F4F2EC
color.surface = #E7E2D6
color.text = #17211B
color.success = #3E6B4F
color.warning = #F2A900
color.danger = #C62828
color.outline = #4B5A50
```

Please provide code, helpful comments, and short reasoning for key design decisions.
