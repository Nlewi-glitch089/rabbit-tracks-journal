# Rabbit Tracks Journal — Development Log

I'm using this log to keep track of my progress as I build Rabbit Tracks Journal. I want to document what I worked on, what I learned, what went wrong, and how I handled it.

I won't use this as a list of tasks I hope to finish. I'll update it as work actually happens.

---

## Project Reset and Planning

**What I worked on:**

- Decided to rebuild Rabbit Tracks Journal using a new repository.
- Kept the original research journal concept.
- Started defining the first version of the application.
- Established the initial screen list and navigation.
- Decided to use one editor for questions and discoveries.
- Began planning the application structure and documentation.

**What I learned:**

I need to understand the structure and purpose of the application before moving into implementation. Planning the screens and how they connect gives me a clearer starting point for development.

---

## Wireframes and User Flows

**What I worked on:**

- Created preliminary wireframes in Excalidraw for the dashboard, creating an entry, and finding an existing entry.
- Mapped how users move between screens in `USER_FLOWS.md`.

The wireframes are stored outside the repository for now.

---

## Initial Repository Setup

**What I worked on:**

- Created the `rabbit-tracks-journal` repository and organized the documentation in `docs/`.
- Added empty HTML, CSS, and JavaScript files and an `.env.example` file as placeholders.

---

## M1 — Express Server Foundation

**Status:** Completed

**What I worked on:**

- Decided to build with HTML, CSS, and JavaScript on the frontend and Node.js, Express, and MongoDB on the backend instead of React (see `DECISIONS.md`).
- Set up the Node.js project and installed Express and dotenv.
- Created `server.js` to run the server, serve the frontend from `public/`, and log incoming requests in the terminal.
- Added `.gitignore` to keep `node_modules/` and `.env` out of the repository, and filled in `.env.example`.
- Added a placeholder page in `public/index.html` and removed the empty root HTML, CSS, and JavaScript files.
- Updated the README with setup instructions and updated the technical docs.

**Testing:**

The server started, the homepage loaded, an unknown route returned a 404, and requests showed up in the terminal.

---

## What's Next

**M2 — MongoDB and API** (in progress)

- Connect to MongoDB Atlas.
- Create the research entry model with Mongoose.
- Build the API routes for creating, reading, updating, and deleting entries, and test them before connecting the frontend.

After that, I'll build the layout and navigation, then the editor, entry view, and research library.

---

I'll keep adding entries as development progresses so the repository reflects the actual work behind the project.
