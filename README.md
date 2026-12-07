# Rabbit Tracks Journal

Rabbit Tracks Journal is a personal research journal that gives people a place to keep track of their questions, discoveries, notes, and sources.

I wanted to build something that makes it easier to follow an idea, write down something interesting, and come back to it later without having information scattered across different places.

The goal is to create a simple, organized space where research can grow over time.

## What I'm Building

Rabbit Tracks Journal lets users:

- Create research entries and organize them as questions or discoveries.
- Edit and delete existing entries.
- Keep notes connected to their research.
- Save references to sources and review every source in one place.
- Search through their existing research.

## Project Status

Everything listed above works. The frontend is HTML, CSS, and JavaScript in `public/`, and Express serves it along with the API.

Right now I'm focusing on understanding the app I built, practicing the fundamentals behind it, making small improvements I can explain, and testing it so it's ready to demo.

The plan is in `docs/TECHNICAL_PLAN.md`, and what I've done so far is in `docs/DEVELOPMENT_LOG.md`.

## Technology

- **Frontend:** HTML, CSS, and JavaScript, one page per screen in `public/`
- **Backend:** Node.js and Express
- **Database:** MongoDB Atlas with Mongoose
- **Packages:** `express`, `mongoose`, and `dotenv`

## Getting Started

### Requirements

- [Node.js](https://nodejs.org/) version 22.22 or newer (developed with Node 24)
- A MongoDB Atlas database and its connection string
- An internet connection (needed to reach MongoDB Atlas)

### Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file by copying the example:

   ```bash
   cp .env.example .env
   ```

   Add your MongoDB Atlas connection string as `MONGODB_URI`. `.env` holds your real settings and is ignored by git. Never commit it.

3. Start the server:

   ```bash
   npm run dev
   ```

   `npm run dev` restarts the server automatically when you save a file. Use `npm start` to run it without restarting. The terminal shows `Connected to MongoDB (database "…")!` when the database connection works, followed by a line about the sample entries. If the connection or the sample setup fails, the server stops with an error instead of starting.

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Purpose |
| --- | --- |
| `PORT` | Port the server listens on. Defaults to `3000`. |
| `MONGODB_URI` | MongoDB Atlas connection string. Required. |

## Sample Entries

`data/sample-entries.json` holds eight research entries on topics I'd actually look up: elevator pitches, explaining technical work simply, form submission, databases, APIs, accessibility, usability, and Incognito mode. There are four questions and four discoveries, with 19 sources from places like MDN, W3C, Harvard Catalyst, and Nielsen Norman Group. Every claim was checked against its source page when the entries were written.

There's no command to run: the first time the server starts on a database, it adds them automatically, so the app never opens empty. It only does this once per database and skips databases that already have other entries, so samples you edit or delete stay that way. The first set of samples (rabbit facts) is removed from databases that still have it, except for any entry that was edited. The details are in `docs/TECHNICAL_PLAN.md`.

## Deploying to Render

Deployment is planned but hasn't started. When it does, Render will need:

- A Web Service created from this repository, with the build command `npm install` and the start command `npm start`.
- `MONGODB_URI` set in Render's environment settings. Render sets `PORT` itself.
- Render allowed under Network Access in MongoDB Atlas. Render's free tier doesn't have a fixed IP address, so this usually means allowing `0.0.0.0/0`.
- Node.js 22.22 or newer. `package.json` doesn't pin a version yet.

No seeding step is needed: the sample entries set themselves up on the first start. The app uses whichever database is in `MONGODB_URI`, so if Render and my computer use the same connection string, they share the same entries. On Render's free tier, the app goes to sleep after a while without visits, so the first page load afterwards is slow.

There's no login, so anyone who can open the deployed app can add, edit, or delete entries.

## API

All routes return JSON. Errors return `{ "error": "message" }`. This includes requests to an unknown `/api` address (404), request bodies that aren't valid JSON (400), and request bodies over 100kb (413).

| Method | Route | Purpose | Responses |
| --- | --- | --- | --- |
| GET | `/api/entries` | All entries, most recently updated first | 200 |
| GET | `/api/entries/:id` | One entry | 200, 400 invalid ID, 404 not found |
| POST | `/api/entries` | Create an entry | 201, 400 invalid data |
| PUT | `/api/entries/:id` | Update an entry (fields left out stay the same) | 200, 400 invalid ID or data, 404 not found |
| DELETE | `/api/entries/:id` | Permanently delete an entry | 200, 400 invalid ID, 404 not found |

An entry has a `title` (required), `type` (`"question"` or `"discovery"`, required), `notes`, and `sources` (each with a required `title` and an optional `url`). `notes` and `sources` can be left out, but not set to `null`. `createdAt` and `updatedAt` are added automatically.

## Project Structure

```
rabbit-tracks-journal/
├── server.js          # Express server: connects to MongoDB, sets up the sample entries, serves the frontend and the API
├── models/Entry.js    # Mongoose model for a research entry
├── routes/entries.js  # API routes for entries
├── data/              # The eight sample entries and the code that adds them on startup
├── public/            # The frontend: one HTML page per screen, styles.css, and js/
├── docs/              # Planning and development documentation
├── package.json       # Scripts and dependencies
├── .env.example       # The environment variables to set
└── .gitignore         # Keeps node_modules/, .env, and other local files out of git
```
