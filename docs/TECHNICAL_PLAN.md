# Rabbit Tracks Journal — Technical Plan

## How I'm Approaching Development

I'm rebuilding Rabbit Tracks Journal from the ground up, starting with the foundation instead of trying to implement everything at once.

I want to understand how each part of the application works, why it's needed, and how the pieces connect.

The application uses HTML, CSS, and JavaScript on the frontend, Node.js and Express on the backend, and MongoDB Atlas with Mongoose for storage (see Decision 7 in `DECISIONS.md`; this replaces the earlier React plan). I'm now migrating the frontend to React (stage 9 below). The frontend communicates with the application's own API to create, read, update, and delete entries. I'll introduce additional tools and technologies when there's a reason for them, rather than adding dependencies before I need them.

## Application Structure

I'm keeping the project structure straightforward.

**In place now:**
- `server.js` connects to MongoDB Atlas, sets up the sample entries, then starts the Express server, serves the frontend, and mounts the API routes. If the connection or the sample setup fails, it logs the error and exits with code 1 instead of starting. It also returns JSON for unknown `/api` addresses and for request errors (like badly formatted JSON), instead of Express's HTML error pages.
- `models/Entry.js` defines the shape and validation of a research entry (Mongoose).
- `routes/entries.js` contains the API routes for creating, reading, updating, and deleting entries.
- `data/` holds the eight sample entries (`sample-entries.json`) and `init-sample-entries.js`, which sets them up on startup (see Sample Entries below).
- `public/` contains one HTML file per screen (`index.html`, `library.html`, `entry.html`, `editor.html`, `sources.html`, `settings.html`), the shared `styles.css`, and a `js/` folder with `api.js` (shared API helpers), `nav.js` (shared sidebar highlighting), `entry-list.js` (shared list items and search for the Dashboard and library), `source-item.js` (shared source display for the Entry View and Sources page), and one script per page (`dashboard.js`, `library.js`, `entry.js`, `editor.js`, `sources.js`).
- Search, the Questions/Discoveries filters, and the Sources list run in the browser on entries already loaded from `GET /api/entries`. The API has no search or filter parameters.
- `client/` holds the React frontend that's replacing `public/` (stage 9, in progress). `App.jsx` lists the routes, `pages/` has one component per screen, and `components/` has the pieces screens share (`Sidebar`, `EntryListItem`, `SearchBox`, `SourceItem`). `api.js`, `entryHelpers.js`, and the `useEntries()` hook hold the shared code. Vite (`vite.config.mjs`) builds it into `dist/`, and in development runs it on its own server, sending `/api` requests to Express.
- The migration hasn't changed the backend, the API, the database setup, the sample entries, or `public/`. Until the switch-over, Express still serves `public/`.
- `.env` (local only, not committed) holds settings such as the port and database connection string. `.env.example` lists the variables needed.

**Planned:**
- Finishing the React migration (stage 9 below).
- Deploying to Render, as the last stage (requirements are in the README).

## Data Model

Each research entry is one document in the `entries` collection:

- `title` (required) and `type` (`question` or `discovery`, required)
- `notes`
- `sources`: a list stored inside the entry, each with a `title` (required) and an optional `url`
- `notes` and `sources` are optional but can't be `null`, because the pages expect text and a list
- `createdAt` and `updatedAt`, added automatically

Sources are stored inside their entry because each one belongs to a single entry and is deleted with it.

A separate `app_state` collection holds one record saying the sample entries have been set up on this database.

## Sample Entries

When the server starts, `data/init-sample-entries.js` runs before any requests are accepted:

1. If the `app_state` record exists, it does nothing.
2. It removes the old M2 test entry if it's still there, matching both its ID and its exact placeholder notes.
3. If there are any other entries, it stops without adding the samples, so existing data is left alone.
4. Otherwise it inserts each sample. Samples have fixed IDs, so the database refuses duplicates, and existing entries are never updated.
5. It saves the `app_state` record last, so an interrupted setup finishes on the next start. Because the record stays, samples I later edit or delete aren't restored.

Sample dates are stored as ages in days (`createdDaysAgo`, `updatedDaysAgo`) and turned into real dates when setup runs.

I'll expand the structure as the application grows. If something doesn't need its own folder or abstraction yet, I won't create one just to fill out the repository.

## Development Approach

I'll build the application in stages:

1. Set up the Node.js project and Express server, and make sure the development environment works. *(Completed)*
2. Connect to MongoDB Atlas, define the entry model, and build the CRUD API routes. *(Completed)*
3. Build the main layout and sidebar navigation. *(Completed)*
4. Build the shared research entry editor and connect it to the API (create and update). *(Completed)*
5. Build the Entry View (with delete) and the Research Library, including Questions/Discoveries filtering. *(Completed)*
6. Add dashboard data and search. *(Completed)*
7. Add the Sources and Settings screens, responsive styling, and sample entries set up on startup. *(Completed)*
8. Finish the remaining foundation work. *(Completed)*
9. Migrate the frontend to React, one screen at a time. *(In progress)*
   - Step 0: Vite, React, and React Router setup, the shared sidebar, and Settings. *(Completed)*
   - Step 1: Research Library, Questions, and Discoveries. *(Completed)*
   - Step 2: Dashboard, and the shared `useEntries()` hook. *(Completed)*
   - Step 3: Entry View and Delete. *(Completed)*
   - Step 4: Sources page. *(Completed)*
   - Step 5: Editor (create and edit), including the `/entries/new` route. *(Completed)*
   - Step 6A: Error boundary: a component around the screens that shows a message instead of a blank page if a screen fails to draw. *(Completed)*
   - Step 6B: Switch over: Express serves the built React app from `dist/` (with a fallback so addresses like `/entries/:id` work when loaded directly), and `public/` is removed.
10. CSS and visual design work.
11. Final testing: test the application and fix problems.
12. Deploy to Render.

I'll test each part as I build it instead of waiting until the end to find out whether everything works together.

## Learning Along the Way

I'm not treating AI-generated code as a substitute for understanding the application. I'll use documentation, experimentation, and AI assistance to help me work through unfamiliar concepts, but I want to be able to explain the code and defend the decisions I make.

I'll also document problems I encounter and how I resolve them so I have something useful to refer back to later.