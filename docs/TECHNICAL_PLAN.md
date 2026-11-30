# Rabbit Tracks Journal — Technical Plan

## How I'm Approaching Development

I'm rebuilding Rabbit Tracks Journal from the ground up, starting with the foundation instead of trying to implement everything at once.

I want to understand how each part of the application works, why it's needed, and how the pieces connect.

The application uses HTML, CSS, and JavaScript on the frontend, Node.js and Express on the backend, and MongoDB Atlas with Mongoose for storage (see Decision 7 in `DECISIONS.md`; this replaces the earlier React plan). The frontend will communicate with the application's own API to create, read, update, and delete entries. I'll introduce additional tools and technologies when there's a reason for them, rather than adding dependencies before I need them.

## Application Structure

I'm keeping the project structure straightforward.

**In place now:**
- `server.js` starts the Express server and serves the frontend.
- `public/` contains the files the browser loads (HTML, CSS, browser JavaScript).
- `.env` (local only, not committed) holds settings such as the port and database connection string. `.env.example` lists the variables needed.

**Planned:**
- `models/Entry.js` will define the shape and validation of a research entry (Mongoose).
- `routes/entries.js` will contain the API routes for creating, reading, updating, and deleting entries.
- `public/` will hold one HTML file per screen, a shared `styles.css`, and a `js/` folder with one script per page plus shared API helpers.

I'll expand the structure as the application grows. If something doesn't need its own folder or abstraction yet, I won't create one just to fill out the repository.

## Development Approach

I'll build the application in stages:

1. Set up the Node.js project and Express server, and make sure the development environment works. *(Completed)*
2. Connect to MongoDB Atlas, define the entry model, and build the CRUD API routes.
3. Build the main layout and sidebar navigation.
4. Build the shared research entry editor and connect it to the API (create and update).
5. Build the Entry View (with delete) and the Research Library.
6. Add dashboard data, search, and Questions/Discoveries filtering.
7. Add the Sources and Settings screens and responsive styling.
8. Test the application, fix problems, and prepare to run it locally for Demo Day.

I'll test each part as I build it instead of waiting until the end to find out whether everything works together.

## Learning Along the Way

I'm not treating AI-generated code as a substitute for understanding the application. I'll use documentation, experimentation, and AI assistance to help me work through unfamiliar concepts, but I want to be able to explain the code and defend the decisions I make.

I'll also document problems I encounter and how I resolve them so I have something useful to refer back to later.