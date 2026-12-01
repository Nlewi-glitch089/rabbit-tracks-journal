# Rabbit Tracks Journal — First Version Requirements

## What I'm Building First

I'm starting with the main experience: creating research entries, organizing them, and finding them again.

I want the first version to do these things well before I add more complicated features.

All eight screens below are built. Settings is still a placeholder.

## Main Screens

### 1. Dashboard

The dashboard is the first screen users see when they open Rabbit Tracks Journal.

It includes:
- A welcome message.
- A button to create a new research entry.
- A search field.
- A section showing recently updated research.
- A link to view the full research library.
- A sidebar for navigating the application.

Recent research includes both questions and discoveries.

### 2. Research Library

This is where users can browse all of their saved research entries.

It includes:
- A list of saved entries.
- The entry title and a short preview.
- An indication of whether an entry is a question or discovery.
- Information about when the entry was last updated.
- Search and basic filtering.

### 3. Research Entry Editor

Questions and discoveries use the same editor. I don't want to maintain two separate editing experiences when the entries share the same basic structure.

The editor includes:
- A title.
- An entry type selector.
- A writing area for notes and research.
- A place to add source references.
- Save and Cancel actions.

Users choose whether an entry is a question or discovery when creating or editing it.

### 4. Entry View

This screen shows a single saved entry.

It includes:
- The entry title and type.
- The notes and research.
- The entry's source references.
- Edit and Delete actions.

### 5. Questions

This screen shows research entries categorized as questions.

### 6. Discoveries

This screen shows research entries categorized as discoveries.

### 7. Sources

This screen lists every source connected to research entries in one place, each linked back to its entry.

### 8. Settings

This screen is a placeholder in the first version. I'll keep it simple until there's a clear need for settings.

## What I'm Leaving Out of the First Version

I don't want to add features just because they sound interesting. These are things I'm leaving out until the main experience is working:

- AI-generated research and summaries.
- Automated recommendations.
- Advanced analytics and statistics.
- Complex citation integrations.
- Features that don't directly improve creating, organizing, or revisiting research.

## What Needs to Work Before I Consider the First Version Usable

A user should be able to create an entry, choose its type, save it, find it in the research library, open it again, make changes, and delete it.

The search and navigation should also make it possible to move around the application without getting lost.

All of this works in the current version.