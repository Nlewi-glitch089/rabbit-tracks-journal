// Rabbit Tracks Journal — Express server
// Serves the frontend files in public/ and (later) the API routes.

// Load variables from .env into process.env (PORT, MONGODB_URI)
require("dotenv").config();

const express = require("express");
const path = require("path");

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

app.listen(PORT, () => {
  console.log(`Rabbit Tracks Journal running at http://localhost:${PORT}`);
});
