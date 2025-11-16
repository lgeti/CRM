# Dev README — To Do & Timesheets Starter

This is a minimal scaffold for a Vue 3 + Vite + Vuetify + Pinia app optimized for mobile-first time-tracking and tasks.

What is included
- Vite dev config
- Vue 3 app shell with routing (Timer, Tasks, Timesheets)
- Vuetify integration (theme-ready)
- Pinia stores: `useTimeStore`, `useTaskStore`
- Components: `Timer` (large start/stop button), `TaskList`
- `firebaseConfig.ts` stub (fill with your Firebase project values)

Quick start
1. Install dependencies

```powershell
cd C:\Coding\CRM
npm install
```

If you haven't already installed Vuetify and the icon font, run:

```powershell
npm install vuetify@^3.1 @mdi/font
```

Make sure your `package.json` includes `vuetify` and `@mdi/font` and re-run `npm install` if needed.

2. Fill `src/firebaseConfig.ts` with your Firebase project credentials.

3. Run the dev server

```powershell
npm run dev
```

If you see errors about missing Vuetify types or components, ensure `vuetify` and `@mdi/font` are installed and restart the dev server.

Optional: Use the Firebase Emulator Suite for safe local testing of Firestore/Auth/Functions.

Notes and next steps
- This scaffold intentionally avoids writing to Firestore on every timer tick. The store records start locally and computes duration on stop. Implement one-shot Firestore writes for start and stop to stay within the Firebase Spark free tier.
- Add Firestore security rules and a Cloud Function `finalizeEntry` for server-authoritative timestamps if needed.
- I can now:
  - Add unit tests for the Timer store and component (Vitest)
  - Implement Firestore writes + Cloud Function finalizeEntry stub
  - Scaffold a production build and hosting config for Firebase Hosting

If you'd like me to continue, tell me which of those to do next.
