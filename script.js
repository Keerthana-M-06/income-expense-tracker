/**
 * MoneyMate – script.js
 * She Builds Milestone Project 1
 *
 * TABLE OF CONTENTS
 * ─────────────────────────────────────
 *  1.  Constants & State
 *  2.  localStorage helpers
 *  3.  Form helpers – categories
 *  4.  Form validation
 *  5.  addTransaction()
 *  6.  deleteTransaction()
 *  7.  editTransaction() / populateForm()
 *  8.  calculateSummary()
 *  9.  renderTransactions()
 * 10.  filterTransactions()
 * 11.  updateCategoryFilter()
 * 12.  renderCategoryChart()
 * 13.  exportToCSV()
 * 14.  toggleTheme()
 * 15.  showToast()
 * 16.  Initialise app
 * ─────────────────────────────────────
 */

/* =====================================================
   1. CONSTANTS & STATE
===================================================== */

/** Categories available for each transaction type */
const CATEGORIES = {
  Income:  ['Salary', 'Allowance', 'Freelance', 'Business', 'Gift', 'Other'],
  Expense: ['Food', 'Grocery', 'Travel', 'Shopping', 'Education', 'Bills', 'Entertainment', 'Health', 'Other'],
};

/** Currency symbol used throughout the UI */
const CURRENCY = '₹';

/** localStorage key for persisting transactions */
const STORAGE_KEY = 'moneymate_transactions';

/** localStorage key for persisting the colour theme */
const THEME_KEY = 'moneymate_theme';

/**
 * Application state.
 * - transactions : array of transaction objects
 * - editingId    : id of the transaction currently being edited, or null
 */
const state = {
  transactions: [],
  editingId: null,
};

/* =====================================================
   2. LOCALSTORAGE HELPERS
===================================================== */

/**
 * saveToLocalStorage()
 * Serialises state.transactions to JSON and stores it.
 */
const saveToLocalStorage = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.transactions));
};

/**
 * loadFromLocalStorage()
 * Reads and parses stored transactions; returns an array (empty if none).
 */
const loadFromLocalStorage = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
};

/* =====================================================
   3. FORM HELPERS – CATEGORIES
===================================================== */

/** DOM references – grabbed once and reused */
const form         = document.getElementById('transactionForm');
const descInput    = document.getElementById('description');
const amountInput  = document.getElementById('amount');
const typeSelect   = document.getElementById('type');
const categorySelect = document.getElementById('category');
const dateInput    = document.getElementById('date');
const submitBtn    = document.getElementById('submitBtn');
const submitBtnText = document.getElementById('submitBtnText');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const formTitle    = document.getElementById('formTitle');

/**
 * populateCategories(type)
 * Rebuilds the category <select> options based on the chosen type.
 * @param {string} type – 'Income' or 'Expense'
 * @param {string} [selected] – pre-select a value when editing
 */
const populateCategories = (type, selected = '') => {
  categorySelect.innerHTML = '<option value="" disabled>Select category…</option>';
  categorySelect.disabled = false;

  const cats = CATEGORIES[type] || [];
  cats.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    if (cat === selected) opt.selected = true;
    categorySelect.appendChild(opt);
  });
};

/* =====================================================
   4. FORM VALIDATION
===================================================== */

/** Helper: mark an input as invalid and show its error message */
const setError = (inputEl, errorId, message) => {
  inputEl.classList.add('is-invalid');
  inputEl.classList.remove('is-valid');
  document.getElementById(errorId).textContent = message;
};

/** Helper: mark an input as valid and clear its error message */
const clearError = (inputEl, errorId) => {
  inputEl.classList.remove('is-invalid');
  inputEl.classList.add('is-valid');
  document.getElementById(errorId).textContent = '';
};

/** Clear ALL validation states on the form */
const clearAllErrors = () => {
  [descInput, amountInput, typeSelect, categorySelect, dateInput].forEach(el => {
    el.classList.remove('is-invalid', 'is-valid');
  });
  ['descError', 'amountError', 'typeError', 'categoryError', 'dateError']
    .forEach(id => { document.getElementById(id).textContent = ''; });
};

/**
 * validateForm()
 * Runs all field-level checks.
 * @returns {boolean} – true when every field is valid
 */
