// Rabbit Tracks Journal — Express server
// Serves the frontend files in public/ and the API routes in routes/.

// Load variables from .env into process.env (PORT, MONGODB_URI)
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const entryRoutes = require("./routes/entries");
const initSampleEntries = require("./data/init-sample-entries");

const app = express();
const PORT = process.env.PORT || 3000;

// Log every incoming request so we can see frontend/backend traffic in the terminal
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Serve everything in public/ (HTML, CSS, browser JavaScript).
// A request for "/" returns public/index.html.
app.use(express.static(path.join(__dirname, "public")));

// Read JSON request bodies (e.g. from fetch) and make them available as req.body
app.use(express.json());

// API routes for research entries
app.use("/api/entries", entryRoutes);

// Any other /api address (e.g. /api/nope, or PATCH /api/entries/:id) gets a JSON 404,
// like the rest of the API, instead of Express's HTML "Cannot GET" page.
app.use("/api", (req, res) => {
  res.status(404).json({ error: `No API route for ${req.method} ${req.originalUrl}` });
});

// Error handler: Express sends errors here, e.g. from express.json() when a request body
// isn't valid JSON (400) or is over its 100kb limit (413). Express recognizes it as an
// error handler because it takes four arguments, so `next` has to stay even though it isn't used.
// Without this, Express answers with an HTML page that includes a stack trace.
app.use((error, req, res, next) => {
  const status = error.status || 500;
  console.error(`Request failed (${status}):`, error.message);

  // 4xx messages describe what was wrong with the request, so they're fine to send back.
  // A 500 message could reveal details about the server, so it's replaced.
  const message = status < 500 ? error.message : "Something went wrong on the server.";
  res.status(status).json({ error: message });
});

// Startup: connect to MongoDB, set up the sample entries if needed, then accept requests.
// If any step fails, log it and exit with code 1, so the app never runs half-ready
// (and hosts like Render see the failure and restart it).
async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Connected to MongoDB (database "${mongoose.connection.name}")!`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }

  try {
    await initSampleEntries();
  } catch (error) {
    console.error("Setting up sample entries failed:", error.message);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Rabbit Tracks Journal running at http://localhost:${PORT}`);
  });
}

start();
