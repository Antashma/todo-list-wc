# My To-Do List

A simple browser-based to-do list app built with HTML, CSS, and JavaScript. Tasks are saved in your browser so they stay after you refresh the page.

## Features

- Add a new task
- Display tasks on the page
- Delete a task
- Save tasks in `localStorage`
- Load saved tasks when the page refreshes

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure: input form and task list |
| `style.css` | Simple layout and styling |
| `script.js` | Add, delete, and save/load tasks |
| `PLAN.md` | Project plan used while building the app |

## How to run it locally

No install or build step is required.

1. Download or clone this project folder.
2. Open `index.html` in your web browser (double-click the file, or use **File → Open**).
3. Type a task, click **Add Task**, and try refreshing the page to see your saved tasks.

Optional: use a local development server (for example, the Live Server extension in VS Code or Cursor) if you prefer that workflow.

## What I learned by building it with Cursor

- **Start with a plan.** Writing `PLAN.md` first made it clear what to build and what to leave out for version one.
- **Build in small steps.** I added features one at a time: add tasks, then delete buttons, then `localStorage`, then CSS. Each step was easier to test and debug.
- **Use the DOM with plain JavaScript.** I practiced selecting elements, listening for form submit, creating list items, and updating the page without a framework.
- **Persist data in the browser.** Saving a task array as JSON in `localStorage` and loading it on page load was a useful introduction to client-side storage.
- **Review before moving on.** Asking Cursor to check my HTML and JavaScript against the plan helped catch scope issues and keep the code beginner-friendly.

This is a first-version app: it handles basic add, delete, and save/load. It does not sync across devices or accounts.
