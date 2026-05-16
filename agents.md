# Agents Instructions for roadmap-ui

## Purpose

This file captures the exact implementation instructions and constraints for the interactive roadmap UI so developers or agents can implement it deterministically.

## Goals

- Render `public/ai_engineering_roadmap.md` verbatim in the main card (do not modify the source file).
- Make every Markdown checklist item interactive inline (clickable checkbox) and attach two inline metadata fields: Date (completion date) and Comment (short text).
- Remove the separate sidebar checklist and the Export / Import / Reset controls from the UI.
- Add a per-phase progress bar adjacent to each phase header in the main document, plus a single overall progress bar at the top.
- Persist task state (done, date, comment) to `localStorage` using a deterministic task id scheme.
- No cascading behavior: toggling a task only toggles that single task.
- Preserve the current visual style (do not force green highlights or big visual changes).

## Implementation Details

- Task parsing
  - Parse markdown headings (e.g., lines starting with `#`/`##`) as phase boundaries.
  - Parse checklist lines in the form `- [ ] Task title` or `- [x] Task title` as tasks.
  - For each task, compute a deterministic id using a stable hash of `phase + '::' + title` (e.g., a small FNV-1a or djb2 string hash). Store the id as a string.

- Data model
  - Task: { id, phase, title, done: boolean, date: string|null, comment: string|null }
  - Persist an object map keyed by task id in `localStorage` under key `roadmap_tasks_v1`.

- Rendering
  - Use `marked` (already in deps) to convert markdown to HTML, but post-process the generated HTML to locate checklist items and replace them with inline interactive elements:
    - Replace the rendered checkbox markup with a real `<input type="checkbox">` bound to the React state for that task.
    - Append two inline controls after the task text: a date input (type=date) and a small text input for comment. These should be visually compact.
  - Insert a per-phase progress bar next to each phase header. Compute progress as the percentage of tasks in that phase marked done.
  - Show an overall progress bar at page top computing across all tasks.

- Behavior
  - Clicking a checkbox toggles only that task's `done` state and updates localStorage immediately.
  - Entering a date or comment updates the corresponding task metadata and persists immediately.
  - Changes should not alter the original markdown file in `public/`.

- Styling
  - Maintain existing CSS rules in `roadmap-ui/src/style.css`; add minimal selectors scoped to inline inputs and per-phase progress bars.
  - Avoid using green as a required color; use existing palette.

- Testing & Build
  - After implementation run: `npm run build` and test the built `dist/index.html` locally.
  - Verify that tasks persist after reload and that task ids remain stable if the markdown content is unchanged.

## Notes for implementer

- Use a small, deterministic hash function in JS to avoid adding new deps.
- Keep the DOM post-processing controlled: convert the `marked` output into a React-safe structure (e.g., parse into a DOMParser and walk nodes to replace checklist `li` nodes).
- Keep changes isolated to `roadmap-ui/src/App.jsx` and `roadmap-ui/src/style.css` — avoid modifying `public/ai_engineering_roadmap.md`.

## Approval

User preferences: preserve current visual style; no cascading scope. Proceed with implementation after creating this file.
