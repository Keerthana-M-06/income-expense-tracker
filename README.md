# MoneyMate – Personal Finance Tracker

> She Builds · Milestone Project 1 · HTML / CSS / JavaScript

---

## Project Overview

MoneyMate is a responsive, browser-based personal finance dashboard that lets you record income and expenses, see your balance update instantly, and review your complete transaction history — all without a backend or any JavaScript framework.

---

## Problem Statement

Many students struggle to track where their money goes. MoneyMate solves this by letting a user record income and expenses, view their current balance, filter and sort transactions, and export a CSV report — all inside a single browser tab that remembers everything after a refresh.

---

## Features

### Core
| # | Feature | Details |
|---|---------|---------|
| 1 | **Add a transaction** | Form with description, amount, type, category and date |
| 2 | **Summary cards** | Total Income, Total Expenses and Balance — update instantly |
| 3 | **Transaction list** | All entries with green (income) / red (expense) distinction |
| 4 | **Delete a transaction** | Confirmation prompt; totals update automatically |
| 5 | **Edit a transaction** | Loads entry back into the form; saves changes in-place |
| 6 | **Form validation** | No empty fields, positive-number check, inline error messages |
| 7 | **Empty state** | Friendly message when no transactions exist |
| 8 | **localStorage persistence** | Data survives page refresh or browser close |
| 9 | **Filter & sort** | By type, by category, by date or amount |

### Bonus
| Feature | Details |
|---------|---------|
| **Dark / Light mode** | Toggle in the header; preference saved to localStorage |
| **Category breakdown chart** | Pure-CSS proportional bar chart for expenses by category |
| **CSV export** | Downloads all transactions as a `.csv` file |

---

## Technologies Used

- **HTML5** – semantic structure (`header`, `main`, `section`, `form`, `footer`)
- **CSS3** – custom properties, Flexbox, Grid, media queries, transitions
- **Vanilla JavaScript (ES6+)** – arrow functions, `const`/`let`, template literals, `Array.map/filter/reduce`, destructuring, `localStorage`
- **Google Fonts** – Inter typeface (loaded via `<link>`)
- No frameworks, no libraries, no build tools

---

## Project Structure

```
income-expense-tracker/
│
├── index.html          # App shell – semantic HTML, all UI sections
├── style.css           # All styling: tokens, layout, components, dark theme, responsive
├── script.js           # All JavaScript logic organised into named functions
├── README.md           # This file
├── .gitignore          # Ignores OS and editor noise
│
└── assets/
    └── screenshots/    # Place project screenshots here
```

---

## How to Run Locally

1. Clone or download this repository.
2. Open the `income-expense-tracker/` folder.
3. Double-click **`index.html`** — it opens directly in any modern browser.
4. No server, no `npm install`, no build step required.

---

## Key JavaScript Functions Explained

| Function | What it does |
|----------|-------------|
| `loadFromLocalStorage()` | Reads the saved JSON string from `localStorage` and parses it into an array of transaction objects. Called once on startup. |
| `saveToLocalStorage()` | Serialises `state.transactions` to JSON and writes it to `localStorage`. Called after every add / edit / delete. |
| `validateForm()` | Checks every form field. Sets `.is-invalid` CSS class and an error message for each failing field. Returns `true` only when all fields pass. |
| `addTransaction(data)` | Creates a new transaction object (with a timestamp-based `id`), prepends it to `state.transactions`, and calls `saveToLocalStorage()`. |
| `deleteTransaction(id)` | Filters out the matching transaction using `Array.filter`, cancels any active edit if it was that item, then saves and re-renders. |
| `editTransaction(id)` | Finds the transaction by id, populates every form field (including the correct category list), and switches the form into "edit mode". |
| `calculateSummary()` | Uses `Array.reduce` to sum all income and expense amounts, computes the balance, and writes the formatted values to the three summary cards. |
| `filterTransactions()` | Reads the three filter `<select>` values, chains `.filter()` calls on a copy of the array, then `.sort()`s by the chosen order. Returns the resulting array without mutating state. |
| `renderTransactions()` | Calls `filterTransactions()`, clears the list container, then builds and appends a DOM `<article>` element for each transaction using template literals. Shows the empty-state if the list is empty. |
| `renderCategoryChart()` | Groups expense transactions by category with `Array.reduce`, finds the maximum to scale bars to 100 %, then renders a `<div>` bar for each category — no chart library used. |
| `exportToCSV()` | Maps `state.transactions` to comma-separated rows, creates a `Blob`, generates a temporary object URL, and triggers a download via a hidden `<a>` click. |
| `toggleTheme()` | Flips the `data-theme` attribute on `<html>` between `"light"` and `"dark"` and saves the preference to `localStorage`. |
| `showToast(message, type)` | Briefly shows a bottom-screen notification by adding/removing a CSS class. Auto-hides after 2.8 seconds. |
| `escapeHTML(str)` | Sanitises user-supplied text before inserting it into the DOM to prevent XSS. |
| `renderAll()` | Convenience wrapper that calls `calculateSummary`, `updateCategoryFilter`, `renderTransactions` and `renderCategoryChart` together after any state change. |
| `init()` | Entry point: restores theme and transactions from storage, sets default date, renders the initial UI, and wires up all event listeners. |

---

## Screenshots

> _Add screenshots to `assets/screenshots/` and update the links below._

| Light Mode | Dark Mode |
|------------|-----------|
| ![Light mode screenshot](assets/screenshots/light-mode.png) | ![Dark mode screenshot](assets/screenshots/dark-mode.png) |

---

## GitHub Repository

> _Replace with your repository URL after pushing._

```
https://github.com/<your-username>/income-expense-tracker
```

## Live Demo

> _Replace with your GitHub Pages / Netlify / Vercel URL after deployment._

```
https://<your-username>.github.io/income-expense-tracker/
```

---

## AI Assistance Disclosure

This project was developed with AI assistance (Kiro / Claude) used for:
- Generating the initial HTML structure and CSS layout
- Suggesting ES6+ JavaScript patterns and function organisation
- Debugging edge cases in form validation and localStorage handling

Every line of submitted code was reviewed, understood, and tested by the student. The student is able to explain the purpose and behaviour of all functions. AI-generated code was treated as a learning resource, not a black box.

---

*She Builds Milestone Project 1 – Checkpoint: HTML, CSS & JavaScript*
