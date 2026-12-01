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

I'm rebuilding Rabbit Tracks Journal from the ground up. I'm using this version to take a more deliberate approach to planning, designing, and developing the application.

**Completed:**
- Project foundation: Node.js project, Express server serving the frontend from `public/`, environment-variable handling.
- MongoDB Atlas connection, entry model, and API routes for creating, reading, updating, and deleting entries.
- Application layout: sidebar navigation between Dashboard, Research Library, Questions, Discoveries, Sources, and Settings.
- Research entry editor: creating and editing entries from the frontend, with validation messages.
- Research Library list (with Questions and Discoveries filtering) and the Entry View, including deleting entries.
- Dashboard recently updated entries, and search (titles and notes) on the Dashboard and Research Library.
- Sources page: every source from every entry in one list, each linked back to its entry.
- Responsive layout checked on every page at widths from 320px to 1440px.
- Eight sample research entries that are set up automatically the first time the server starts.
- Foundation fixes: every API error is returned as JSON, and the API refuses null notes or sources.

**Still to come, in this order:**
- Migrating the frontend to React.
- CSS and visual design work.
- Final testing.
- Deploying to Render, as the last stage (see [Deploying to Render](#deploying-to-render)).

I'll be documenting the process as I go, including design decisions, technical choices, challenges, and improvements.

## Technology

- **Frontend:** HTML, CSS, and JavaScript (separate HTML pages, no framework)
- **Backend:** Node.js and Express
- **Database:** MongoDB Atlas with Mongoose
- **Packages:** `express` (web server), `mongoose` (database model and validation), `dotenv` (loads settings from `.env`)

## Getting Started

### Requirements

- [Node.js](https://nodejs.org/) version 22 or newer (developed with Node 24)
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

`data/sample-entries.json` holds eight research entries about rabbits (four questions and four discoveries, with 21 sources). Every claim was checked against its source page when the entries were written.

There's no command to run. When the server starts, `data/init-sample-entries.js` sets them up before the app accepts requests:

- If setup has already run on this database (a record in the `app_state` collection says so), nothing happens. Sample entries you edit or delete stay that way after restarts.
- It removes the old test entry from M2 if it's still there. It only matches that exact entry (its ID and its placeholder notes).
- If the database has any other entries, they're left alone and the samples aren't added.
- Otherwise it adds the samples. Each one has a fixed ID starting with `64656d6f` ("demo" in hexadecimal) and is only ever inserted, never updated, so restarts or several servers starting at once can't create duplicates. If setup is interrupted, the next start finishes it.

The sample dates are set relative to when setup runs, so the entries look like recent research. After that they're ordinary entries that can be edited, searched, filtered, and deleted.

## Deploying to Render

Deployment is the last planned stage, after the work listed under Project Status, and it hasn't started. When it does, Render will need:

- A Web Service created from this repository, with the build command `npm install` and the start command `npm start`.
- `MONGODB_URI` set in Render's environment settings. Render sets `PORT` itself.
- Render allowed under Network Access in MongoDB Atlas. Render's free tier doesn't have a fixed IP address, so this usually means allowing `0.0.0.0/0`.
- Node.js 20.19 or newer, which Mongoose 9 requires. `package.json` doesn't pin a version yet.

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
├── server.js          # Express server: connects to MongoDB, sets up sample entries, serves public/, mounts the API routes
├── models/
│   └── Entry.js       # Mongoose model for a research entry
├── routes/
│   └── entries.js     # API routes for entries
├── data/
│   ├── sample-entries.json   # The eight sample research entries with verified sources
│   └── init-sample-entries.js # Sets up the sample entries on startup (once per database)
├── public/            # Files sent to the browser
│   ├── index.html     # Dashboard
│   ├── library.html   # Research Library (also Questions and Discoveries with ?type=)
│   ├── entry.html     # Entry View: one entry with Edit and Delete (?id=)
│   ├── editor.html    # Create an entry, or edit one with ?id=
│   ├── sources.html   # Every source from every entry
│   ├── settings.html  # Placeholder
│   ├── styles.css     # Shared styles for every page
│   └── js/
│       ├── api.js     # Shared functions for calling the API
│       ├── nav.js     # Highlights the current sidebar link
│       ├── entry-list.js # Shared list items and search for the Dashboard and library
│       ├── source-item.js # Shared code for showing a source (Entry View and Sources)
│       ├── dashboard.js  # Recent entries and Dashboard search
│       ├── library.js # Lists entries, filtered by ?type= and search
│       ├── entry.js   # Shows one entry; handles Delete
│       ├── editor.js  # Loads, checks, and saves the editor form
│       └── sources.js # Lists the sources from every entry
├── docs/              # Planning and development documentation
├── package.json       # Project information, scripts, and dependencies
├── .env.example       # Template listing the required environment variables
└── .gitignore         # Keeps node_modules/ and .env out of git
```
