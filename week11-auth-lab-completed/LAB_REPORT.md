# Week 11 Lab Report – Login and Ownership Checks

**Student:** Azad Renas Günaşan  
**Student ID:** 2203060058  
**Course:** SFWE475 – Advanced Web Programming

## What changed?

The Task Board used to show all tasks to anyone who opened it. Now users need to log in. Their passwords are checked with bcrypt, and the database keeps a session for seven days. The task and project queries also check the owner's ID, so users cannot access another user's work.

## Security test results (Part 6)

The application was tested in Chromium with a real PostgreSQL 16.16 test database. All six SQL migrations and both seed files were applied before testing.

| Test | What was tested | Expected result | Actual result |
| --- | --- | --- | --- |
| 6.1 | Open /tasks without logging in | Login page | Redirected to /login. Pass. |
| 6.2 | Enter an incorrect password | One generic error | "Email or password is incorrect." Pass. |
| 6.3 | Open Ben's task (ID 7) as Amina | Not Found | The page returned 404. Pass. |
| 6.4 | Change the task ID in the form to Ben's task (ID 8) | Item not found; no change | "We could not find that item." Task 8 still had done = false in the database. Pass. |
| 6.5 | Change the project ID to Ben's project (ID 3) and add a task called Sneaky | Related item missing; no task created | "A related item is missing." The database had zero tasks called Sneaky. Pass. |
| 6.6 | Log out and press the Back button | Login page | Returned to /login. The session row and cookie were both removed. Pass. |

For test 6.4, task 3 was used instead of task 1 because task 3 starts as unfinished. This makes the forged action try to change Ben's unfinished task to done, which is a clearer check.

## Other checks

| Check | Result |
| --- | --- |
| Amina | 6 tasks on 2 pages; only Web App and Study Plan in the project list. |
| Ben | 2 tasks; only Lab 9 and Someday in the project list. |
| Chloe | 0 tasks and no projects. |
| Valid login | A seven-day session is created with an HttpOnly, SameSite=Lax cookie. |
| Unknown email | The same message as a wrong password. |
| Own tasks | Amina could add a task and change the status of her own task. |
| Old session | The deleted session ID could not be used to log in again. |
| Prisma | Schema validation and client generation passed. |
| TypeScript and build | Both npm run typecheck and npm run build passed. |
| Repository layer | No direct Prisma imports or calls in app or components. |

## OWASP 2025 risks

| Risk | Where in the code |
| --- | --- |
| A01 Broken Access Control | The tasks and projects repositories check the owner's ID. Task pages and server actions also check the logged-in user. |
| A04 Cryptographic Failures | The password_hash column stores bcrypt hashes instead of plain passwords. lib/auth.ts uses bcrypt to check passwords. |
| A07 Authentication Failures | lib/auth.ts handles login, logout, session expiry and cookie settings. A wrong email and a wrong password have the same error message. |
| A10 Mishandling of Exceptional Conditions | lib/errors.ts maps database errors to friendly messages. app/tasks/actions.ts handles invalid input and catches database errors when creating or updating tasks. |

## Checklist

- [x] Passwords are stored as bcrypt hashes.
- [x] Wrong emails and wrong passwords produce the same message.
- [x] Sessions use HttpOnly and SameSite cookies, and logout removes the session from the database.
- [x] Protected pages and task actions check the user on the server.
- [x] The task and project repository queries check ownership.
- [x] All six security tests passed.
- [x] Typecheck and build passed.

## Reflection (Part 6.13)

**1. Why must the action check the user even though the page already did?**

A user can send a request to an action without opening the page. That is why the action needs its own login check.

**2. What did putting the owner in the query protect against?**

It stops users from reading or editing tasks that belong to someone else. Even if they change a task ID or project ID in the browser, the database query will still check who owns it.

**3. Which risk from the OWASP list would still be open in this app?**

Authentication failures (A07) are still possible because there is no limit on login attempts. Someone could keep trying passwords, so adding a rate limit would make the login safer.

## Test environment note

All results above were obtained with an actual PostgreSQL 16.16 database and a headless Chromium browser, using a local production build. Docker Desktop was not available in the test environment. The project's Docker Compose file is kept for the lab setup on Windows; that Docker-specific setup should be run on the student's computer.
