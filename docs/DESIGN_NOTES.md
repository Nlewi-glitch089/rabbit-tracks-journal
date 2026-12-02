# Rabbit Tracks Journal — Design Notes

## 1. Design Direction

Rabbit Tracks Journal is designed around a straightforward research-journal experience. The interface should make it easy to start an entry, organize saved research, and return to previous work.

I'm prioritizing clear navigation, readable content, and a layout that doesn't overwhelm users with unnecessary information.

The initial design is based on hand-created Excalidraw wireframes.

## 2. Main Layout and Navigation

The application uses a left-hand sidebar for its primary navigation.

The sidebar contains:
- Dashboard
- Research Library
- Questions
- Discoveries
- Sources
- Settings

This navigation remains accessible as users move between the main application sections.

**As implemented:** Each section is its own page, and every page has the same sidebar. Questions and Discoveries use the Research Library page with `?type=question` and `?type=discovery`. The current section is marked with a gold bar and a light purple background. Settings sits at the bottom of the sidebar, apart from the research sections. On narrow screens (720px and below), the sidebar becomes a bar across the top and its links wrap onto more lines. On every screen size, long words or pasted links with no spaces break onto the next line instead of making the page scroll sideways.

## 3. Dashboard

The dashboard is the application's landing page.

It includes:
- A welcome message.
- A search field.
- A New Research Entry action.
- A Recently Updated Research section.
- A View All link to the Research Library.
- The main sidebar navigation.

Recent research includes both questions and discoveries, with the entry title, category, and last-updated information.

The dashboard is intended to help users continue their research or start something new. It will not include statistics or analytics.

**As implemented:** The order is the welcome message, the search box, the New Research Entry button, then Recently Updated Research with View All on the same line. The recent list shows the five most recently updated entries without a notes preview. While searching, the heading changes to "Search Results" and the list shows every matching entry. A Clear button appears next to the search box only while it has text.

## 4. Research Entry Editor

Creating a research entry takes users to a dedicated editor page.

The editor contains:
- Entry title field.
- Question or Discovery selector.
- Writing area for notes and research.
- Source reference section.
- Save and Cancel actions.

Both entry types use the same editor. The selected type determines how the entry is categorized after saving.

**As implemented:** The editor is `editor.html` (or `editor.html?id=<entry id>` when editing). The type is chosen with two radio buttons. Sources are added one row at a time, each with a title and an optional URL, and can be removed. Below 900px wide, each source's title, URL, and Remove button stack instead of sitting side by side, because the column is too narrow for all three. Problems are shown in dark red under the field they belong to. When creating, Save goes to the Research Library and Cancel goes to the Dashboard. When editing, Save and Cancel both return to the entry's page. The Dashboard's New Research Entry button opens the editor.

## 5. Research Library

The Research Library displays saved research entries in one central location.

Users can:
- Browse their saved entries.
- Search for specific research.
- Distinguish questions from discoveries.
- View when an entry was last updated.
- Open an entry to review its contents.

Each entry should display enough information to help users recognize it without opening every item.

**As implemented:** Entries are a simple list separated by thin lines, not cards. Each shows its title (linking to the entry), a Question or Discovery label, the last-updated date, and the first part of its notes. Question labels have a light purple background, and Discovery labels have a gold border; the label text always names the type. Questions and Discoveries show only entries of that type. The search box above the list searches titles and notes within the current view, so searching in Questions only finds questions.

## 6. Individual Research Entry

Selecting an entry from the Research Library opens its dedicated viewing page.

This page displays:
- The entry title.
- Its category.
- The saved notes and research.
- Associated source references.
- An Edit Entry action.
- A Delete Entry action.

Users can review their existing work and return to the shared editor when they want to make changes.

**As implemented:** The page is `entry.html?id=<entry id>`. It shows the type label with created and updated dates, the notes with their line breaks, and the sources. Sources with a web address are links that open in a new tab, with the address shown underneath. Delete is an outlined dark red button and asks for confirmation before deleting.

## 7. Questions, Discoveries, Sources, and Settings

These sections are accessible through the sidebar.

Questions and Discoveries display entries according to their selected categories.

Sources provides access to references associated with saved research.

Settings is a placeholder in the first version. Preferences may be added later if there's a clear need for them.

These sections follow the same overall layout and navigation structure as the rest of the application.

**As implemented:** The Sources page (`sources.html`) is one flat list of every source from every entry, newest entry first, using the same dividers as the Research Library. Each source looks the same as on the Entry View, because both pages use the same code (`js/source-item.js`): the title (a link that opens in a new tab if it has a web address) with the address underneath. Below that, a "From:" line links to the entry it belongs to. Settings shows a short placeholder message.

## 8. User Flows and Wireframes

The initial Excalidraw wireframe covers three main views:

1. Dashboard.
2. Creating a research entry and saving it.
3. Finding an existing entry and reviewing it.

The accompanying user-flow documentation maps how users move between these screens and interact with the application.

These wireframes serve as the reference for the initial frontend implementation.

## 9. Implementation Reference

The initial frontend is built to match the established wireframe using HTML, CSS, and JavaScript. It's being migrated to React with the same styles, and more CSS and visual design work comes after that.

The design should remain consistent across screens, with shared navigation and a common layout where appropriate.

This document will be updated when implemented design decisions result in meaningful changes to the interface.

## 10. Visual Style

The name is inspired by *Alice in Wonderland*. The theme shows up in small details, like the gold accent, rather than illustrations or decoration.

**Colors** (defined once as CSS variables in `public/styles.css`):

| Color | Value | Used for |
| --- | --- | --- |
| Dark purple | `#2E1A47` | Sidebar background |
| Purple | `#4B2C6F` | Headings and links |
| Light purple | `#EDE6F5` | Hover and current-section background |
| Cream | `#FBF7EE` | Page background, sidebar text |
| Dark cream | `#EFE6D4` | Borders and dividers |
| Gold | `#C9A227` | Accent only, never used for text on cream |
| Ink | `#2B2433` | Body text |
| Error red | `#9B2C2C` | Validation and error messages |

**Typography:** Headings use Georgia (a serif). Body text uses the system's default sans-serif font. No fonts are downloaded.

**Icons:** The sidebar is text-only.