const validateForm = () => {
  let isValid = true;

  /* Description */
  if (descInput.value.trim() === '') {
    setError(descInput, 'descError', 'Description is required.');
    isValid = false;
  } else {
    clearError(descInput, 'descError');
  }

  /* Amount */
  const amt = parseFloat(amountInput.value);
  if (amountInput.value.trim() === '' || isNaN(amt) || amt <= 0) {
    setError(amountInput, 'amountError', 'Enter a valid amount greater than 0.');
    isValid = false;
  } else {
    clearError(amountInput, 'amountError');
  }

  /* Type */
  if (!typeSelect.value) {
    setError(typeSelect, 'typeError', 'Please select a transaction type.');
    isValid = false;
  } else {
    clearError(typeSelect, 'typeError');
  }

  /* Category */
  if (!categorySelect.value) {
    setError(categorySelect, 'categoryError', 'Please select a category.');
    isValid = false;
  } else {
    clearError(categorySelect, 'categoryError');
  }

  /* Date */
  if (!dateInput.value) {
    setError(dateInput, 'dateError', 'Please choose a date.');
    isValid = false;
  } else {
    clearError(dateInput, 'dateError');
  }

  return isValid;
};

/* =====================================================
   5. addTransaction()
   Creates a new transaction object and appends it to state.
===================================================== */

/**
 * addTransaction(data)
 * @param {{ description, amount, type, category, date }} data
 */
const addTransaction = ({ description, amount, type, category, date }) => {
  const transaction = {
    id: Date.now().toString(),   // unique id from timestamp
    description: description.trim(),
    amount: parseFloat(parseFloat(amount).toFixed(2)),
    type,
    category,
    date,
    createdAt: new Date().toISOString(),
  };

  state.transactions.unshift(transaction);  // newest first in state
  saveToLocalStorage();
  return transaction;
};

/* =====================================================
   6. deleteTransaction()
   Removes a transaction by id, persists and re-renders.
===================================================== */

/**
 * deleteTransaction(id)
 * @param {string} id – transaction id
 */
const deleteTransaction = (id) => {
  // Filter out the item with matching id
  state.transactions = state.transactions.filter(t => t.id !== id);

  // If the user was editing this transaction, cancel the edit
  if (state.editingId === id) resetForm();

  saveToLocalStorage();
  renderTransactions();
  calculateSummary();
  renderCategoryChart();
  updateCategoryFilter();
  showToast('Transaction deleted.', 'error');
};

/* =====================================================
   7. editTransaction() / populateForm()
   Loads an existing transaction into the form for editing.
===================================================== */

/**
 * editTransaction(id)
 * Finds the transaction and populates the form for editing.
 * @param {string} id
 */
const editTransaction = (id) => {
  const transaction = state.transactions.find(t => t.id === id);
  if (!transaction) return;

  state.editingId = id;

  /* Populate form fields */
  descInput.value  = transaction.description;
  amountInput.value = transaction.amount;
  typeSelect.value  = transaction.type;
  populateCategories(transaction.type, transaction.category);
  dateInput.value   = transaction.date;

  /* Update UI state */
  formTitle.textContent   = 'Edit Transaction';
  submitBtnText.textContent = 'Update Transaction';
  cancelEditBtn.style.display = 'inline-flex';

  /* Scroll form into view on mobile */
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  descInput.focus();
};

/**
 * resetForm()
 * Clears the form and exits edit mode.
 */
const resetForm = () => {
  form.reset();
  categorySelect.innerHTML = '<option value="" disabled selected>Select type first…</option>';
  categorySelect.disabled = true;
  clearAllErrors();
  state.editingId = null;
  formTitle.textContent     = 'Add Transaction';
  submitBtnText.textContent = 'Add Transaction';
  cancelEditBtn.style.display = 'none';
};

/* =====================================================
   8. calculateSummary()
   Recomputes totals and updates the three summary cards.
===================================================== */

/**
 * formatCurrency(amount)
 * Returns a formatted rupee string, e.g. ₹1,250.00
 * @param {number} amount
 * @returns {string}
 */
