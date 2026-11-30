# Rabbit Tracks Journal

Rabbit Tracks Journal is a personal research journal that gives people a place to keep track of their questions, discoveries, notes, and sources.

I wanted to build something that makes it easier to follow an idea, write down something interesting, and come back to it later without having information scattered across different places.

The goal is to create a simple, organized space where research can grow over time.

## What I'm Building

Rabbit Tracks Journal will allow users to:

- Create and organize research entries.
- Edit and delete existing entries.
- Save questions they want to explore.
- Record discoveries and information they've learned.
- Keep notes connected to their research.
- Save references to sources.
- Search through their existing research.

## Project Status

I'm rebuilding Rabbit Tracks Journal from the ground up. I'm using this version to take a more deliberate approach to planning, designing, and developing the application.

**Completed:**
- Project foundation: Node.js project, Express server serving the frontend from `public/`, environment-variable handling.

**Not started yet:**
- Application screens (the current page is a temporary placeholder).
- MongoDB Atlas connection, data model, and API routes.
- Create, read, update, and delete functionality.

I'll be documenting the process as I go, including design decisions, technical choices, challenges, and improvements.

## Technology

- **Frontend:** HTML, CSS, and JavaScript (separate HTML pages, no framework)
- **Backend:** Node.js and Express
- **Database:** MongoDB Atlas with Mongoose (planned; not connected yet)
- **Packages:** `express` (web server), `dotenv` (loads settings from `.env`)

## Getting Started

### Requirements

- [Node.js](https://nodejs.org/) version 22 or newer (developed with Node 24)
- An internet connection (needed for MongoDB Atlas once the database is connected)

### Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file by copying the example:

   ```bash
   cp .env.example .env
   ```

   `.env` holds your real settings and is ignored by git. Never commit it.

3. Start the server:

   ```bash
   npm run dev
   ```

   `npm run dev` restarts the server automatically when you save a file. Use `npm start` to run it without restarting.

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Purpose |
| --- | --- |
| `PORT` | Port the server listens on. Defaults to `3000`. |
| `MONGODB_URI` | MongoDB Atlas connection string. Not used yet. |

## Project Structure

```
rabbit-tracks-journal/
├── server.js        # Express server: serves public/ (API routes will be added here)
├── public/          # Files sent to the browser (HTML, CSS, JavaScript)
├── docs/            # Planning and development documentation
├── package.json     # Project information, scripts, and dependencies
├── .env.example     # Template listing the required environment variables
└── .gitignore       # Keeps node_modules/ and .env out of git
```
