# TrackPoint — SIWES Attendance Management System

TrackPoint is the frontend prototype for an offline-first, fingerprint-based attendance platform for SIWES students. It follows the supplied project README and AI build prompt.

## Frontend stack

- HTML5, CSS3 and vanilla JavaScript
- IndexedDB for browser-side application state, attendance records and the sync queue
- localStorage as a fallback when IndexedDB is unavailable
- Service Worker and Web App Manifest for the PWA app shell
- Pluggable fingerprint adapter with a mock implementation for development

## Run locally

The Service Worker and WebAuthn require a secure context. `localhost` is suitable for development.

1. Extract/open the `trackpoint-siwes` folder in VS Code.
2. Open a terminal in the `public` folder.
3. Start a local server:

   ```bash
   php -S localhost:8000
   ```

   Alternatively, use another local development server.
4. Visit `http://localhost:8000`.

## Demo access

The login page allows you to switch between **Admin**, **Course Tutor** and **Student**. This is a frontend demonstration, so any demo password is accepted. The default role is Course Tutor.

- Tutor: `ibrahim@trackpoint.edu`
- Admin: `admin@trackpoint.edu`
- Student: `aisha@trackpoint.edu`
- Demo password: `demo12345`

## Main frontend workflows

### Course Tutor

1. Sign in as Course Tutor.
2. Open **Attendance session** or choose **Generate attendance** from the dashboard.
3. Select the tutor's assigned learning track and a cohort.
4. The prototype checks the cohort's scheduled meeting days before creating the two-hour session.
5. The session register lists students enrolled in that track and cohort.
6. Students who have not yet signed in can be manually marked by the tutor, but a reason is required.
7. The session timer closes sign-in at the configured end time. Students can sign out during the configured grace window.

### Admin

The admin dashboard provides student, tutor, track and cohort management, reports, settings and an audit log. Student enrolment includes a separate mock fingerprint-registration step.

### Student

The student dashboard shows the active session for the student's own track and cohort. Fingerprint sign-in is demonstrated through a mock adapter. The sign-out control remains locked until the configured lock time and is available only within the grace window. The student can view attendance history and a calculated attendance percentage from the local demo records.

## Demo data and reset

The prototype starts with sample Cyber Security, Software Development and Data Analysis students, two tutors, and two cohorts. Data is saved in IndexedDB and mirrored to localStorage as a fallback.

To reset the demo data, open the browser developer console and run:

```javascript
localStorage.removeItem('trackpoint_demo_v1');
indexedDB.deleteDatabase('trackpoint_offline');
location.reload();
```

## Current prototype boundaries

- Fingerprint registration and verification use a **mock adapter**. No real fingerprint is captured or verified yet.
- The API wrapper is prepared for the PHP backend, but the backend and MySQL database are not connected.
- The sync queue is stored locally. The current Sync action is a UI demonstration; it does not yet send records to a server.
- Client-side timers and statuses are for interface demonstration only. Production attendance rules, authorization, schedule checks, timestamps, WebAuthn assertion verification, de-duplication and finalization must be enforced by the PHP backend.
- The demo login does not authenticate real users.

## Project structure

```text
trackpoint-siwes/
├── README.md
├── docs/
│   ├── AI_PROMPT.md
│   └── FRONTEND-GUIDE.md
└── public/
    ├── index.html
    ├── manifest.webmanifest
    ├── sw.js
    ├── css/
    │   ├── base.css
    │   └── components.css
    ├── js/
    │   ├── app.js
    │   ├── api.js
    │   ├── db.js
    │   ├── fingerprint.js
    │   ├── sync.js
    │   ├── timer.js
    │   └── ui.js
    └── pages/  (reserved for future page separation)
```

## Next development phase

After reviewing and approving the frontend, the next phase is the PHP 8/PDO API, MySQL schema and seed data, role-based authorization, WebAuthn server verification, and real offline synchronization.
