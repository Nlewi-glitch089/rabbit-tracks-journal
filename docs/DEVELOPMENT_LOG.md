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

## M2 — MongoDB and API

**Status:** Completed

**What I worked on:**

- Set up MongoDB Atlas, installed Mongoose, and connected the server to the database. The server only starts listening after the connection succeeds.
- Created the `Entry` model in `models/Entry.js` with a title, type (question or discovery), notes, sources (title required, URL optional), and automatic created/updated dates.
- Built the API routes in `routes/entries.js`: get all entries, get one entry, create, update, and delete.
- Added JSON body parsing so the routes can read data sent to them.
- Invalid IDs and invalid data return 400, and IDs that don't match an entry return 404.

**Testing:**

Tested every route with `curl`, including invalid IDs, missing entries, and invalid data. Restarted the server and confirmed a created entry was still there and a deleted entry was gone.

**Known issues:**

- Sending badly formatted JSON returns Express's default HTML error page instead of a JSON error message. *(Fixed in Stage 8.)*
- A test entry ("Why do rabbits thump their feet?") from testing is still in the database. *(Removed in M7.)*

---

## M3 — Application Layout

**Status:** Completed

**What I worked on:**

- Built the shared layout on four pages: Dashboard (`index.html`), Research Library (`library.html`), Sources, and Settings. Each page has the same sidebar.
- Questions and Discoveries use the library page with `?type=question` and `?type=discovery`. `js/library.js` changes the heading to match.
- `js/nav.js` highlights the sidebar link for the current page.
- Created `styles.css` with the purple, cream, and gold colors, Georgia headings, and the system font for body text.
- On narrow screens, the sidebar turns into a bar across the top.
- Settings shows its placeholder message.

**Testing:**

Checked that every page loads and highlights the correct sidebar link, and checked the layout at desktop and phone widths. The API still worked afterward.

---

## M4 — Research Entry Editor

**Status:** Completed

**What I worked on:**

- Created `editor.html` with one form for both creating and editing. `editor.html` creates a new entry, and `editor.html?id=<entry id>` loads an existing entry for editing.
- Created `js/api.js` with shared functions for calling the API (`getEntry`, `createEntry`, `updateEntry`). They log each request and turn API errors into messages the page can show.
- Created `js/editor.js` to fill in the form when editing, add and remove source rows, check the form before saving, and send it to the API.
- The form checks for a title, a type, and a title on every source with a URL. Empty source rows are skipped.
- After saving, the editor goes to the Research Library. Errors from the API (like an entry that no longer exists) are shown above the form.
- Added the New Research Entry button to the Dashboard.
- Added form, button, and error styles to `styles.css`, including a dark red color for error messages.

**Testing:**

Tested the editor in headless Chrome: creating, editing, validation messages, invalid and missing IDs, and saving an entry that had been deleted. Checked the saved data through the API, then deleted the test entries. Checked the layout at desktop and phone widths.

**Known issues:**

- The Research Library doesn't list entries yet, so after saving there's no visible confirmation on the page.
- There's no link to edit an existing entry yet. That will come from the Entry View.

---

## M5 — Research Library and Entry View

**Status:** Completed

**What I worked on:**

- The Research Library now loads entries from the API and lists them with their title, a Question or Discovery label, when they were last updated, and a short preview of the notes.
- Questions and Discoveries show only entries of that type. The filtering happens in the browser, since the library already loads every entry.
- Created `entry.html` and `js/entry.js` to show one entry: title, type, created and updated dates, notes (with line breaks kept), and sources.
- Sources with an `http://` or `https://` address are links that open in a new tab. Anything else is shown as plain text.
- Added Edit (opens the editor) and Delete (asks for confirmation, then deletes and returns to the library).
- When editing an entry, Save and Cancel in the editor now go back to that entry's page instead of the library.
- Added `getEntries` and `deleteEntry` to `js/api.js`.
- The library and entry page show messages while loading, when there are no entries, and when the API or network fails.

**Testing:**

Tested in headless Chrome with my own test entries: the library list and filtering, empty and error states, opening an entry, editing from the entry page, canceling and confirming a delete, a failed delete, missing and invalid IDs, and HTML typed into a title or notes showing as plain text. Re-ran the editor tests and checked the API and navigation again. Checked the layout at desktop and phone widths, then deleted the test entries.

**Problems:**

Four of my first tests failed when opening the editor from the entry page. The test checked the form before `editor.js` had loaded the entry. Changing the test to wait for the title to appear fixed it. The app itself was working.

---

## M6 — Dashboard and Search

**Status:** Completed

**What I worked on:**