const formatCurrency = (amount) =>
  `${CURRENCY}${Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

/**
 * calculateSummary()
 * Uses Array.reduce to compute income, expense and balance totals,
 * then writes them to the summary card DOM nodes.
 */
const calculateSummary = () => {
  const { totalIncome, totalExpenses } = state.transactions.reduce(
    (acc, t) => {
      if (t.type === 'Income')  acc.totalIncome   += t.amount;
      else                      acc.totalExpenses  += t.amount;
      return acc;
    },
    { totalIncome: 0, totalExpenses: 0 }
  );

  const balance = totalIncome - totalExpenses;

  /* Update DOM */
  document.getElementById('totalIncome').textContent   = formatCurrency(totalIncome);
  document.getElementById('totalExpenses').textContent = formatCurrency(totalExpenses);
  document.getElementById('currentBalance').textContent = formatCurrency(balance);

  /* Colour balance red when negative */
  const balanceEl = document.getElementById('currentBalance');
  balanceEl.classList.toggle('balance-negative', balance < 0);

  /* Update transaction counts */
  const incomeCount  = state.transactions.filter(t => t.type === 'Income').length;
  const expenseCount = state.transactions.filter(t => t.type === 'Expense').length;
  document.getElementById('incomeCount').textContent  = `${incomeCount} transaction${incomeCount !== 1 ? 's' : ''}`;
  document.getElementById('expenseCount').textContent = `${expenseCount} transaction${expenseCount !== 1 ? 's' : ''}`;
};

/* =====================================================
   9. renderTransactions()
   Applies filters/sort, then builds the transaction list DOM.
===================================================== */

/**
 * filterTransactions()
 * Reads the three filter selects and returns a filtered + sorted array.
 * @returns {Array} filtered & sorted transactions
 */
const filterTransactions = () => {
  const typeFilter     = document.getElementById('filterType').value;
  const categoryFilter = document.getElementById('filterCategory').value;
  const sortOrder      = document.getElementById('sortOrder').value;

  let filtered = [...state.transactions];

  /* Type filter */
  if (typeFilter !== 'All') {
    filtered = filtered.filter(t => t.type === typeFilter);
  }

  /* Category filter */
  if (categoryFilter !== 'All') {
    filtered = filtered.filter(t => t.category === categoryFilter);
  }

  /* Sort */
  filtered.sort((a, b) => {
    switch (sortOrder) {
      case 'newest':  return new Date(b.date) - new Date(a.date);
      case 'oldest':  return new Date(a.date) - new Date(b.date);
      case 'highest': return b.amount - a.amount;
      case 'lowest':  return a.amount - b.amount;
      default: return 0;
    }
  });

  return filtered;
};

/**
 * renderTransactions()
 * Clears and rebuilds the entire transaction list in the DOM.
 */
const renderTransactions = () => {
  const listEl = document.getElementById('transactionList');
  const transactions = filterTransactions();

  listEl.innerHTML = '';   // clear previous list

  if (transactions.length === 0) {
    /* Empty state */
    listEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">💸</div>
        <p class="empty-state__title">No transactions yet</p>
        <p class="empty-state__sub">Add your first income or expense using the form on the left.</p>
      </div>`;
    return;
  }

  /* Build each transaction item using a template literal */
  transactions.forEach(({ id, description, amount, type, category, date }) => {
    const isIncome   = type === 'Income';
    const itemClass  = isIncome ? 'income-item' : 'expense-item';
    const badgeEmoji = isIncome ? '▲' : '▼';
    const sign       = isIncome ? '+' : '−';

    /* Format date nicely */
    const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    });

    const item = document.createElement('article');
    item.className = `transaction-item ${itemClass}`;
    item.setAttribute('data-id', id);
    item.setAttribute('aria-label', `${type}: ${description}, ${sign}${formatCurrency(amount)}`);

    item.innerHTML = `
      <div class="item-type-badge" aria-hidden="true">${badgeEmoji}</div>
      <div class="item-info">
        <p class="item-desc">${escapeHTML(description)}</p>
        <div class="item-meta">
          <span>${formattedDate}</span>
          <span class="item-cat-badge">${escapeHTML(category)}</span>
          <span class="item-type-label item-type-label--${type.toLowerCase()}">${type}</span>
        </div>
      </div>
      <span class="item-amount">${sign}${formatCurrency(amount)}</span>
      <div class="item-actions">
        <button
          class="btn-icon-only btn-edit"
          data-id="${id}"
          aria-label="Edit ${escapeHTML(description)}"
          title="Edit">&#9998;
        </button>
        <button
          class="btn-icon-only btn-delete"
          data-id="${id}"
          aria-label="Delete ${escapeHTML(description)}"
          title="Delete">&#128465;
        </button>
      </div>`;

    listEl.appendChild(item);
  });
};

/* =====================================================
   10. updateCategoryFilter()
   Rebuilds the category filter <select> from current transactions.
===================================================== */

