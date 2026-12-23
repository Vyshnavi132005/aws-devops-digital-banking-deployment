
"use strict";

const byId = (id) => document.getElementById(id);

async function api(path, method = "GET", body = null) {
    const options = {
        method,
        credentials: "same-origin",
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch("/api" + path, options);

    const data = await response.json().catch(() => ({
        error: "Server unavailable. Please try again."
    }));

    if (!response.ok) {
        if (response.status === 401 &&
            byId("customerName")) {
            window.location.replace("index.html");
        }

        throw new Error(data.error || "Request failed");
    }

    return data;
}

function showMessage(message, success = false) {
    const element = byId("message");

    if (element) {
        element.textContent = message;
        element.className = success
            ? "success-text"
            : "error-text";
    }
}

function formatMoney(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(Number(value));
}

function setText(id, value) {
    const element = byId(id);

    if (element) {
        element.textContent = value;
    }
}

function bindForm(id, handler) {
    const form = byId(id);

    if (!form) return;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = form.querySelector(
            'button[type="submit"]'
        );

        button.disabled = true;
        showMessage("");

        try {
            await handler(form);
        } catch (error) {
            showMessage(error.message);
        } finally {
            button.disabled = false;
        }
    });
}

bindForm("loginForm", async () => {
    await api("/login", "POST", {
        email: byId("email").value,
        password: byId("password").value
    });

    window.location.replace("dashboard.html");
});

bindForm("registerForm", async (form) => {
    const result = await api("/register", "POST", {
        full_name: byId("full_name").value,
        email: byId("email").value,
        password: byId("password").value
    });

    showMessage(
        "Account created successfully. Account number: " +
        result.account_number +
        ". You can now sign in.",
        true
    );

    form.reset();
});

async function loadDashboard() {
    const data = await api("/dashboard");

    setText("customerName", data.user.full_name);
    setText("balance", formatMoney(data.user.balance));
    setText("accountNumber", data.user.account_number);
    setText("customerEmail", data.user.email);

    if (data.card) {
        setText("cardNumber", data.card.card_number);
        setText("cardHolder", data.card.card_holder);
        setText("expiryDate", data.card.expiry_date);
        setText("cardStatus", data.card.card_status);
    }
}

async function loadTransactions() {
    const data = await api("/transactions");
    const tbody = byId("transactionBody");

    tbody.replaceChildren();

    if (!data.transactions.length) {
        const row = tbody.insertRow();
        const cell = row.insertCell();

        cell.colSpan = 6;
        cell.textContent = "No transactions yet.";
        return;
    }

    for (const transaction of data.transactions) {
        const row = tbody.insertRow();

        const isCredit = [
            "DEPOSIT",
            "TRANSFER_RECEIVED"
        ].includes(transaction.transaction_type);

        const values = [
            transaction.created_at.replace("T", " "),
            transaction.transaction_id,
            transaction.transaction_type.replaceAll("_", " "),
            (isCredit ? "+" : "-") +
                formatMoney(transaction.amount),
            formatMoney(transaction.balance_after),
            transaction.status
        ];

        values.forEach((value, index) => {
            const cell = row.insertCell();
            cell.textContent = value;

            if (index === 3) {
                cell.className = isCredit
                    ? "success-text"
                    : "error-text";
            }

            if (index === 5) {
                cell.className =
                    transaction.status === "SUCCESS"
                    ? "success-text"
                    : "error-text";
            }
        });
    }
}

async function refreshDashboard() {
    await Promise.all([
        loadDashboard(),
        loadTransactions()
    ]);
}

async function completeTransaction(path, body, form) {
    const result = await api(path, "POST", body);

    form.reset();

    showMessage(
        result.message +
        ". Transaction ID: " +
        result.transaction_id,
        true
    );

    try {
        await refreshDashboard();
    } catch {
        showMessage(
            "Transaction completed. Refresh the page " +
            "to view your updated balance.",
            true
        );
    }
}

bindForm("depositForm", async (form) => {
    await completeTransaction("/deposit", {
        amount: byId("depositAmount").value
    }, form);
});

bindForm("withdrawForm", async (form) => {
    await completeTransaction("/withdraw", {
        amount: byId("withdrawAmount").value
    }, form);
});

bindForm("transferForm", async (form) => {
    await completeTransaction("/transfer", {
        account_number: byId("recipientAccount").value,
        amount: byId("transferAmount").value
    }, form);
});

if (byId("logoutBtn")) {
    byId("logoutBtn").addEventListener("click", async () => {
        try {
            await api("/logout", "POST");
            window.location.replace("index.html");
        } catch (error) {
            showMessage(error.message);
        }
    });
}

if (byId("customerName")) {
    refreshDashboard().catch((error) => {
        showMessage(error.message);
    });
}
