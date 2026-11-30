# Game Vault

A game management web app for CSCI 5436. Users create accounts, log in, browse games, check games out, and manage their own checkouts on a "My Games" page.

**Stack:** HTML, CSS, JavaScript (frontend) · Express.js (backend) · MySQL (database)

## Branches

| Branch | Purpose |
|---|---|
| `main` | Stable, demo-ready code. Merge into it through pull requests only. |
| `frontend` | HTML pages, CSS, and client-side JavaScript in `public/` |
| `backend` | Express server, routes, controllers, and SQL in `src/` and `db/` |

## Setup

1. Install [Node.js](https://nodejs.org) and [MySQL Community Server 8.4 LTS](https://dev.mysql.com/downloads/mysql/).
2. Clone the repo and install dependencies:
   ```bash
   git clone <repo-url>
   cd game-vault
   npm install
   ```
3. Create the database. Always run `schema.sql` first, then `seed.sql`. Use either option:

   **Option A: phpMyAdmin (XAMPP/WAMP)**
   1. Start Apache and MySQL in the XAMPP/WAMP control panel.
   2. Open http://localhost/phpmyadmin.
   3. Click the **Import** tab, choose `db/schema.sql`, and click **Import** (or **Go**). This creates the `game_vault` database and its tables.
   4. Click **Import** again, choose `db/seed.sql`, and click **Import** (or **Go**) to load the sample data.

   **Option B: MySQL Workbench or the `mysql` command line**
   ```bash
   mysql -u root -p < db/schema.sql
   mysql -u root -p < db/seed.sql
   ```
4. Copy `.env.example` to `.env` and fill in your own MySQL password and a session secret.
5. Start the server:
   ```bash
   npm run dev
   ```
6. Open http://localhost:3000

## Project requirements checklist

- [ ] CRUD: create account / checkout, read games / my games, update due date or return, delete checkout
- [ ] At least one JOIN query (My Games page: checkouts ⋈ games ⋈ platforms)
- [ ] Security fix 1: bcrypt password hashing
- [ ] Security fix 2: parameterized queries (SQL injection prevention)
- [ ] Extra security: helmet headers, login rate limiting, input validation
- [ ] Scalability 1: MySQL connection pool
- [ ] Scalability 2: pagination on the games list
- [ ] Extra scalability: indexes on foreign keys, layered routes → controllers → db

## Folder structure

```
public/          HTML, CSS, client-side JS
src/server.js    Express app entry point
src/db.js        MySQL connection pool
src/routes/      URL routes
src/controllers/ Request handlers and SQL
src/middleware/  Login check
db/schema.sql    Tables and indexes
db/seed.sql      Sample data
```
