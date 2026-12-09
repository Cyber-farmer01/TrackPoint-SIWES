# AI Build Prompts: SIWES Fingerprint Attendance System

Paste the **Context Block** at the start of every new chat, then add the **Phase Prompt** you need.

---

## Context Block (always paste first)

```
I'm building an offline-first, fingerprint-based student attendance system for
SIWES (industrial training) students. Stack: HTML, CSS, vanilla JavaScript on the
frontend; PHP (PDO, no framework) + MySQL on the backend. Offline support uses a
Service Worker and IndexedDB with a sync queue. Fingerprint auth goes through a
pluggable adapter (WebAuthn by default, external scanner optional).

Users: Admin, Course Tutor, Student.
Training lasts 3 or 6 months, 3 days per week, across learning tracks (Cyber
Security, Software Development, Data Analysis, etc.).

Rules:
- Only a course tutor can launch an attendance session for their track.
- A session lasts 2 hours then expires automatically (configurable).
- A student signs in once per session with a fingerprint.
- After sign-in, a student cannot sign out until the 2 hours have elapsed
  (button disabled with a countdown).
- Statuses: present, incomplete, absent, manual.
- Everything must work offline and sync later; the server re-verifies all
  offline records and de-duplicates by UUID.

The full documentation is in the README.md of the repo (pasted below / attached).
Follow its folder structure, database schema and API design exactly.
```

---

## Phase 1 Prompt: Frontend

```
Build the complete frontend for this system inside /public using only HTML, CSS
and vanilla JavaScript (no frameworks).

Requirements:
1. Pages for all three roles:
   - Admin: dashboard, tracks, cohorts, tutors, students (with enrol form and
     fingerprint enrolment step), reports, settings, audit log.
   - Tutor: dashboard, launch session (with live countdown and live attendee
     list), manual mark with reason, track reports.
   - Student: sign in / sign out screen with fingerprint prompt, sign-out
     countdown lock, personal attendance history and percentage.
2. Login page with role-aware redirect.
3. PWA: manifest.webmanifest and sw.js caching the app shell.
4. IndexedDB layer (db.js) for students, credentials, sessions, attendance
   and a sync queue.
5. sync.js: push the queue to POST /api/sync when online, retry with backoff,
   show status (Online / Offline / Pending N / Synced).
6. fingerprint.js: an adapter interface with a WebAuthn implementation
   (register + verify) and a mock implementation for development.
7. api.js: a fetch wrapper that falls back to mock data until the backend exists.
8. Responsive, mobile-first, clean modern design, accessible (labels, focus
   states, ARIA live regions for timers and toasts).
9. Use CSS variables for theming; keep CSS in base.css and components.css.

Deliver file by file, with the full code for each file and a short note on how
to run it locally.
```

---

## Phase 2 Prompt: Backend (for tomorrow)

```
Now build the backend in /api using PHP 8 (PDO, no framework) and MySQL.

1. Write database/schema.sql and seed.sql from the README schema.
2. Front controller (index.php) with a small router, JSON responses, CORS and
   error handling.
3. Core: Database (PDO singleton), Auth (session or JWT), Validator, Response.
4. Middleware: authentication and role checks (admin / tutor / student).
5. Controllers for every endpoint in the README API table.
6. Business rules enforced server-side:
   - tutor can only launch sessions for assigned tracks on scheduled days
   - session ends_at = starts_at + configured duration
   - one sign-in per student per session
   - sign-out rejected until the lock period has passed
   - finalize job: mark incomplete / absent
7. POST /api/sync: validate each queued record, verify the WebAuthn assertion
   against the stored public key, de-duplicate by UUID, return accepted and
   rejected lists with reasons.
8. GET /api/sync/bootstrap: return the reference data for offline use.
9. Security: prepared statements, password_hash, rate limiting on login/sync,
   audit logging.

Give the code file by file, plus testing steps (curl examples).
```

---

## Tips for Better Results

- Work **one phase and one file group at a time**; ask the AI to continue rather than rewriting everything.
- When something breaks, paste the exact error message and the file it came from.
- Ask for a **review pass** at the end of each phase: "Check this against the README rules and list anything missing."
