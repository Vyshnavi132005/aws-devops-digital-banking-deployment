
"use strict";

// ==========================================
// NovaBank - Core Banking Application
// ==========================================

const byId = id => document.getElementById(id);

const value = id => byId(id).value;

const setText = (id, text) => {
    if (byId(id)) {
        byId(id).textContent = text;
    }
};

const money = n => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
}).format(Number(n));


// ==========================================
// API Communication
// ==========================================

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
        error: "Server unavailable"
    }));

    if (!response.ok) {

        if (response.status === 401 && byId("customerName")) {
            location.replace("login.html");
        }

        throw new Error(data.error || "Request failed");
    }

    return data;
}


// ==========================================
// Messages and Form Handling
// ==========================================

function showMessage(text, ok = false) {

    const el = byId("message");

    if (el) {
        el.textContent = text;
        el.className = ok ? "success-text" : "error-text";
    }
}

function bindForm(id, handler) {

    const form = byId(id);

    if (!form) return;

    form.addEventListener("submit", async e => {

        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');

        if (btn.disabled) return;

        btn.disabled = true;

        showMessage("");

        try {

            await handler(form);

        } catch (err) {

            showMessage(err.message);

            byId("message")?.scrollIntoView({
                block: "nearest"
            });

        } finally {

            btn.disabled = false;
        }
    });
}


// ==========================================
// Customer Login
// ==========================================

bindForm("loginForm", async () => {

    await api("/login", "POST", {
        email: value("email"),
        password: value("password")
    });

    location.replace("dashboard.html");
});


// ==========================================
// Customer Registration
// ==========================================

bindForm("registerForm", async form => {

    const r = await api("/register", "POST", {

        full_name: value("full_name"),

        email: value("email"),

        password: value("password"),

        phone_number: byId("phone_number")?.value || ""
    });

    form.reset();

    showMessage(
        "Account created successfully. Account number: " +
        r.account_number +
        ". You can now sign in.",
        true
    );
});


// ==========================================
// Password Visibility
// ==========================================

byId("togglePassword")?.addEventListener("click", () => {

    const password = byId("password");

    const visible = password.type === "password";

    password.type = visible ? "text" : "password";

    setText(
        "togglePassword",
        visible ? "Hide password" : "Show password"
    );

    byId("togglePassword").setAttribute(
        "aria-pressed",
        String(visible)
    );
});


// ==========================================
// Banking Dashboard
// ==========================================

async function loadDashboard() {

    const { user, card } = await api("/dashboard");

    setText("customerName", user.full_name);

    setText("balance", money(user.balance));

    setText("accountNumber", user.account_number);

    setText("customerEmail", user.email);

    if (card) {

        setText("cardNumber", card.card_number);

        setText("cardHolder", card.card_holder);

        setText("expiryDate", card.expiry_date);

        setText("cardStatus", card.card_status);
    }
}


// ==========================================
// Transaction History
// ==========================================

let records = [];

const credit = type => [

    "DEPOSIT",
    "TRANSFER_RECEIVED",
    "LOAN_DISBURSEMENT"

].includes(type);


function renderTransactions() {

    const tbody = byId("transactionBody");

    tbody.replaceChildren();

    const filter = value("transactionFilter");

    const rows = records.filter(t =>

        filter === "ALL" ||

        (
            filter === "CREDIT"
                ? credit(t.transaction_type)
                : !credit(t.transaction_type)
        )
    );

    if (!rows.length) {

        const cell = tbody.insertRow().insertCell();

        cell.colSpan = 6;

        cell.textContent = "No matching transactions.";

        return;
    }

    for (const t of rows) {

        const row = tbody.insertRow();

        const incoming = credit(t.transaction_type);

        const fields = [

            String(t.created_at).replace("T", " "),

            t.transaction_id,

            t.transaction_type.replaceAll("_", " "),

            (incoming ? "+" : "\u2212") + money(t.amount),

            money(t.balance_after),

            t.status
        ];

        fields.forEach((field, index) => {

            const cell = row.insertCell();

            cell.textContent = field;

            if (index === 3) {

                cell.className = incoming
                    ? "success-text"
                    : "error-text";
            }

            if (index === 5) {

                cell.className = t.status === "SUCCESS"
                    ? "success-text"
                    : "error-text";
            }
        });
    }
}


async function loadTransactions() {

    const response = await api("/transactions");

    records = response.transactions;

    renderTransactions();
}


byId("transactionFilter")?.addEventListener(
    "change",
    renderTransactions
);


// ==========================================
// Service Records
// ==========================================

function renderList(id, items, format) {

    const el = byId(id);

    el.replaceChildren();

    if (!items.length) {

        el.textContent = "No records yet.";

        return;
    }

    for (const item of items) {

        const p = document.createElement("p");

        p.className = "service-record";

        p.textContent = format(item);

        el.append(p);
    }
}


// ==========================================
// Loan Management
// ==========================================

async function loadLoans() {

    const { loans } = await api("/loans");

    renderList("loanList", loans, loan =>

        `${loan.loan_type} | ` +
        `${loan.status} | ` +
        `Principal ${money(loan.principal)} | ` +
        `Outstanding ${money(loan.outstanding)} | ` +
        `${loan.tenure_months} months`
    );

    const select = byId("loanId");

    select.replaceChildren(
        new Option("Select an active loan", "")
    );

    for (const loan of loans.filter(
        loan => loan.status === "ACTIVE"
    )) {

        select.add(

            new Option(

                `${loan.loan_type} #${loan.id} - ` +
                money(loan.outstanding),

                loan.id
            )
        );
    }
}


