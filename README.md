# FitForge
Persian-first offline fitness planner built with Vite and Capacitor.

## Features
- Weekly split: 3 dumbbell/EZ-bar days, 3 no-equipment calisthenics days, and one optional completion day.
- Seven muscle groups with bilingual exercise names and target-muscle descriptions.
- Exercise completion tracking persisted in localStorage.
- Responsive dark mobile interface.

## Build locally
Requires Node.js 20+ and Java 17.
```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

## GitHub APK build
Upload this repository to GitHub. Open **Actions → Build Android APK → Run workflow**.
Download the `FitForge-debug-apk` artifact when the workflow succeeds.

## Training safety
The plan defaults to 3 sets and moderate rep ranges. Start with 2–3 reps in reserve; do not take every set to absolute failure. Adjust load and range of motion to your capacity. The bodyweight back and biceps exercises are limited by the absence of a pull-up bar or resistance equipment and are not equivalent to loaded pulling exercises.

## Illustration note
This version uses simple muscle-group symbols and target-muscle descriptions, not photographic movement tutorials.
