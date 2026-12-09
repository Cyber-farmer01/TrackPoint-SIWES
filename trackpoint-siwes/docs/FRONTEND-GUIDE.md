# TrackPoint Frontend Review Guide

## What to review first

1. **Tutor dashboard:** check assigned-track student totals, the active-session banner and the quick actions.
2. **Attendance session:** generate a session for the tutor's assigned track and the correct cohort. Confirm that the register contains only that cohort's students.
3. **Manual attendance:** choose a student who has not signed in. The reason field must be completed before saving.
4. **Student experience:** switch to Student, check that the student cannot sign in before a tutor opens a matching session, and review the fingerprint prompt.
5. **Admin tools:** enrol a student, go through the fingerprint-registration demonstration, create a tutor, add a track and create a cohort with three meeting days.
6. **Reports and audit log:** create sample actions and confirm that local records are reflected in the reports and audit trail.
7. **Offline shell:** load the app once on localhost, then test that the app shell can reopen without a network connection.

## Important rules represented in the frontend

- Tutors can launch sessions only for their assigned track.
- A session is created for one track and cohort and has a configurable duration (two hours by default).
- Students are listed only when their track and cohort match the session.
- A student signs in once per session.
- Manual marking requires a reason and is recorded as `manual`.
- The default sign-out lock mode is `session_end`; the settings screen also exposes `student_signin` as an alternative.
- The default sign-out grace window is 30 minutes.
- Sessions are checked against the cohort's three scheduled meeting days.
- Unfinished sign-ins are marked `incomplete` and students without an attendance record are marked `absent` when the local demo finalization runs.

## Review boundary

This is a frontend prototype, not a trusted attendance authority. All security-sensitive rules must be reimplemented and enforced server-side during backend development. In particular, never trust a client-supplied attendance status, browser clock, mock fingerprint result or local sync record.
