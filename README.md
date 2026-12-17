# MoneyMate – Personal Finance Tracker

> She Builds · Milestone Project 1 · HTML / CSS / JavaScript

**Live Demo:** [keerthana-m-06.github.io/income-expense-tracker](https://keerthana-m-06.github.io/income-expense-tracker/)  
**GitHub Repository:** [github.com/Keerthana-M-06/income-expense-tracker](https://github.com/Keerthana-M-06/income-expense-tracker)

---

## Project Overview

MoneyMate is a responsive, browser-based personal finance dashboard that lets you record income and expenses, see your balance update instantly, and review your complete transaction history — all without a backend or any JavaScript framework.

---

## Problem Statement

Many students struggle to track where their money goes. MoneyMate solves this by letting a user record income and expenses, view their current balance, filter and sort transactions, and export a CSV report — all inside a single browser tab that remembers everything after a refresh.

---

## Screenshots

### Full Dashboard – Summary Cards
![Full dashboard showing all three summary cards](assets/screenshots/dashboard.png)

### Add Transaction Form
![Add transaction form](assets/screenshots/add_transaction_form.png)

### Transaction History – Income & Expenses
![Transaction history with income and expenses](assets/screenshots/transaction_history.png)

### Filtered Transaction History
![Filtered transaction history](assets/screenshots/filtered_transaction.png)

### Dark Mode
![Dark mode](assets/screenshots/dark_mode.png)

### Category-wise Spending Chart
![Category-wise spending chart](assets/screenshots/category_breakdown.png)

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
| **Income vs Expense chart** | Pure-CSS bar chart comparing total income against total expenses |
| **CSV export** | Downloads all transactions as a `.csv` file — opens correctly in Excel |

---

## Technologies Used

- **HTML5** – semantic structure (`header`, `main`, `section`, `form`, `footer`)
- **CSS3** – custom properties, Flexbox, Grid, media queries, transitions
- **Vanilla JavaScript (ES6+)** – arrow functions, `const`/`let`, template literals, `Array.map/filter/reduce`, destructuring, `localStorage`
- **Google Fonts** – Inter typeface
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
    └── screenshots/
        ├── dashboard.png
        ├── add_transaction_form.png
        ├── transaction_history.png
        ├── filtered_transaction.png
        ├── dark_mode.png
        └── category_breakdown.png
```

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Keerthana-M-06/income-expense-tracker.git
   ```
2. Open the `income-expense-tracker/` folder.
3. Double-click **`index.html`** — it opens directly in any modern browser.
4. No server, no `npm install`, no build step required.

---

## Key JavaScript Functions

| Function | What it does |
|----------|-------------|
| `loadFromLocalStorage()` | Reads the saved JSON string from `localStorage` and parses it into an array of transaction objects. Called once on startup. |
| `saveToLocalStorage()` | Serialises `state.transactions` to JSON and writes it to `localStorage`. Called after every add / edit / delete. |
| `validateForm()` | Checks every form field. Sets `.is-invalid` CSS class and an inline error message for each failing field. Returns `true` only when all fields pass. |
| `addTransaction(data)` | Creates a new transaction object with a timestamp-based `id`, prepends it to `state.transactions`, and calls `saveToLocalStorage()`. |
| `deleteTransaction(id)` | Filters out the matching transaction using `Array.filter`, cancels any active edit if it was that item, then saves and re-renders. |
| `editTransaction(id)` | Finds the transaction by id, populates every form field (including the correct category list), and switches the form into edit mode. |
| `calculateSummary()` | Uses `Array.reduce` to sum all income and expense amounts, computes the balance, and writes the formatted values to the three summary cards. |
| `filterTransactions()` | Reads the three filter `<select>` values, chains `.filter()` calls on a copy of the array, then `.sort()`s by the chosen order. Returns the result without mutating state. |
| `renderTransactions()` | Calls `filterTransactions()`, clears the list container, then builds a DOM `<article>` element for each transaction using template literals. Shows the empty state if the list is empty. |
| `renderCategoryChart()` | Sums total income and total expenses, then renders two proportional CSS bars — one green for income, one red for expenses — scaled relative to the larger value. No chart library used. |
| `exportToCSV()` | Maps `state.transactions` to comma-separated rows, prepends a UTF-8 BOM so Excel reads it correctly, creates a `Blob`, and triggers a file download via a hidden `<a>` click. |
| `toggleTheme()` | Flips the `data-theme` attribute on `<html>` between `"light"` and `"dark"` and saves the preference to `localStorage`. |
| `showToast(message, type)` | Briefly shows a bottom-screen notification by adding a CSS class. Auto-hides after 2.8 seconds. |
| `escapeHTML(str)` | Sanitises user-supplied text before inserting it into the DOM to prevent XSS. |
| `renderAll()` | Convenience wrapper that calls all four render/calculate functions together after any state change. |
| `init()` | Entry point: restores theme and transactions from storage, sets default date, renders the initial UI, and wires up all event listeners. |

---

## AI Assistance Disclosure

AI tools (Kiro / Claude) were used during the development of this project for the following purposes:

- **Ideas** – generating the initial HTML page structure and CSS layout approach
- **Explanations** – understanding ES6+ patterns such as destructuring, `Array.reduce`, template literals, and event delegation
- **Debugging help** – identifying edge cases in form validation, localStorage parsing, and CSV export encoding for Excel

Every line of code in this submission was read, understood, and tested by me personally. I can explain the purpose and behaviour of every function listed above. AI suggestions were reviewed and adapted as a learning aid — not copied without understanding.

> As per the project guidelines: *"AI tools may be used for ideas, debugging help and explanations. You must understand every line you submit, and you must note in your README where AI helped. You may be asked to explain your code in a short viva."*

---

*She Builds Milestone Project 1 – Checkpoint: HTML, CSS & JavaScript*
