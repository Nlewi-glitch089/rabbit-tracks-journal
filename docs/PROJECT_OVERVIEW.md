# Rabbit Tracks Journal — Project Overview

## Project Description

Rabbit Tracks Journal is a personal research journal designed to help people capture ideas, explore interests, organize information, and keep track of what they learn.

Users can create research entries, categorize them as questions or discoveries, write notes, and maintain references to sources connected to their work.

The application provides a central place to organize and revisit research rather than leaving notes, links, and ideas scattered across different places.

## Why I Started Rabbit Tracks Journal

I wanted to create a place where people could keep track of the things they're curious about.

Research doesn't always follow a straight path. Someone might begin with a question, discover something unexpected, explore a related subject, and develop an entirely new interest.

I wanted to create an application that makes it easier to document that process and keep the information organized along the way.

The name Rabbit Tracks Journal reflects the idea that curiosity can lead in different directions. The application isn't limited to following rabbit holes or answering specific questions. It's intended to support a broader range of personal research and exploration.

## The Problem I'm Addressing

People often collect research across different places, including documents, browser bookmarks, notes applications, and individual links.

As information accumulates, it can become difficult to keep everything organized, remember where something came from, or return to research that was previously started.

Rabbit Tracks Journal aims to address this by providing one place to create, organize, and revisit personal research.

The focus is on making research easier to maintain over time rather than simply collecting information.

## Who It's For

Rabbit Tracks Journal is intended for people who enjoy learning, researching, exploring ideas, or keeping track of things they want to understand better.

It isn't limited to academic research.

Someone might use it to:
- Explore a personal interest or hobby.
- Investigate a question.
- Learn about an unfamiliar subject.
- Record something they recently discovered.
- Keep notes and references while researching.
- Revisit information they've collected previously.

## Core Experience

The application will focus on five main activities:

1. **Capture:** Create an entry to document a question, discovery, or area of interest.
2. **Write:** Add notes and information gathered during research.
3. **Reference:** Keep track of sources connected to an entry.
4. **Organize:** Categorize entries and browse them through the application's navigation.
5. **Revisit:** Search for saved research, open previous entries, and make changes.

## Main Application Areas

The application includes:

- **Dashboard:** A starting point with recent research, search, and access to new entries.
- **Research Library:** A central location for browsing saved entries.
- **Questions:** A view of entries categorized as questions.
- **Discoveries:** A view of entries categorized as discoveries.
- **Sources:** Every source from every entry in one list, each linked back to the entry it belongs to.
- **Settings:** A placeholder in the first version. Preferences may be added later if there's a clear need.

Questions and discoveries use the same underlying entry structure and shared editor.

The application starts with eight sample research entries about rabbits, so it isn't empty the first time it's opened. They behave like any other entry.

## What I Want the Experience to Feel Like

I want Rabbit Tracks Journal to feel organized without being overwhelming.

Users should be able to create an entry, find previously saved research, and understand how different pieces of information fit into their personal collection.

I'm prioritizing clarity, usability, and a straightforward experience over adding a large number of features.

## Current Development Direction

I'm rebuilding the application from the ground up with an emphasis on understanding the implementation rather than simply producing a finished interface.

The frontend is built with HTML, CSS, and JavaScript, and the backend with Node.js and Express. Research entries are stored in MongoDB Atlas using Mongoose, and the frontend creates, reads, updates, and deletes entries through the application's own API.

I'm developing incrementally and maintaining documentation throughout the process so that technical decisions, progress, and lessons learned remain accessible.

## Project Status

**Completed:**
- Initial project reset and development direction.
- Initial Excalidraw wireframes.
- Initial user-flow mapping.
- Repository and documentation structure.
- Initial HTML, CSS, and JavaScript file creation.
- Node.js and Express server foundation.
- Refining the application purpose and requirements.
- Confirming the MVP scope.
- M2 — MongoDB and API: database connection, entry model, and API routes for creating, reading, updating, and deleting entries.
- M3 — Application layout: shared sidebar navigation, colors, typography, and narrow-screen layout.
- M4 — Research entry editor: creating and editing entries from the frontend, with validation messages.
- M5 — Research Library and Entry View: listing entries, Questions/Discoveries filtering, viewing one entry, and deleting entries.
- M6 — Dashboard and search: recently updated entries on the Dashboard, and search on the Dashboard and Research Library.
- M7 — Sources page, responsive pass, and sample entries: all sources in one list, layout fixes for narrow screens and long text, and eight sample entries set up automatically on startup.
- Stage 8 — Foundation fixes: JSON error responses for the whole API, entries can't be saved with empty (null) notes or sources, and the library ignores unknown `?type=` values.

**Still to come, in this order:**
- Migrating the frontend to React.
- CSS and visual design work.
- Final testing.
- Deploying to Render, as the last stage.

This document will be updated as the application's purpose, requirements, and implementation become more defined.