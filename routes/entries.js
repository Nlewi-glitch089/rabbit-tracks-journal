// API routes for research entries.
// These are mounted in server.js under /api/entries,
// so router.get("/") here handles GET /api/entries.

const express = require("express");
const mongoose = require("mongoose");
const Entry = require("../models/Entry");

const router = express.Router();

// GET /api/entries — return all entries, most recently updated first
router.get("/", async (req, res) => {
  try {
    const entries = await Entry.find().sort({ updatedAt: -1 });
    res.json(entries);
  } catch (error) {
    console.error("Error retrieving entries:", error.message);
    res.status(500).json({ error: "Could not retrieve entries." });
  }
});

// POST /api/entries — create and save a new entry
router.post("/", async (req, res) => {
  // req.body is undefined if the request has no JSON body
  const { title, type, notes, sources } = req.body || {};

  try {
    // Only pass the fields we expect, so a request can't set things like _id or createdAt
    const entry = await Entry.create({ title, type, notes, sources });
    console.log("Entry created:", entry._id.toString());
    res.status(201).json(entry);
  } catch (error) {
    // Mongoose throws a ValidationError when the data doesn't match the schema
    if (error.name === "ValidationError") {
      console.error("Invalid entry:", error.message);
      return res.status(400).json({ error: error.message });
    }

    console.error("Error creating entry:", error.message);
    res.status(500).json({ error: "Could not create entry." });
  }
});

// GET /api/entries/:id — return one entry
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  // A MongoDB ID is a 24-character hex string. Reject anything else before querying.
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ error: `Invalid entry ID: ${id}` });
  }

  try {
    const entry = await Entry.findById(id);

    // findById returns null when no entry has this ID
    if (!entry) {
      return res.status(404).json({ error: `Entry not found: ${id}` });
    }

    res.json(entry);
  } catch (error) {
    console.error("Error retrieving entry:", error.message);
    res.status(500).json({ error: "Could not retrieve entry." });
  }
});

// PUT /api/entries/:id — update an existing entry
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, type, notes, sources } = req.body || {};

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ error: `Invalid entry ID: ${id}` });
  }

  try {
    const entry = await Entry.findByIdAndUpdate(
      id,
      // Only these fields can be updated. Fields left out of the request stay as they are.
      { title, type, notes, sources },
      {
        returnDocument: "after", // send back the entry after the update, not before
        runValidators: true      // check the new values against the schema, like create does
      }
    );

    if (!entry) {
      return res.status(404).json({ error: `Entry not found: ${id}` });
    }

    console.log("Entry updated:", id);
    res.json(entry);
  } catch (error) {
    // ValidationError: a value breaks a schema rule (e.g. empty title)
    // CastError: a value is the wrong kind (e.g. sources sent as text instead of a list)
    if (error.name === "ValidationError" || error.name === "CastError") {
      console.error("Invalid update:", error.message);
      return res.status(400).json({ error: error.message });
    }

    console.error("Error updating entry:", error.message);
    res.status(500).json({ error: "Could not update entry." });
  }
});

// DELETE /api/entries/:id — permanently delete an entry
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ error: `Invalid entry ID: ${id}` });
  }

  try {
    // Returns the deleted entry, or null if nothing matched
    const entry = await Entry.findByIdAndDelete(id);

    if (!entry) {
      return res.status(404).json({ error: `Entry not found: ${id}` });
    }

    console.log("Entry deleted:", id);
    res.json({ message: "Entry deleted.", id });
  } catch (error) {
    console.error("Error deleting entry:", error.message);
    res.status(500).json({ error: "Could not delete entry." });
  }
});

module.exports = router;
