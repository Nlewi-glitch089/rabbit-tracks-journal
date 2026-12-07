# Rabbit Tracks Journal — Development Log

A short record of what I've built and what's next. I update it as work actually happens.

---

## Planning

- Decided to rebuild Rabbit Tracks Journal in a new repository, keeping the original research journal idea.
- Planned the screens, navigation, and one shared editor for questions and discoveries.
- Made wireframes in Excalidraw (kept outside the repo) and mapped the user flows in `USER_FLOWS.md`.
- Set up the repository and the `docs/` folder.

## M1 — Express Server

- Chose HTML, CSS, and JavaScript for the frontend, with Node.js, Express, and MongoDB for the backend.
- Set up the Node project and `server.js`, which serves the pages in `public/` and logs each request.
- Added `.gitignore` and `.env.example`.

## M2 — MongoDB and API

- Connected to MongoDB Atlas with Mongoose and created the `Entry` model.
- Built the API routes to create, read, update, and delete entries.
- Tested every route with `curl`.

## M3 — Layout

- Built the shared sidebar layout on the Dashboard, Research Library, Sources, and Settings pages.
- Added the purple, cream, and gold styles, and a top bar instead of the sidebar on narrow screens.

## M4 — Entry Editor

- Built one editor page for creating and editing entries, with source rows and form checks.
- Added `js/api.js` so every page calls the API through the same functions.

## M5 — Research Library and Entry View

- The library lists entries, with Questions and Discoveries filters.
- Added the Entry View page with Edit and Delete.
- Pages show a message while loading, when there are no entries, and when something fails.

## M6 — Dashboard and Search

- The Dashboard shows the five most recently updated entries.
- Added search by title and notes on the Dashboard and in the library.

## Link Check and Demo Data

- Checked every link and button in the app.
- Added demo entries with checked sources (replaced in M7).

## M7 — Sources Page, Responsive Fixes, and Sample Entries

- Built the Sources page, which lists every source with a link back to its entry.
- Checked every page from phone to desktop widths and fixed long text that made pages scroll sideways.
- Sample entries now set themselves up when the server starts, instead of through a command.
- Tested in headless Chrome against test databases.

## Stage 8 — Finishing the Foundation

- API errors now always come back as JSON instead of HTML error pages.
- The API now rejects `null` for notes and sources.
- Fixed the library heading showing the wrong text for unexpected `?type=` values.

## New Sample Entries

- Replaced the rabbit sample entries with eight on topics I'd really research, with 19 checked sources.
- Updated the setup so my database switched to the new entries without removing any I had edited.

## Narrowing the Scope

- Narrowed the project to the HTML, CSS, and JavaScript app in `public/`, with Express, MongoDB, and Mongoose.
- Updated the docs to match and made a three-day plan to review my fundamentals.

---

## Current Focus

- Review and strengthen my existing JavaScript knowledge.
- Practice understanding the frontend and backend.
- Make small improvements I can explain.
- Test and prepare the application for demonstration.

## What's Next

- Three-day review: JavaScript basics, frontend JavaScript, then the backend.
- Small improvements from `TECHNICAL_PLAN.md`.
- Final testing and demo prep.
- Deploy to Render.
