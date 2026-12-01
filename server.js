// Rabbit Tracks Journal — Express server
// Serves the frontend files in public/ and (later) the API routes.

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
