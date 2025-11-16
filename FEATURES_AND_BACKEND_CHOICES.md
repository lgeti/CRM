# To Do + Timesheets App — Features, Vue Frontend, and Backend Choices

This document describes a recommended feature set for a combined To Do (task) and Timesheets (time tracking) app, the preferred Vue-based frontend stack, and several backend options with pros/cons and recommended pairings. Use this as the context file to attach when asking the assistant to scaffold code, generate APIs, or design migrations.

---

## High-level goals

- Lightweight, pleasant UX for managing tasks and tracking time.
- Accurate timesheet entries (manual and timer-based), with support for running timers and offline usage.
- Clear billing/reporting for billable projects and exportable reports for invoicing.
- Scalable backend options: from serverless/BaaS for prototypes to self-hosted Postgres + API for teams.

---

## Core features (must-have)

1. Tasks / To Do
   - Create / Read / Update / Delete tasks
   - Task fields: title, description/notes, projectId (optional), status (todo/in-progress/done), priority, estimateHours, dueDate, tags
   - Recurring tasks (optional): daily/weekly/monthly with simple scheduler
   - Task comments / activity log
   - Filtering & saved views (by project, tag, due date, status)
   - Bulk actions (complete, assign, change project)

2. Projects & Clients
   - Project CRUD with client association
   - Per-project settings: billable (true/false), default hourlyRate, default tags
   - Client CRUD and basic contact info

3. Time Tracking / Timesheets
   - Create time entries manually and via start/stop timer
   - Time entry fields: id, userId, projectId (optional), taskId (optional), start (ISO), end (ISO|null), durationSeconds (computed at stop or server-side), description, isBillable
   - Running entry support (end=null) — UI computes live duration
   - Rounding options (none / nearest 5/10/15 min) in settings
   - Daily timesheet view (group entries by date) and weekly summary
   - Prevent overlapping entries or show warnings (configurable)
   - Approvals & notes for submitted timesheets (team flow)

4. Billing & Reporting
   - Compute billable and non-billable hours per project / task / client / user
   - Export CSV / Excel / PDF reports for invoice preparation
   - Simple invoice export (summary of billable entries * hourlyRate)

5. Account & Settings
   - User account with name/email and preferences (timeZone, weekStart)
   - App-level settings: currency, rounding, default hourly rates, working hours

6. Persistence & Sync
   - Offline-first UX: local persistence (IndexedDB) with background sync
   - Conflict handling: last-writer-wins for trivial fields; manual conflict resolution for overlapping/critical data

7. Security & Compliance
   - Authentication (recommend: OAuth + JWT or provider-managed like Firebase Auth / Supabase Auth)
   - Authorization scopes (view/edit/time-entry/approve)
   - Data export and delete (GDPR-friendly)

---

## Nice-to-have features (v2+)

- Timeline or calendar view of time entries and tasks
- Idle detection and suggestion to stop timer
- Pomodoro timer mode
- Project budgets and alerts when hours reach thresholds
- Integrations (Slack, Google Calendar, QuickBooks, Zapier)
- Desktop & mobile PWA with native-like offline sync
- Multi-currency billing and exchange rates

---

## Frontend (Vue) recommended stack

- Framework: Vue 3 (Composition API)
- Bundler / dev server: Vite
- State management: Pinia (simple, modular stores) or Vuex if you prefer established patterns
- Router: Vue Router
- UI library (pick one):
  - Vuetify (material, full-featured)
  - Naive UI / Element Plus / Tailwind UI (if you prefer TailwindCSS for utility-first styling)
- Date / time handling: date-fns or luxon (prefer luxon for timezone-aware handling)
- Persistence on client: IndexedDB via localForage or idb-keyval (for larger datasets and offline).
- Testing: Vitest + Vue Testing Library for unit/component tests
- Linting / formatting: ESLint + Prettier, TypeScript (recommended for type safety)

Why Vue 3 + Vite: fast dev server, smaller bundles, excellent DX.

---

## Mobile-first & accessibility checklist

Make the UI simple and friendly for older phone users by applying these concrete design rules and patterns.

- Touch targets: minimum ~44px (tap area), prefer 48–56px for primary actions.
- Font size: base 16–18px; headings larger; avoid very small labels.
- Contrast: follow WCAG 2.1 AA (text contrast ≥ 4.5:1 for body text; 3:1 for large text).
- Spacing: generous line-height and padding; avoid cluttered lists.
- Controls: large primary CTA for start/stop timer; large list rows with single-tap actions.
- Visual affordances: strong primary color for actions, clear secondary styles for less-important buttons.
- Minimize cognitive load: short labels, consistent icons + text (icon-only is confusing for some older users).
- Use native pickers where possible (date/time inputs) and give clear labels and helper text.
- Provide confirmation/undo for destructive actions (deletes, discards).
- Accessibility: ensure ARIA labels where needed, use aria-live for timer events, and manage focus for dialogs and navigation.
- Onboarding & help: include a short guided tour and an always-available Help screen with simple language and screenshots.

### Quick UI patterns for mobile

- Bottom navigation with 3 tabs: Tasks, Timer, Timesheets/Reports — large icons + labels.
- Timer screen: very large elapsed time digits, large Start/Stop button (56–72px), and clear billable toggle and note button.
- Task list: tall tappable rows (64–80px) with a single primary action; use swipe/long-press for quick actions (Complete, Start timer).
- Timesheet view: grouped by date with daily totals prominent and large edit buttons for entries.

### Theme tokens (starting values)