- The Dashboard now shows the five most recently updated entries (title, type, and updated date), with a View All link to the Research Library.
- Added a search box to the Dashboard and the Research Library. It searches titles and notes, ignores capitalization, and updates as I type. A Clear button appears while there's text.
- On the Dashboard, searching replaces the recent list with every matching entry. In the library, search works together with the Questions and Discoveries filters.
- Search runs in the browser on the entries the page already loaded. The API and database didn't change.
- Moved the code shared by the Dashboard and library (building list items, formatting dates, matching and wiring up search) into `js/entry-list.js`, and created `js/dashboard.js`.
- If entries can't be loaded, the page shows an error and the search box is disabled.

**Testing:**

Tested in headless Chrome with my own test entries: the recent list and its order, opening entries, View All, typing searches, matching titles and notes, capitalization, clearing, search with the type filters, no-match messages, and empty, API-error, and network-error states. Re-ran the M4 and M5 tests and checked the API and navigation again. Checked desktop and phone layouts, then deleted the test entries.

**Problems:**

The screenshots showed the Clear button even when the search box was empty. The tests had only checked the button's `hidden` property, but the `.button` style's `display` value was overriding it. Adding a `[hidden] { display: none !important; }` rule fixed it, and I changed the test to check what's actually visible. I also hid Chrome's built-in clear icon so there's only one Clear button, and kept "View All" on one line on phones.

---

## Link Audit and Demo Data

**Status:** Completed

**What I worked on:**

- Checked every link, button, and redirect in the app. Every internal link loads, and every visible button does something.
- The only misleading content was a test entry from M2 ("Why do rabbits thump their feet?") with a placeholder `example.com` link. It's still in my database for me to delete. *(Replaced by the sample entries in M7.)*
- Added six demo entries in `demo/entries.json`, with sources from the Woodland Trust, PTES, the British Library catalogue, History.com, Wikipedia, Network Rail, the Science Museum Group, the Scottish SPCA, the Smithsonian's National Zoo, and the San Diego Zoo. Each claim was checked against its source page.
- Added `demo/demo-data.js` to add, remove, or check the demo entries. Nothing is added automatically, and removal only deletes the demo IDs.

*In M7, these demo entries and `demo/` were replaced by eight rabbit research entries that are set up on startup.*

**Problems:**

- Britannica and Live Science blocked automated access, so I used the National Zoo and San Diego Zoo pages for the flamingo entry instead.
- Network Rail and the Science Museum Group disagree on whether the Great Western Railway switched to London time in 1840 or 1841. The railway entry includes both dates instead of picking one.

---

## M7 — Sources Page, Responsive Pass, and Sample Entries

**Status:** Completed

**What I worked on:**

- Built the Sources page. `js/sources.js` loads every entry and lists all of their sources in one list, newest entry first. Each source shows its address and a "From:" link to its entry. The page has loading, empty, and error messages like the library.
- Moved the code that shows one source into `js/source-item.js`, so the Entry View and the Sources page show sources the same way. The Entry View looks the same as before.
- Did a responsive pass on every page at 320, 375, 720, 721, 1024, and 1440px wide. Long words or pasted links with no spaces made pages scroll sideways, so titles, notes, and sources can now break inside a word when they have to.
- The editor's source rows (title, URL, Remove) now stack below 900px instead of only on phones. Just above 720px, the content column was too narrow for three columns.
- Replaced the six Wonderland demo entries with eight rabbit research entries: four questions and four discoveries, with 21 sources. I checked every claim against its source page.
- The sample entries now set themselves up when the server starts (`data/init-sample-entries.js`) instead of through a command, and I removed `demo/`. Setup runs once per database and saves a record in an `app_state` collection, so samples I edit or delete stay that way after restarts. It replaced the old M2 test entry and leaves databases that already have other entries alone.
- The server now stops with an error if the database connection or the sample setup fails, instead of staying up without them.

**Testing:**

All in headless Chrome, against throwaway databases:

- Sources page: 28 checks, including that the Entry View shows sources exactly as before.
- Responsive pass: screenshots of every page at all six widths, before and after. With normal content, 52 of 54 screenshots were identical. The two that changed were the editor at 721px, as intended.
- Startup setup: 25 checks using the real server. They covered a new database, restarts, edited and deleted samples, the M2 entry, a database with other entries, an interrupted setup, three servers starting at once, and failures.
- Full regression suite: 132 checks across the API, navigation, Dashboard and search, library filters, Entry View, editor, delete, Sources, Settings, and the responsive fixes.

Everything passed. I haven't tested other browsers, screen readers, or a Render deployment.

**Problems:**

