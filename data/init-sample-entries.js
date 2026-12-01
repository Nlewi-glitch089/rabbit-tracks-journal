// Sets up the sample research entries (data/sample-entries.json) the first time the app
// starts on a database. server.js runs this after connecting and before accepting requests.
//
// It's safe to run on every startup:
// - Once setup has finished, a record in the "app_state" collection says so, and nothing else happens.
//   Sample entries you later edit or delete stay that way.
// - Entries are only ever inserted, never updated, so existing entries are never overwritten.
// - Each sample has a fixed _id, so the database refuses a second copy. Repeated or
//   simultaneous startups can't create duplicates.
// - If setup is interrupted, no record is written yet, so the next startup adds whatever is missing.

const mongoose = require("mongoose");
const Entry = require("../models/Entry");
const sampleEntries = require("./sample-entries.json");

const SETUP_RECORD_ID = "sample-entries";
const DAY = 24 * 60 * 60 * 1000; // one day in milliseconds
const DUPLICATE_KEY = 11000;     // MongoDB's error code for "an entry with this _id already exists"

// The test entry left over from building the API (M2). It's removed before the samples are added.
// Both the _id and the exact placeholder notes must match, so a real entry is never removed.
const M2_TEST_ENTRY = {
  _id: "6b0d96f2a6bad2deaad6afc0",
  notes: "Test entry created during M2 API testing."
};

const sampleIds = sampleEntries.map((entry) => entry._id);

// sample-entries.json stores each entry's age in days instead of fixed dates,
// so the dates are realistic whenever the samples are first added.
// e.g. updatedDaysAgo: 2 -> updated two days before setup ran.
function toEntry(sample, now) {
  const { createdDaysAgo, updatedDaysAgo, ...entry } = sample;

  return {
    ...entry,
    createdAt: new Date(now - createdDaysAgo * DAY),
    updatedAt: new Date(now - updatedDaysAgo * DAY)
  };
}

async function initSampleEntries() {
  const appState = mongoose.connection.collection("app_state");

  // 1. Already set up on this database? Then there's nothing to do.
  if (await appState.findOne({ _id: SETUP_RECORD_ID })) {
    console.log("Sample entries: already set up.");
    return;
  }

  // 2. Remove the old M2 test entry, if it's still there.
  const removed = await Entry.deleteOne(M2_TEST_ENTRY);
  if (removed.deletedCount === 1) {
    console.log("Sample entries: removed the old M2 test entry.");
  }

  // 3. Leave databases that already hold someone's own entries alone.
  const ownEntries = await Entry.countDocuments({ _id: { $nin: sampleIds } });
  if (ownEntries > 0) {
    console.log(`Sample entries: skipped (the database already has ${ownEntries} other entries).`);
    return;
  }

  // 4. Add each sample. If it's already there (from an interrupted setup or another
  //    server starting at the same time), the database refuses the copy and we move on.
  const now = Date.now();
  let added = 0;

  for (const sample of sampleEntries) {
    try {
      // timestamps: false keeps the createdAt/updatedAt from toEntry,
      // instead of Mongoose replacing them with the current time
      await Entry.create([toEntry(sample, now)], { timestamps: false });
      added++;
    } catch (error) {
      if (error.code !== DUPLICATE_KEY) {
        throw error;
      }
    }
  }

  // 5. Record that setup finished, so it never runs again on this database.
  try {
    await appState.insertOne({ _id: SETUP_RECORD_ID, completedAt: new Date() });
  } catch (error) {
    if (error.code !== DUPLICATE_KEY) { // another server already recorded it
      throw error;
    }
  }

  console.log(`Sample entries: set up (${added} added).`);
}

module.exports = initSampleEntries;