/**
 * updateCategoryFilter()
 * Collects all unique categories present in state.transactions
 * and populates the filter dropdown.
 */
const updateCategoryFilter = () => {
  const filterCat = document.getElementById('filterCategory');
  const current   = filterCat.value;   // remember selection

  /* Unique categories */
  const cats = [...new Set(state.transactions.map(t => t.category))].sort();

  filterCat.innerHTML = '<option value="All">All Categories</option>';
  cats.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    filterCat.appendChild(opt);
  });

  /* Restore previous selection if it still exists */
  if (cats.includes(current)) filterCat.value = current;
};

/* =====================================================
   11. renderCategoryChart()
   Builds a simple CSS bar chart showing expense by category.
===================================================== */

/**
 * renderCategoryChart()
 * Shows two bars: total Income vs total Expenses.
 * Bars are scaled relative to whichever is larger.
 */
const renderCategoryChart = () => {
  const chartEl   = document.getElementById('categoryChart');
  const sectionEl = document.getElementById('categorySection');

  if (state.transactions.length === 0) {
    sectionEl.style.display = 'none';
    return;
  }
  sectionEl.style.display = 'block';

  /* Sum all income and all expenses */
  const totalIncome = state.transactions
    .filter(t => t.type === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = state.transactions
    .filter(t => t.type === 'Expense')
    .reduce((sum, t) => sum + t.amount, 0);

  /* Scale bars relative to the larger of the two */
  const max = Math.max(totalIncome, totalExpenses, 1);
  const incomePct  = (totalIncome   / max) * 100;
  const expensePct = (totalExpenses / max) * 100;

  chartEl.innerHTML = `
    <div class="cat-row">
      <div class="cat-row-header">
        <span class="cat-name">Income</span>
        <span class="cat-amount cat-amount--income">${formatCurrency(totalIncome)}</span>
      </div>
      <div class="cat-bar-track" role="progressbar"
           aria-valuenow="${incomePct.toFixed(0)}" aria-valuemin="0" aria-valuemax="100"
           aria-label="Total Income: ${formatCurrency(totalIncome)}">
        <div class="cat-bar-fill cat-bar-fill--income" style="width: ${incomePct}%"></div>
      </div>
    </div>
    <div class="cat-row">
      <div class="cat-row-header">
        <span class="cat-name">Expenses</span>
        <span class="cat-amount cat-amount--expense">${formatCurrency(totalExpenses)}</span>
      </div>
      <div class="cat-bar-track" role="progressbar"
           aria-valuenow="${expensePct.toFixed(0)}" aria-valuemin="0" aria-valuemax="100"
           aria-label="Total Expenses: ${formatCurrency(totalExpenses)}">
        <div class="cat-bar-fill cat-bar-fill--expense" style="width: ${expensePct}%"></div>
      </div>
    </div>`;
};

/* =====================================================
   12. exportToCSV()
   Converts state.transactions to CSV and triggers a download.
===================================================== */

/**
 * exportToCSV()
 * Uses Blob and a temporary <a> element to trigger a file download.
 * No external libraries required.
 */
const exportToCSV = () => {
  if (state.transactions.length === 0) {
    showToast('No transactions to export.', 'error');
    return;
  }

  /* CSV header row */
  const headers = ['Date', 'Description', 'Type', 'Category', 'Amount (INR)'];

  /* Map each transaction to a CSV row */
  const rows = state.transactions.map(({ date, description, type, category, amount }) => [
    `"${date}"`,                               // quoted so Excel always shows it as text
    `"${description.replace(/"/g, '""')}"`,    // escape any internal double-quotes
    type,
    category,
    amount.toFixed(2),
  ]);

  /* Join everything */
  const csvContent = [headers, ...rows].map(r => r.join(',')).join('\n');

  /*
   * Prepend a UTF-8 BOM (\uFEFF) so Excel opens the file with the
   * correct encoding instead of garbling special characters.
   */
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href     = url;
  link.download = `moneymate_transactions_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast('Transactions exported as CSV!', 'success');
};

/* =====================================================
   13. toggleTheme()
   Flips between light and dark, persists to localStorage.
===================================================== */

/**
 * toggleTheme()
 * Reads the current data-theme attribute on <html>,
 * switches it, and saves the preference.
 */
const toggleTheme = () => {
  const html    = document.documentElement;
  const isDark  = html.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem(THEME_KEY, newTheme);
};

/* =====================================================
   14. showToast()
   Briefly shows a notification banner at the bottom.
===================================================== */

let toastTimer = null;

/**
 * showToast(message, type)
 * @param {string} message
 * @param {'success'|'error'|'info'} type
 */
const showToast = (message, type = 'info') => {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className   = `toast toast--show toast--${type}`;

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.className = 'toast';
  }, 2800);
};

/* =====================================================
   UTILITY
===================================================== */

/**
 * escapeHTML(str)
 * Prevents XSS by escaping user-supplied strings before inserting to DOM.
 * @param {string} str
 * @returns {string}
 */
const escapeHTML = (str) =>
  str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
     .replace(/"/g,'&quot;').replace(/'/g,'&#39;');

/* =====================================================
   15. FULL RE-RENDER HELPER
===================================================== */

/**
 * renderAll()
 * Convenience wrapper: re-runs every render function so the
 * whole UI stays consistent after any state change.
 */
const renderAll = () => {
  calculateSummary();
  updateCategoryFilter();
  renderTransactions();
  renderCategoryChart();
};

/* =====================================================
   16. INITIALISE APP
   Wires up all event listeners and bootstraps the UI.
===================================================== */

const init = () => {

  /* ── Restore saved theme ── */
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  /* ── Restore transactions from localStorage ── */
  state.transactions = loadFromLocalStorage();

  /* ── Seed today's date in the date input ── */
  const today = new Date().toISOString().slice(0, 10);
  dateInput.value = today;

  /* ── Display current date in header ── */
  document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'long', year: 'numeric',
  });

  /* ── Footer year ── */
  document.getElementById('footerYear').textContent = new Date().getFullYear();

  /* ── Initial full render ── */
  renderAll();

  /* ════════════════════════════════════════
     EVENT LISTENERS
  ════════════════════════════════════════ */

  /* Theme toggle button */
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  /* Transaction type change → repopulate categories */
  typeSelect.addEventListener('change', () => {
    if (typeSelect.value) populateCategories(typeSelect.value);
  });

  /* Form submit – add or update */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const data = {
      description: descInput.value,
      amount:      amountInput.value,
      type:        typeSelect.value,
      category:    categorySelect.value,
      date:        dateInput.value,
    };

    if (state.editingId) {
      /* ── UPDATE existing transaction ── */
      const idx = state.transactions.findIndex(t => t.id === state.editingId);
      if (idx !== -1) {
        // Preserve original id and createdAt; update all other fields
        state.transactions[idx] = {
          ...state.transactions[idx],
          description: data.description.trim(),
          amount: parseFloat(parseFloat(data.amount).toFixed(2)),
          type: data.type,
          category: data.category,
          date: data.date,
        };
      }
      saveToLocalStorage();
      showToast('Transaction updated!', 'success');
    } else {
      /* ── ADD new transaction ── */
      addTransaction(data);
      showToast('Transaction added!', 'success');
    }

    resetForm();
    dateInput.value = today;   // reset date to today
    renderAll();
  });

  /* Cancel edit button */
  cancelEditBtn.addEventListener('click', () => {
    resetForm();
    showToast('Edit cancelled.', 'info');
  });

  /* Delegated click handler for Edit and Delete buttons in the list */
  document.getElementById('transactionList').addEventListener('click', (e) => {
    const editBtn   = e.target.closest('.btn-edit');
    const deleteBtn = e.target.closest('.btn-delete');

    if (editBtn)   editTransaction(editBtn.dataset.id);
    if (deleteBtn) {
      /* Confirm before deleting */
      const id   = deleteBtn.dataset.id;
      const item = state.transactions.find(t => t.id === id);
      if (item && confirm(`Delete "${item.description}"?`)) {
        deleteTransaction(id);
      }
    }
  });

  /* Filter and sort change */
  ['filterType', 'filterCategory', 'sortOrder'].forEach(id => {
    document.getElementById(id).addEventListener('change', renderTransactions);
  });

  /* Export CSV button */
  document.getElementById('exportCsvBtn').addEventListener('click', exportToCSV);

  /* Live validation feedback as user types */
  descInput.addEventListener('input', () => {
    if (descInput.value.trim() !== '') clearError(descInput, 'descError');
  });

  amountInput.addEventListener('input', () => {
    const v = parseFloat(amountInput.value);
    if (!isNaN(v) && v > 0) clearError(amountInput, 'amountError');
  });
};

/* ── Kick everything off when the DOM is ready ── */
document.addEventListener('DOMContentLoaded', init);
