
const STORAGE_KEY = "incomeExpenseTrackerTransactions";

const form = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const dateInput = document.getElementById("date");
const transactionList = document.getElementById("transactionList");
const emptyMessage = document.getElementById("emptyMessage");
const formMessage = document.getElementById("formMessage");

let transactions = loadTransactions();

dateInput.value = new Date().toISOString().slice(0, 10);
render();

// Load saved transactions
function loadTransactions() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transactions)
    );
}

// Format currency in Indian Rupees
function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(value);
}

// Format transaction date
function formatDate(value) {
    if (!value) return "—";

    return new Date(`${value}T00:00:00`)
        .toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
}

// Display dashboard and transactions
function render() {
    const income = transactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expense = transactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    document.getElementById("totalIncome").textContent =
        formatCurrency(income);

    document.getElementById("totalExpense").textContent =
        formatCurrency(expense);

    document.getElementById("balance").textContent =
        formatCurrency(income - expense);

    transactionList.innerHTML = "";

    emptyMessage.hidden = transactions.length > 0;

    [...transactions]
        .sort((a, b) =>
            b.date.localeCompare(a.date) || b.id - a.id
        )
        .forEach(item => {
            const row = document.createElement("tr");

            const descriptionCell = document.createElement("td");
            descriptionCell.textContent = item.description;

            const dateCell = document.createElement("td");
            dateCell.textContent = formatDate(item.date);

            const typeCell = document.createElement("td");

            const pill = document.createElement("span");
            pill.className = `type-pill ${item.type}`;
            pill.textContent =
                item.type === "income" ? "Income" : "Expense";

            typeCell.appendChild(pill);

            const amountCell = document.createElement("td");
            amountCell.className =
                `amount-cell ${item.type}-text`;

            amountCell.textContent =
                `${item.type === "income" ? "+" : "−"}${formatCurrency(item.amount)}`;

            const actionCell = document.createElement("td");

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-button";
            deleteButton.type = "button";
            deleteButton.textContent = "✕";

            deleteButton.setAttribute(
                "aria-label",
                `Delete ${item.description}`
            );

            deleteButton.addEventListener("click", () => {
                deleteTransaction(item.id);
            });

            actionCell.appendChild(deleteButton);

            row.append(
                descriptionCell,
                dateCell,
                typeCell,
                amountCell,
                actionCell
            );

            transactionList.appendChild(row);
        });
}

// Add new transaction
form.addEventListener("submit", event => {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const date = dateInput.value;

    if (
        !description ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !date
    ) {
        formMessage.textContent =
            "Please enter a description, a valid amount, and a date.";
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: Math.round(amount * 100) / 100,
        type: type,
        date: date
    };

    transactions.push(transaction);

    saveTransactions();
    render();

    form.reset();

    dateInput.value = new Date()
        .toISOString()
        .slice(0, 10);

    formMessage.textContent =
        "Transaction added successfully.";

    descriptionInput.focus();
});

// Delete individual transaction
function deleteTransaction(id) {
    transactions = transactions.filter(
        item => item.id !== id
    );

    saveTransactions();
    render();
}

// Clear all transactions
document.getElementById("clearAll")
    .addEventListener("click", () => {

        if (transactions.length === 0) return;

        const confirmed = window.confirm(
            "Delete all transactions? This cannot be undone."
        );

        if (confirmed) {
            transactions = [];

            saveTransactions();
            render();

            formMessage.textContent =
                "All transactions cleared.";
        }
    });

// Dark and light mode
document.getElementById("themeToggle")
    .addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const isDark =
            document.body.classList.contains("dark");

        document.getElementById("themeToggle").textContent =
            isDark ? "☀" : "☾";

        localStorage.setItem(
            "incomeExpenseTrackerDarkMode",
            String(isDark)
        );
    });

// Restore previously selected theme
if (
    localStorage.getItem("incomeExpenseTrackerDarkMode") === "true"
) {
    document.body.classList.add("dark");

    document.getElementById("themeToggle").textContent = "☀";
}