// ==========================================
// Insurance Management
// ==========================================

async function loadPolicies() {

    const { policies } = await api("/insurance");

    renderList("policyList", policies, policy =>

        `${policy.insurance_type} | ` +
        `${policy.status} | ` +
        `Demo coverage ${money(policy.coverage_amount)} | ` +
        `Premium ${money(policy.premium)} | ` +
        `${policy.policy_number}`
    );
}


// ==========================================
// Customer Profile
// ==========================================

async function loadProfile() {

    const profile = await api("/profile");

    byId("profileEmail").value = profile.email;

    byId("profilePhone").value =
        profile.phone_number || "";
}


// ==========================================
// Refresh Dashboard Data
// ==========================================

async function refresh() {

    await Promise.all([

        loadDashboard(),

        loadTransactions(),

        loadLoans(),

        loadPolicies()
    ]);
}


// ==========================================
// Transaction Receipt and Email Status
// ==========================================

function receipt(response, amount) {

    setText(

        "receiptAmount",

        `Amount: ${money(amount)} | ` +
        `Balance: ${money(response.balance)}`
    );

    setText(

        "receiptId",

        "Transaction ID: " + response.transaction_id
    );

    let emailMessage;

    if (response.email_status === "SENT") {

        emailMessage =
            "Receipt accepted by the email server. " +
            "Please check your inbox.";

    } else if (response.email_status === "PENDING") {

        emailMessage =
            "Email receipt not sent: notifications are disabled.";

    } else {

        emailMessage =
            "Email receipt could not be sent or confirmed. " +
            "Your transaction is successful.";
    }

    setText("receiptEmail", emailMessage);

    const dialog = byId("receiptDialog");

    if (dialog && !dialog.open) {

        dialog.showModal();
    }
}


// ==========================================
// Complete Banking Transaction
// ==========================================

async function complete(
    path,
    body,
    form,
    amount = body.amount
) {

    const response = await api(path, "POST", body);

    form.reset();

    showMessage(

        response.message + " - " +
        response.transaction_id,

        true
    );

    receipt(response, amount);

    try {

        await refresh();

    } catch {

        showMessage(

            "Transaction completed. Refresh the page " +
            "to update your account details.",

            true
        );
    }
}


// ==========================================
// Deposit Money
// ==========================================

bindForm("depositForm", form =>

    complete(

        "/deposit",

        {
            amount: value("depositAmount")
        },

        form
    )
);


// ==========================================
// Withdraw Money
// ==========================================

bindForm("withdrawForm", form =>

    complete(

        "/withdraw",

        {
            amount: value("withdrawAmount")
        },

        form
    )
);


// ==========================================
// Fund Transfer
// ==========================================

bindForm("transferForm", form =>

    complete(

        "/transfer",

        {
            account_number: value("recipientAccount"),

            amount: value("transferAmount")
        },

        form
    )
);


// ==========================================
// Loan Application
// ==========================================

bindForm("loanForm", async form => {

    const response = await api("/loans", "POST", {

        loan_type: value("loanType"),

        amount: value("loanAmount"),

        tenure_months: Number(value("loanTenure"))
    });

    form.reset();

    showMessage(

        response.message + " - Pending demo approval.",

        true
    );

    try {

        await loadLoans();

    } catch {

        showMessage(
            "Loan application submitted. Refresh to view it.",
            true
        );
    }
});


// ==========================================
// Loan EMI / Repayment
// ==========================================

bindForm("repayForm", form =>

    complete(

        "/loans/repay",

        {
            loan_id: Number(value("loanId")),

            amount: value("repayAmount")
        },

        form
    )
);


// ==========================================
// LIC Premium Payment
// ==========================================

bindForm("licForm", form =>

    complete(

        "/lic/pay",

        {
            policy_number: value("licPolicy"),

            amount: value("licAmount")
        },

        form
    )
);


// ==========================================
// Insurance Premium Payment
// ==========================================

bindForm("insuranceForm", form => {

    const plan = value("insuranceType");

    const premiums = {

        Life: 500,

        Health: 300,

        Vehicle: 250,

        Account: 100
    };

    return complete(

        "/insurance",

        {
            insurance_type: plan
        },

        form,

        premiums[plan]
    );
});


// ==========================================
// Update Customer Profile
// ==========================================

bindForm("profileForm", async () => {

    const response = await api("/profile", "PUT", {

        email: value("profileEmail"),

        phone_number: value("profilePhone"),

        password: value("profilePassword")
    });

    byId("profilePassword").value = "";

    showMessage(response.message, true);

    try {

        await Promise.all([

            loadDashboard(),

            loadProfile()
        ]);

    } catch {

        showMessage(
            "Profile updated. Refresh to view your details.",
            true
        );
    }
});


// ==========================================
// Customer Logout
// ==========================================

byId("logoutBtn")?.addEventListener("click", async () => {

    try {

        await api("/logout", "POST");

        location.replace("login.html");

    } catch (error) {

        showMessage(error.message);
    }
});


// ==========================================
// Initialize Banking Dashboard
// ==========================================

if (byId("customerName")) {

    Promise.all([

        refresh(),

        loadProfile()

    ]).catch(error => {

        showMessage(error.message);
    });
}


// ==========================================
// End of NovaBank Core Banking Application
// ==========================================
