# Rabbit Tracks Journal — Development Decisions

This document records the decisions I've made while planning and building Rabbit Tracks Journal. I want to keep track of why I chose a particular approach, especially when a decision affects how the application is organized or how users interact with it.

## 1. Rebuilding the Application

**Decision:** Start with a new repository and rebuild the application from the ground up.

**Why:** I want a clean foundation where I understand how the project is organized and how each part works. I'm keeping the original concept, but I'm not carrying the old implementation forward as the foundation for this version.

## 2. One Editor for Questions and Discoveries

**Decision:** Use one shared editor for both entry types.

**Why:** Questions and discoveries have the same basic editing needs. Maintaining two separate editors would create unnecessary duplication. The entry type will determine how an item is categorized.

## 3. Dedicated Entry Creation Page

**Decision:** Give research entry creation its own page.

**Why:** I want users to have enough room to write and organize their research. A dedicated page also keeps the dashboard from becoming cluttered with editing controls.

## 4. Sidebar Navigation

**Decision:** Use a left-hand sidebar for the main navigation.

**Why:** The main sections should be easy to access without requiring users to return to the dashboard every time they want to move somewhere else.

## 5. No Dashboard Statistics

**Decision:** Keep numerical statistics and analytics out of the initial dashboard.

**Why:** The dashboard should help users continue their research. I would rather use that space for recent entries and useful actions than numbers that aren't necessary to the main experience.

## 6. Node.js, Express, MongoDB Atlas, and Plain HTML/CSS/JavaScript

**Decision:** Build the application with HTML, CSS, and JavaScript on the frontend, Node.js and Express on the backend, and MongoDB Atlas with Mongoose for storage.

**Why:** Research entries need to be saved permanently, so the application needs a backend and a database. The frontend will communicate with the application's own Express API to create, read, update, and delete entries in MongoDB.

## 7. Separate HTML Pages Served by Express

**Decision:** Each screen is its own HTML file in `public/`. Express serves both these files and the API from one server.

**Why:** Each page maps directly to a screen, so there's no client-side router to build or explain, and the browser's Back button works normally. Running everything from one server means one start command and no cross-origin setup. The trade-off is that the sidebar markup is repeated on each page.

## 8. Application Name

**Decision:** The application is named **Rabbit Tracks Journal**, matching the repository name.

**Why:** Earlier documents alternated between "Rabbit Tracks" and "Rabbit Tracks Journals." One consistent name avoids confusion. The name is inspired by *Alice in Wonderland*.

## 9. Sample Entries Set Up on Startup

**Decision:** The server adds eight sample research entries (`data/sample-entries.json`) automatically the first time it starts on a database, instead of through a command I have to run.

**Why:** The application should open with meaningful content without a setup step to remember before presenting. Setup runs once per database: a record in the `app_state` collection marks it as done, so sample entries I edit or delete aren't restored on later startups. Samples are only inserted, never updated, and their fixed IDs prevent duplicates.

## 10. Existing Data Is Left Alone

**Decision:** If a database already has entries other than the samples, the samples aren't added. Setup only removes my own placeholder content: the old M2 test entry (when both its ID and its exact placeholder notes match) and first-set sample entries that were never edited (Decision 12).

**Why:** Sample entries shouldn't mix into or replace someone's own research.

## 11. One Database Setting

**Decision:** The application uses the database in `MONGODB_URI` (MongoDB's default database name), with no separate setting for demo or deployed data.

**Why:** I don't want to switch databases before presenting or configure a different one for each environment. The trade-off is that wherever the same connection string is used, the entries are shared.

## 12. Sample Entries on Topics I'd Actually Research

**Decision:** Replace the rabbit sample entries with eight entries on topics I'd really look up: professional skills, how web apps work, design and accessibility, and everyday technology. Every source is a well-known site I can find again with a normal search. On a database that has the rabbit entries, setup removes the ones that were never edited, then adds the new set.

**Why:** The rabbit entries showed that the app works, but I couldn't use them or explain them as my own research. Changing the JSON file alone wouldn't have changed my database, because setup only runs once per database, so setup needed a new record (`sample-entries-2`) and a step that removes the old set. Edited entries are kept, following Decision 10.

I'll add to this document whenever I make another decision that changes the direction, structure, or behavior of Rabbit Tracks Journal.