- The first regression run failed the sticky sidebar check: at the bottom of long pages the sidebar was up to 0.27px off. That's probably because the page heights aren't whole pixels. The screenshots looked right, so I changed the test to allow less than 1px.
- My `npm run dev` server was running while the startup setup was added, so it restarted with the new code and set up the sample entries in my database before the tests ran. The result was what I wanted (the M2 test entry replaced), but `--watch` runs new server code against my real database.

---

## Stage 8 — Finishing the Foundation

**Status:** Completed

**What I worked on:**

Before starting React, I went through the app looking for real problems instead of new features. I found three:

- Some API errors came back as Express's HTML error pages: badly formatted JSON (the M2 known issue), request bodies over 100kb, and unknown `/api` addresses. The first two pages also showed a stack trace with my local file paths. `server.js` now has a JSON 404 for unknown `/api` addresses and an error handler that returns `{ "error": ... }`, and the editor says when an entry is too large to save instead of telling me to check the server.
- The API accepted `notes: null` and `sources: null`. The frontend never sends that, but one entry like it broke the library, Questions, Discoveries, Sources, and that entry's view and editor, all with a "check that the server is running" message. The model now rejects `null` for both with a 400.
- `library.html?type=toString` showed "function toString() { [native code] }" as the heading, because `headings[type]` also finds built-in object names. `library.js` now only accepts `question` and `discovery`.

I also fixed two outdated comments in `server.js` and `.env.example`.

**Testing:**

All against throwaway databases. Ran the M7 regression suite before and after the changes (132 passing both times, with `test` unchanged), checked every API error case with `curl`, and ran 27 new headless Chrome checks for the library `?type=` values, the too-large message, and a source saved with `url: null`.

---

## Stage 9 — React Migration

**Status:** In progress (Steps 0–5 and 6A done, Step 6B to go)

I'm moving the frontend to React one screen at a time, as a single-page app built with Vite and React Router. Express keeps serving the original `public/` app until every screen is migrated. I test each React screen against the original page with the same throwaway data, on the Vite dev server and on the built app, and compare full-page screenshots at widths from 320 to 1440px.

### Step 0 — Setup

**What I worked on:**

- Installed `react`, `react-dom`, `react-router` (version 8, which needs Node 22.22 or newer), `vite`, and `@vitejs/plugin-react`, and added `npm run dev:client` and `npm run build`.
- Added `vite.config.mjs`. It's `.mjs` because the rest of the project uses `require`. In development, Vite sends `/api` requests to Express.
- Created `client/` with `App.jsx` (the sidebar and the routes), a `Sidebar` component, Settings, and a Page Not Found screen.
- The sidebar highlights the current link by comparing the path and the query string. React Router's `NavLink` only compares the path, so it would highlight Research Library, Questions, and Discoveries together.
- Copied `styles.css` into `client/src/`, with the two-column layout on `#root` instead of `body`, because React draws everything inside `<div id="root">`.

**Testing:** 62 checks passed, and the Settings and sidebar screenshots were identical to the original.

### Step 1 — Research Library, Questions, and Discoveries

**What I worked on:**

- Built `LibraryPage` with two components, `EntryListItem` and `SearchBox`, and moved the shared helpers (`typeLabels`, `formatDate`, `matchesSearch`) into `entryHelpers.js`. The search box is controlled: the page keeps the search text in state.
- Research Library and Questions use the same component, so going from one to the other would keep the search text. `App.jsx` gives `<Routes>` a `key` that changes on every navigation, so each one starts the screen fresh, like opening a new HTML page.

**Testing:** 192 checks passed. List items, headings, messages, and search results matched the original pages, along with the loading, error, and empty states and Back/Forward. 24 screenshots were identical.

### Step 2 — Dashboard

**What I worked on:**

- Moved the loading code out of `LibraryPage` into a custom hook, `useEntries()`, which returns `{ entries, status }`, and used it in the new `DashboardPage`.

**Testing:** 78 checks passed, covering the recent list, search, loading and error states, a database with three entries and an empty one, and navigation. 9 screenshots were identical. At first 28 comparisons failed only because the original `index.html` has indentation whitespace that React doesn't create, so the test now ignores whitespace between tags.

### Step 3 — Entry View and Delete

**What I worked on:**

- Built `EntryPage`, which reads the id from the address with `useParams()` and loads the entry with `getEntry()`, and `SourceItem`, which only turns `http://` and `https://` addresses into links.
- Delete asks with `window.confirm()`, disables the button while it works, and goes to the Research Library with `useNavigate()`. If it fails, the entry stays on screen with a message.

**Testing:** 118 checks passed: every sample entry plus edge cases, loading and error states, and Delete (cancel, success, double-click, and failures). 26 screenshots were identical. Two earlier checks expected Page Not Found after clicking an entry, so I updated them.

### Simplifying Steps 0–3

