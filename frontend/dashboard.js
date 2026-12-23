
"use strict";

(() => {

    const $ = id => document.getElementById(id);
    const page = document.body;

    const currency = n =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR"
        }).format(Number(n));

    let toastTimer;

    function toast(message) {
        const el = $("dashboardToast");
        el.textContent = message;
        el.hidden = false;

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            el.hidden = true;
        }, 3000);
    }

    // Current date

    $("todayDate").textContent =
        new Intl.DateTimeFormat("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        }).format(new Date());

    // Collapsible sidebar

    $("sidebarToggle").addEventListener("click", () => {
        const collapsed =
            page.classList.toggle("sidebar-collapsed");

        $("sidebarToggle").setAttribute(
            "aria-expanded",
            String(!collapsed)
        );
    });

    // Active navigation

    const links =
        document.querySelectorAll(".sidebar nav a");

    function updateNavigation() {
        const hash = location.hash || "#overview";

        links.forEach(link => {
            const active =
                link.getAttribute("href") === hash;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    window.addEventListener("hashchange", updateNavigation);
    updateNavigation();

    // Dark mode

    function applyTheme(dark) {
        page.classList.toggle("dark-mode", dark);

        $("themeToggle").textContent = dark ? "☀" : "☾";

        $("themeToggle").setAttribute(
            "aria-pressed",
            String(dark)
        );
    }

    try {
        applyTheme(
            localStorage.getItem("novabank-theme") === "dark"
        );
    } catch {
        applyTheme(false);
    }

    $("themeToggle").addEventListener("click", () => {
        const dark = !page.classList.contains("dark-mode");

        applyTheme(dark);

        try {
            localStorage.setItem(
                "novabank-theme",
                dark ? "dark" : "light"
            );
        } catch {}
    });

    // Balance visibility

    $("balanceToggle").addEventListener("click", () => {
        const hidden = document
            .querySelector(".balance-card")
            .classList.toggle("balance-hidden");

        $("balanceToggle").textContent =
            hidden ? "Show" : "Hide";

        $("balanceToggle").setAttribute(
            "aria-pressed",
            String(hidden)
        );

        $("balance").setAttribute(
            "aria-hidden",
            String(hidden)
        );
    });

    // Copy account number

    $("copyAccount").addEventListener("click", async () => {
        const account = $("accountNumber").textContent.trim();

        if (!/^\d{12}$/.test(account)) {
            toast("Account details are not loaded yet.");
            return;
        }

        try {
            await navigator.clipboard.writeText(account);
            toast("Account number copied.");
        } catch {
            toast("Clipboard unavailable. Copy the number manually.");
        }
    });

    // Profile initials

    function updateAvatar() {
        const name = $("customerName").textContent.trim();

        $("profileAvatar").textContent = name
            .split(/\s+/)
            .slice(0, 2)
            .map(part => part.charAt(0).toUpperCase())
            .join("");
    }

    new MutationObserver(updateAvatar).observe(
        $("customerName"),
        { childList: true, characterData: true, subtree: true }
    );

    updateAvatar();

    // Transaction analytics

    const isCredit = type =>
        [
            "DEPOSIT",
            "TRANSFER_RECEIVED",
            "LOAN_DISBURSEMENT"
        ].includes(type);

    function updateAnalytics() {

        const successful = records.filter(
            t => t.status === "SUCCESS"
        );

        let credits = 0;
        let debits = 0;

        const days = {};

        successful.forEach(t => {
            const amount = Number(t.amount);

            if (!Number.isFinite(amount)) return;

            const date = String(t.created_at).slice(0, 10);

            if (!days[date]) {
                days[date] = { credit: 0, debit: 0 };
            }

            if (isCredit(t.transaction_type)) {
                credits += amount;
                days[date].credit += amount;
            } else {
                debits += amount;
                days[date].debit += amount;
            }
        });

        $("totalCredits").textContent = currency(credits);
        $("totalDebits").textContent = currency(debits);
        $("transactionCount").textContent = successful.length;

        const chart = $("cashflowChart");
        chart.replaceChildren();

        const entries = Object.entries(days)
            .sort(([a], [b]) => a.localeCompare(b))
            .slice(-7);

        if (!entries.length) {
            chart.textContent = "No successful transactions yet.";
            return;
        }

        const maximum = Math.max(
            1,
            ...entries.flatMap(([, data]) => [
                data.credit,
                data.debit
            ])
        );

        entries.forEach(([date, data]) => {

            const group = document.createElement("div");
            group.className = "chart-group";

            const bars = document.createElement("div");
            bars.className = "chart-bars";

            const incoming = document.createElement("div");
            incoming.className = "chart-bar chart-credit";
            incoming.style.height =
                (data.credit / maximum * 100) + "%";

            incoming.title =
                date + " Credits: " + currency(data.credit);

            const outgoing = document.createElement("div");
            outgoing.className = "chart-bar chart-debit";
            outgoing.style.height =
                (data.debit / maximum * 100) + "%";

            outgoing.title =
                date + " Debits: " + currency(data.debit);

            bars.append(incoming, outgoing);

            const label = document.createElement("small");
            label.textContent = date.slice(5);

            group.append(bars, label);
            chart.append(group);
        });
    }

    // Transaction search and filtering

    function visibleRecords() {

        const search = $("transactionSearch")
            .value.trim().toLowerCase();

        const filter = $("transactionFilter").value;

        return records.filter(t => {

            const incoming = isCredit(t.transaction_type);

            const matchesType =
                filter === "ALL" ||
                (filter === "CREDIT" && incoming) ||
                (filter === "DEBIT" && !incoming);

            const matchesSearch = [
                t.transaction_id,
                t.transaction_type,
                t.transaction_type.replaceAll("_", " "),
                t.amount,
                t.status,
                t.created_at
            ].some(v =>
                String(v).toLowerCase().includes(search)
            );

            return matchesType && matchesSearch;
        });
    }

    function renderEnhancedHistory() {

        const tbody = $("transactionBody");
        tbody.replaceChildren();

        const rows = visibleRecords();

        if (!rows.length) {
            const cell = tbody.insertRow().insertCell();
            cell.colSpan = 6;
            cell.textContent = "No matching transactions.";
            return;
        }

        rows.forEach(t => {

            const row = tbody.insertRow();
            const incoming = isCredit(t.transaction_type);

            const fields = [
                String(t.created_at).replace("T", " "),
                t.transaction_id,
                t.transaction_type.replaceAll("_", " "),
                (incoming ? "+" : "\u2212") + currency(t.amount),
                currency(t.balance_after),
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
        });
    }

    $("transactionSearch").addEventListener(
        "input",
        renderEnhancedHistory
    );

    $("transactionFilter").addEventListener(
        "change",
        renderEnhancedHistory
    );

    // Preserve existing transaction loading logic

    const originalLoadTransactions = loadTransactions;

    loadTransactions = async function () {
        await originalLoadTransactions();
        updateAnalytics();
        renderEnhancedHistory();
    };

    // Detect completion of the original initial request

    const initialObserver = new MutationObserver(() => {
        initialObserver.disconnect();
        updateAnalytics();
        renderEnhancedHistory();
    });

    initialObserver.observe(
        $("transactionBody"),
        { childList: true }
    );

    if (records.length > 0) {
        initialObserver.disconnect();
        updateAnalytics();
        renderEnhancedHistory();
    }

    // CSV export with spreadsheet formula protection

    function csvCell(value) {

        let text = String(value ?? "");

        if (/^[\s]*[=+\-@]/.test(text)) {
            text = "'" + text;
        }

        return '"' + text.replaceAll('"', '""') + '"';
    }

    $("exportCSV").addEventListener("click", () => {

        const rows = visibleRecords();

        if (!rows.length) {
            toast("No transactions available to export.");
            return;
        }

        const headings = [
            "Date",
            "Transaction ID",
            "Type",
            "Amount INR",
            "Balance INR",
            "Status"
        ];

        const lines = [
            headings.map(csvCell).join(","),
            ...rows.map(t => [
                t.created_at,
                t.transaction_id,
                t.transaction_type,
                t.amount,
                t.balance_after,
                t.status
            ].map(csvCell).join(","))
        ];

        const blob = new Blob(
            ["\uFEFF" + lines.join("\r\n")],
            { type: "text/csv;charset=utf-8" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "novabank-transactions.csv";

        document.body.append(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        toast("Transaction history exported.");
    });

})();
