# Student Management Demo

This project contains two implementations of the same small application:

1. `vanilla/` — HTML + CSS + JavaScript
2. `react/` — React + CSS (using Vite)

Both versions let you add student names to a list.

## Run the vanilla version

Open `vanilla/index.html` in your browser.

## Run the React version

Install Node.js, then open a terminal in the `react` folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## What each technology does

- HTML / JSX: defines the page structure.
- CSS: styles the page.
- JavaScript: handles application logic.
- React: builds the UI from components and updates it when state changes.

The React version does not use a backend or database; student data is kept in browser memory and resets when the page reloads.