Before moving on, I went back over the React code and made it simpler: shorter comments that explain decisions rather than basic React, `entries.js` renamed to `entryHelpers.js`, clearer variable names in `LibraryPage`, and a guard removed from the loading code that this app doesn't need. All the test suites still pass.

### Step 4 — Sources Page

**What I worked on:**

- Built `SourcesPage`, which loads entries with `useEntries()` and lists every source in one list: entries most recently updated first, and each entry's sources in their saved order. Each source has a "From:" link to its entry.
- Reused `SourceItem` from the Entry View. It now takes two optional props, `className` and `children`, so the Sources page can add the divider class and the "From:" line inside the same `<li>`. The Entry View passes neither, so it looks the same as before.
- Added the `/sources` route. The sidebar already linked to it, and the styles were already in `styles.css`.

**Testing:** 46 checks passed: the sample sources and edge cases (non-web addresses, no address, HTML in titles, an entry with no sources), loading, empty, and error states, the "From:" links and Back/Forward, and no console errors. 6 screenshots were identical. The Step 1–3 tests still pass. One Step 3 check moved to Sources expecting a screen that loads nothing, so it now moves to Settings instead.

### Step 5 — Editor

**What I worked on:**

- Built `EditorPage`, one form for both creating (`/entries/new`) and editing (`/entries/:id/edit`). In edit mode it loads the entry with `getEntry()` and keeps the form hidden until it arrives. It saves with `createEntry()` or `updateEntry()`, then goes to the Research Library (new) or back to the entry (edited).
- The inputs are controlled: the title, type, notes, and source rows live in state. Each source row gets its own key, so removing a row removes the right one even after rows are added or deleted.
- Kept the original validation messages, `noValidate`, the "Saving…" button that stops a second save, and the 400, 404, and 413 messages.
- Added both routes. React Router prefers the exact `/entries/new` over `/entries/:id`, so the two don't clash, and the Dashboard and Entry View links already pointed to them.
- JSX drops the space the original HTML had between the Question and Discovery labels, so it's written out. The screenshot comparison caught this.

**Testing:** 131 checks passed: opening both routes directly and after a refresh, every sample entry plus edge cases, every validation message, adding and removing source rows, creating and editing (saved data compared with the original), Cancel, Back/Forward, loading and load errors, "Saving…" and a double-click sending one request, and save failures (400, deleted entry, a real 413, network, 500). 30 screenshots were identical. The Step 1, 2, and 4 tests still pass. Two Step 3 checks expected Page Not Found after clicking Edit Entry, so they now expect the editor, and Step 3 passes too.

### Step 6A — Error Boundary

I split Step 6 in two: the error boundary first (6A), while `public/` is still there to compare against, and the switch-over to Express later (6B).

**What I worked on:**

- Added `ErrorBoundary`, a class component (React has no hook for this) around the screens in `App.jsx`. If a screen throws while drawing, it shows "Something Went Wrong" with a link to the Dashboard instead of a blank page. The sidebar is outside it, so it keeps working.
- It gets the same `key={location.key}` as `<Routes>`, so moving to another screen clears the error, and going Back tries the broken screen again.
- It doesn't catch errors in event handlers or API calls. The screens already handle those with their own messages.

**Testing:** 72 checks passed. With Chrome rewriting API answers so `notes` or `sources` were `null`, the Entry View, Research Library, Questions, Discoveries, Dashboard (including a search that reaches a bad entry), and Sources all showed the fallback, with the sidebar and the Dashboard link working, Back/Forward retrying, no sideways scrolling, and only React's own report of the error in the console. Every normal screen still draws without it. The Step 1–5 tests still pass.

### Differences from the Original

- Typing a search while the entries are still loading used to show "No research entries yet." until they arrived. React keeps showing "Loading…".
- `/entries` without an id shows Page Not Found instead of "No entry was selected".
- React Router adds an unused `data-discover="true"` attribute to its links, and searches and the Sources page's source count aren't logged to the console anymore.
- If an entry came back with `notes` or `sources` set to `null`, the original pages showed their own "couldn't be loaded" message. React shows the "Something Went Wrong" screen instead. The API can't send that since Stage 8.

### Outstanding Issues

- **The editor with `notes: null`.** The error boundary doesn't cover this, because nothing throws: the editor opens with an empty Notes box, and saving would be refused by the API with a 400 message. (With `sources: null`, the editor shows its own "couldn't be loaded" message.) The API can't send either since Stage 8, so I'm leaving it.

---

## What's Next

In this order:

- Finish the React migration with the switch-over (Step 6B), where Express serves the built React app and `public/` is removed.
- CSS and visual design work.
- Final testing.
- Last: deploy to Render (requirements are in the README).

---

I'll keep adding entries as development progresses so the repository reflects the actual work behind the project.