- Base font-size: 16px
- Primary button height: 56px; border-radius: 10px
- List row height: 64–80px
- Padding scale: 12 / 16 / 20 px
- Large timer digits: 40–56px

These patterns map naturally to Vuetify theme tokens if you choose Vuetify for rapid, accessible components.

---

## Backend — Firebase (chosen for MVP)

For an MVP and a fast prototype, choose Firebase as the backend so you can ship quickly with minimal server code. This document now assumes Firebase (Firestore + Firebase Auth + Cloud Functions) is the selected backend.

Why Firebase for the MVP:
- Fast developer experience: built-in Auth, hosting, realtime DB (Firestore), and Cloud Functions.
- Offline-first support on the client with Firestore SDK.
- Minimal backend maintenance and easy scaling for early users.

Notes and recommended patterns when using Firebase for this app:
- Data model: model denormalized/duplicate where needed — Firestore is document-oriented. Keep frequently-read aggregates (e.g., project totals) either in denormalized fields or maintain them with Cloud Functions.
- Time handling: store ISO timestamps in UTC using Firestore Timestamp type. Use server-side Cloud Functions to compute and finalize durations when stopping timers to avoid clock tampering.
- Reporting & aggregation: for complex billing reports, consider exporting Firestore data to BigQuery (via scheduled exports or Cloud Functions) and run analytic queries there.
- Security rules: implement restrictive Firestore Security Rules and use Firebase Auth to enforce user-level access (e.g., only allow users to write their own time entries unless granted permission).
- Server-side logic: implement Cloud Functions for critical operations (stop timer, finalize timesheet, merge client sync ops) so validation and canonical timestamps are server-authoritative.
- Offline & sync: enable Firestore offline persistence on the client (IndexedDB). Maintain a small local op-log for edge-case conflict resolution if you need it.

Limitations and trade-offs to be aware of:
- Non-relational queries: joins/complex aggregations are harder than SQL — plan for duplication or an ETL into BigQuery/Postgres for heavy reporting.
- Cost and vendor lock-in: monitor read/write costs (Firestore pricing) and keep an export/migration plan if you plan to move off Firebase later.

If you later need stronger relational querying and server-side control, migrating to Postgres-based services (Supabase/Hasura/Prisma) is straightforward but will require schema and sync work.

### Firebase cost & data / network tips (keep it free on Spark)

To stay within the Firebase Spark free-tier for a small team, follow these practical rules in your client and server design:

- Only write start & stop events. Do not perform periodic writes for every timer tick — record start when starting and a single update when stopping.
- Use onSnapshot listeners only for a small set of active documents (the current user's running entry and essential user/profile data). Avoid snapshotting large collections.
- Cache lists in client memory / IndexedDB and re-query only when needed (use pagination / lazy loading for long lists).
- Batch writes where it makes sense (e.g., multi-field updates) to reduce per-write costs.
- Avoid calling Cloud Functions for every UI action. Reserve Cloud Functions for critical server-authoritative operations (finalizeEntry, merge sync ops) and invoke them once per meaningful event.
- Debounce and coalesce frequent client-side changes before saving to Firestore.
- Use Firestore offline persistence so the app reads mostly from local cache and syncs when necessary.
- Monitor reads/writes and set up billing alerts in Firebase console; use the Emulator Suite for development to avoid real usage charges.

These steps will dramatically reduce Firestore reads/writes and Cloud Function invocations — the main cost drivers that push an app beyond the Spark free tier.

---
---

## Example API endpoints (REST-style) — useful if you pick a custom backend

- POST /api/auth/login
- GET /api/users/:id
- GET /api/projects
- POST /api/projects
- GET /api/tasks?projectId=...&status=...
- POST /api/tasks
- PATCH /api/tasks/:id
- POST /api/time-entries (start manual or server-authoritative create)
- PATCH /api/time-entries/:id (stop entry => sets end + duration)
- GET /api/reports/hours?start=YYYY-MM-DD&end=YYYY-MM-DD&groupBy=project|user
- POST /api/sync (merge client changes with server and return resolved state)

Notes: prefer server-side time stamping for finalization (to detect clock tampering) and include ETags or change tokens for efficient sync.

---

## Data-model sketch (top-level entities)

- appMeta { schemaVersion, lastSyncedAt }
- users { id, name, email }
- projects { id, name, clientId, defaultHourlyRate, billable }
- clients { id, name }
- tasks { id, projectId, title, status, priority, estimateHours, tagIds }
- timeEntries { id, userId, projectId?, taskId?, start, end?, durationSeconds?, description, isBillable }
- timesheets { id (per user+date/week), userId, dateRange, entryIds }

Store times as ISO strings in UTC and render in local time on the client using luxon.

---

## Offline / sync strategy (recommended)

- Client persists to IndexedDB; app keeps a local change log (op log) for actions while offline.
- On connectivity, perform a sync endpoint that accepts the op log, applies server-side validation, and returns a merged authoritative state plus conflict list.
- Simple conflict resolution: server authoritative for durations/timestamps; last-writer-wins for non-critical fields; prompt user for conflicting time entries or overlapping entries.

---

## Next steps you can ask me to do with this file attached

- Generate a Vue 3 + Pinia scaffold matching the data model and basic UI pages (Tasks list, Task editor, Timesheet view, Timer component).
- Generate TypeScript interfaces and a Pinia store for the state shape above.
- Produce a Postgres schema + sample SQL migrations or a Prisma schema.
- Create a sync API and a sample server (Express/Nest/Hasura) that accepts the client op log and resolves conflicts.

---
