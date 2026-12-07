# Rabbit Tracks Journal — Technical Plan

## How I'm Approaching Development

I'm rebuilding Rabbit Tracks Journal from the ground up, starting with the foundation instead of trying to implement everything at once.

I want to understand how each part of the application works, why it's needed, and how the pieces connect.

The application uses HTML, CSS, and JavaScript on the frontend, Node.js and Express on the backend, and MongoDB Atlas with Mongoose for storage (see Decision 6 in `DECISIONS.md`). The frontend communicates with the application's own API to create, read, update, and delete entries. I'll introduce additional tools and technologies when there's a reason for them, rather than adding dependencies before I need them.

## Application Structure

I'm keeping the project structure straightforward.

**In place now:**

- `server.js` connects to MongoDB Atlas, sets up the sample entries, then starts the Express server, serves the frontend, and mounts the API routes. If the connection or the sample setup fails, it logs the error and exits with code 1 instead of starting. It also returns JSON for unknown `/api` addresses and for request errors (like badly formatted JSON), instead of Express's HTML error pages.
- `models/Entry.js` defines the shape and validation of a research entry (Mongoose).
- `routes/entries.js` contains the API routes for creating, reading, updating, and deleting entries.
- `data/` holds the eight sample entries (`sample-entries.json`) and `init-sample-entries.js`, which sets them up on startup (see Sample Entries below).
- `public/` contains one HTML file per screen (`index.html`, `library.html`, `entry.html`, `editor.html`, `sources.html`, `settings.html`), the shared `styles.css`, and a `js/` folder with `api.js` (shared API helpers), `nav.js` (shared sidebar highlighting), `entry-list.js` (shared list items and search for the Dashboard and library), `source-item.js` (shared source display for the Entry View and Sources page), and one script per page (`dashboard.js`, `library.js`, `entry.js`, `editor.js`, `sources.js`).
- Search, the Questions/Discoveries filters, and the Sources list run in the browser on entries already loaded from `GET /api/entries`. The API has no search or filter parameters.
- `.env` (local only, not committed) holds settings such as the port and database connection string. `.env.example` lists the variables needed.

I'll expand the structure as the application grows. If something doesn't need its own folder or abstraction yet, I won't create one just to fill out the repository.

## Data Model

Each research entry is one document in the `entries` collection:

- `title` (required) and `type` (`question` or `discovery`, required)
- `notes`
- `sources`: a list stored inside the entry, each with a `title` (required) and an optional `url`
- `notes` and `sources` are optional but can't be `null`, because the pages expect text and a list
- `createdAt` and `updatedAt`, added automatically

Sources are stored inside their entry because each one belongs to a single entry and is deleted with it.

A separate `app_state` collection holds a record saying the sample entries have been set up on this database (`sample-entries-2`). Databases set up with the first set of samples also still have that set's record (`sample-entries`).

## Sample Entries

When the server starts, `data/init-sample-entries.js` runs before any requests are accepted:

1. If the `sample-entries-2` record exists, it does nothing.
2. It removes the old M2 test entry if it's still there, matching both its ID and its exact placeholder notes.
3. If the database has the first set of samples (rabbit facts, marked by the `sample-entries` record), it removes the ones that were never edited, matching their fixed IDs. Editing an entry sets its `updatedAt` to the time of the edit, so an entry with an `updatedAt` later than that record's `completedAt` has been edited and is kept.
4. If there are any other entries, it stops without adding the samples, so existing data is left alone.
5. Otherwise it inserts each sample. Samples have fixed IDs, so the database refuses duplicates, and existing entries are never updated.
6. It saves the `sample-entries-2` record last, so an interrupted setup finishes on the next start. Because the record stays, samples I later edit or delete aren't restored.

Sample dates are stored as ages in days (`createdDaysAgo`, `updatedDaysAgo`) and turned into real dates when setup runs.

## Development Approach

I'm building the application in stages and testing each part as I go.

**Completed (stages 1–8):** the Express server, the MongoDB database and API, the layout and sidebar, the editor, the Research Library and Entry View, the Dashboard and search, the Sources and Settings pages with sample entries, and a final round of fixes. The details are in `DEVELOPMENT_LOG.md`.

**Next:**

1. Review the existing code until I can explain and trace it on my own: the frontend JavaScript, how it calls the API, and the Express routes, MongoDB, and Mongoose behind it.
2. Make small improvements I can explain, including small CSS fixes (see the list below).
3. Final testing and getting the app ready to demo.
4. Deploy to Render (requirements are in the README).

## Where Things Stand Now

**Already works** (in `public/`, served by Express):

- Creating, viewing, editing, and deleting entries
- The Research Library, with Questions and Discoveries filters
- The Dashboard, with recent entries and search
- The Sources page, which lists every source in one place
- Sample entries that set themselves up on startup
- JSON error messages from the API

**Small improvements** (ideas, none started; I'll only do ones I can explain):

- Go through the main workflow by hand (create, edit, search, delete) and write down anything broken or confusing.
- Fix small CSS problems I find while doing that.
- Shorten or reword comments in `public/js/` that I can't explain yet, once I understand the code.

## Learning Along the Way

I'm not treating AI-generated code as a substitute for understanding the application. I'll use documentation, experimentation, and AI assistance to help me work through unfamiliar concepts, but I want to be able to explain the code and defend the decisions I make.
