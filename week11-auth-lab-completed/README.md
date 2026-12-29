# Week 11 Lab – Login and Ownership Checks

SFWE475 / CPRG201 – Advanced Web Programming

This is the same Task Board from Week 10. Users now need to log in before they can open a task. They can only see and change tasks in their own projects. Passwords are checked with bcrypt, and sessions are saved in PostgreSQL.

## Setup (Windows PowerShell)

Open the project folder in VS Code. Make sure Node.js 20+ and Docker Desktop are running.

1. Install the packages and create the local environment file:

   ```powershell
   npm install
   Copy-Item .env.example .env
   ```

2. Start the PostgreSQL 16 container:

   ```powershell
   docker compose up -d
   docker compose exec db pg_isready -U postgres -d taskboard
   ```

   If a container called `taskdb` from last week's project is still running, stop it first. Only if you do not need that old container, remove it with `docker rm -f taskdb` and retry. This does not delete the old Docker volume. Do not remove any volume that contains important data.

3. On a **fresh** lab database, run all six migrations and load the demo data:

   ```powershell
   docker compose exec db psql -U postgres -d taskboard -v ON_ERROR_STOP=1 -f /db/migrations/001_create_users.sql -f /db/migrations/002_create_projects.sql -f /db/migrations/003_create_tasks.sql -f /db/migrations/004_add_due_date.sql -f /db/migrations/005_add_password_hash.sql -f /db/migrations/006_create_sessions.sql -f /db/seed.sql -f /db/seed_auth.sql
   ```

   This command is for the initial setup only. The seed resets the demo data. If the migrations have already been applied, do not run them again.

4. Generate the Prisma client and start the application:

   ```powershell
   npx prisma validate
   npx prisma generate
   npm run dev
   ```

5. Open http://localhost:3000 in the browser.

## Demo accounts

| User | Email | Password | Tasks |
| --- | --- | --- | --- |
| Amina | amina@example.com | password1 | 6 |
| Ben | ben@example.com | password2 | 2 |
| Chloe | chloe@example.com | password3 | 0 |

These are local lab accounts, not production credentials.

## Check the project

Stop the development server (Ctrl+C), then run:

```powershell
npm run typecheck
npm run build
```

See `LAB_REPORT.md` for the security test results, the OWASP table and the reflection answers.

The starter's PostgreSQL and Prisma design is unchanged. The Next.js version was updated within the 14.2 series to avoid the older version's npm security warning.
