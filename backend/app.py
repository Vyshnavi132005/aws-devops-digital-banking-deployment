
import os
import uuid
import secrets
from decimal import Decimal, InvalidOperation
from datetime import datetime
from functools import wraps

import mysql.connector
from flask import Flask, request, jsonify, session
from werkzeug.security import generate_password_hash
from werkzeug.security import check_password_hash
from prometheus_flask_exporter import PrometheusMetrics

from email_service import send_email, transaction_email


app = Flask(__name__)
app.secret_key = os.environ["SECRET_KEY"]

app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Strict",
    SESSION_COOKIE_SECURE=os.getenv(
        "COOKIE_SECURE", "false"
    ).lower() == "true"
)

metrics = PrometheusMetrics(app, group_by="endpoint")

transaction_counter = metrics.registry

from prometheus_client import Counter

transactions_total = Counter(
    "banking_transactions_total",
    "Banking transaction attempts",
    ["type", "status"]
)

emails_total = Counter(
    "banking_email_notifications_total",
    "Email notification attempts",
    ["status"]
)

registrations_total = Counter(
    "banking_registrations_total",
    "Registered customer accounts"
)


def get_db():
    return mysql.connector.connect(
        host=os.getenv("MYSQL_HOST", "mysql"),
        user=os.environ["MYSQL_USER"],
        password=os.environ["MYSQL_PASSWORD"],
        database=os.getenv("MYSQL_DATABASE", "novabank"),
        connection_timeout=5
    )


def login_required(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        if "user_id" not in session:
            return jsonify(error="Please login first"), 401
        return func(*args, **kwargs)
    return wrapper


def get_amount(value):
    try:
        amount = Decimal(str(value))
        if not amount.is_finite():
            raise ValueError("Invalid amount")
        if amount <= 0 or amount > Decimal("1000000"):
            raise ValueError("Invalid amount")
        if amount != amount.quantize(Decimal("0.01")):
            raise ValueError("Use at most two decimal places")
        return amount
    except (InvalidOperation, TypeError, ValueError):
        raise ValueError("Enter a valid amount")


def new_transaction_id():
    return "NVB-" + uuid.uuid4().hex.upper()


def notify(user, tx_id, amount, balance, kind):
    status = "FAILED"

    try:
        subject, body = transaction_email(
            user["full_name"],
            user["account_number"],
            amount,
            balance,
            tx_id,
            kind
        )

        status = send_email(
            user["email"], subject, body
        )

        db = get_db()
        cursor = db.cursor()

        try:
            cursor.execute("""
                INSERT INTO email_notifications
                (user_id, transaction_id, recipient_email,
                 notification_type, status)
                VALUES (%s, %s, %s, %s, %s)
            """, (
                user["id"], tx_id, user["email"],
                kind, status
            ))
            db.commit()
        finally:
            cursor.close()
            db.close()

    except Exception:
        app.logger.warning("Notification processing failed")

    emails_total.labels(status=status.lower()).inc()
    return status


@app.get("/api/health")
def health():
    try:
        db = get_db()
        db.close()
        return jsonify(status="healthy")
    except mysql.connector.Error:
        return jsonify(status="unhealthy"), 503


@app.post("/api/register")
def register():
    data = request.get_json(silent=True) or {}

    name = str(data.get("full_name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not name or len(name) > 100:
        return jsonify(error="Enter a valid name"), 400

    if "@" not in email or len(email) > 150:
        return jsonify(error="Enter a valid email"), 400

    if len(password) < 8 or len(password) > 128:
        return jsonify(
            error="Password must contain 8 to 128 characters"
        ), 400

    account = "10" + "".join(
        str(secrets.randbelow(10)) for _ in range(10)
    )

    card = "9999" + "".join(
        str(secrets.randbelow(10)) for _ in range(12)
    )

    expiry = datetime.now().strftime("%m") + "/" + str(
        datetime.now().year + 5
    )

    db = get_db()
    cursor = db.cursor()

    try:
        cursor.execute("""
            INSERT INTO users
            (full_name, email, password_hash, account_number)
            VALUES (%s, %s, %s, %s)
        """, (
            name, email,
            generate_password_hash(password), account
        ))

        user_id = cursor.lastrowid

        cursor.execute("""
            INSERT INTO cards
            (user_id, card_number, card_holder, expiry_date)
            VALUES (%s, %s, %s, %s)
        """, (user_id, card, name, expiry))

        db.commit()
        registrations_total.inc()

    except mysql.connector.IntegrityError:
        db.rollback()
        return jsonify(
            error="Account already exists or retry registration"
        ), 409

    finally:
        cursor.close()
        db.close()

    return jsonify(
        message="Account created successfully",
        account_number=account
    ), 201


@app.post("/api/login")
def login():
    data = request.get_json(silent=True) or {}

    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    db = get_db()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM users WHERE email = %s",
            (email,)
        )
        user = cursor.fetchone()
    finally:
        cursor.close()
        db.close()

    if not user or not check_password_hash(
        user["password_hash"], password
    ):
        return jsonify(error="Invalid email or password"), 401

    session.clear()
    session["user_id"] = user["id"]

    return jsonify(message="Login successful")


@app.post("/api/logout")
def logout():
    session.clear()
    return jsonify(message="Logged out successfully")


@app.get("/api/dashboard")
@login_required
def dashboard():
    db = get_db()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute("""
            SELECT full_name, email, account_number, balance
            FROM users WHERE id = %s
        """, (session["user_id"],))

        user = cursor.fetchone()

        if not user:
            return jsonify(error="Account not found"), 404

        cursor.execute("""
            SELECT card_number, card_holder,
                   expiry_date, card_status
            FROM cards WHERE user_id = %s
        """, (session["user_id"],))

        card = cursor.fetchone()

        user["balance"] = str(user["balance"])

        if card:
            card["card_number"] = (
                "XXXX XXXX XXXX " + card["card_number"][-4:]
            )

        return jsonify(user=user, card=card)

    finally:
        cursor.close()
        db.close()


def save_transaction(cursor, user_id, tx_type,
                     amount, balance, related=None,
                     reference=None):

    tx_id = new_transaction_id()

    cursor.execute("""
        INSERT INTO transactions
        (transaction_id, user_id, transaction_type,
         amount, balance_after, related_account,
         reference_id, description, status)
        VALUES (%s, %s, %s, %s, %s,
                %s, %s, %s, 'SUCCESS')
    """, (
        tx_id, user_id, tx_type,
        amount, balance, related,
        reference, tx_type.replace("_", " ").title()
    ))

    return tx_id


def change_balance(tx_type):
    data = request.get_json(silent=True) or {}

    try:
        amount = get_amount(data.get("amount"))
    except ValueError as error:
        transactions_total.labels(
            type=tx_type, status="failed"
        ).inc()
        return jsonify(error=str(error)), 400

    db = get_db()
    cursor = db.cursor(dictionary=True)

    try:
        db.start_transaction()

        cursor.execute("""
            SELECT * FROM users
            WHERE id = %s FOR UPDATE
        """, (session["user_id"],))

        user = cursor.fetchone()

        if not user:
            raise ValueError("Account not found")

        if tx_type == "DEPOSIT":
            balance = user["balance"] + amount
            kind = "CREDIT"
        else:
            if user["balance"] < amount:
                raise ValueError("Insufficient balance")

            balance = user["balance"] - amount
            kind = "DEBIT"

        cursor.execute("""
            UPDATE users SET balance = %s
            WHERE id = %s
        """, (balance, user["id"]))

        tx_id = save_transaction(
            cursor, user["id"], tx_type,
            amount, balance
        )

        db.commit()

    except ValueError as error:
        db.rollback()
        transactions_total.labels(
            type=tx_type, status="failed"
        ).inc()
        return jsonify(error=str(error)), 400

    except mysql.connector.Error:
        db.rollback()
        transactions_total.labels(
            type=tx_type, status="failed"
        ).inc()
        return jsonify(error="Transaction failed"), 503

    finally:
        cursor.close()
        db.close()

    transactions_total.labels(
        type=tx_type, status="success"
    ).inc()

    email_status = notify(user, tx_id, amount, balance, kind)

    return jsonify(
        message="Transaction successful",
        transaction_id=tx_id,
        balance=str(balance),
        email_status=email_status,
        email_sent=email_status == "SENT"
    )



@app.post("/api/deposit")
@login_required
def deposit():
    return change_balance("DEPOSIT")


@app.post("/api/withdraw")
@login_required
def withdraw():
    return change_balance("WITHDRAWAL")


@app.post("/api/transfer")
@login_required
def transfer():
    data = request.get_json(silent=True) or {}

    recipient_account = str(
        data.get("account_number", "")
    ).strip()

    try:
        amount = get_amount(data.get("amount"))
    except ValueError as error:
        transactions_total.labels(
            type="TRANSFER", status="failed"
        ).inc()
        return jsonify(error=str(error)), 400

    db = get_db()
    cursor = db.cursor(dictionary=True)

    try:
        db.start_transaction()

        cursor.execute("""
            SELECT * FROM users
            WHERE id = %s OR account_number = %s
            ORDER BY id FOR UPDATE
        """, (session["user_id"], recipient_account))

        users = cursor.fetchall()

        sender = next(
            (u for u in users
             if u["id"] == session["user_id"]),
            None
        )

        recipient = next(
            (u for u in users
             if u["account_number"] == recipient_account),
            None
        )

        if not sender or not recipient:
            raise ValueError("Invalid account number")

        if sender["id"] == recipient["id"]:
            raise ValueError("Cannot transfer to own account")

        if sender["balance"] < amount:
            raise ValueError("Insufficient balance")

        sender_balance = sender["balance"] - amount
        recipient_balance = recipient["balance"] + amount

        cursor.execute("""
            UPDATE users SET balance = %s WHERE id = %s
        """, (sender_balance, sender["id"]))

        cursor.execute("""
            UPDATE users SET balance = %s WHERE id = %s
        """, (recipient_balance, recipient["id"]))

        reference = uuid.uuid4().hex

        sent_id = save_transaction(
            cursor, sender["id"], "TRANSFER_SENT",
            amount, sender_balance,
            recipient_account, reference
        )

        received_id = save_transaction(
            cursor, recipient["id"], "TRANSFER_RECEIVED",
            amount, recipient_balance,
            sender["account_number"], reference
        )

        db.commit()

    except ValueError as error:
        db.rollback()
        transactions_total.labels(
            type="TRANSFER", status="failed"
        ).inc()
        return jsonify(error=str(error)), 400

    except mysql.connector.Error:
        db.rollback()
        transactions_total.labels(
            type="TRANSFER", status="failed"
        ).inc()
        return jsonify(error="Transfer failed"), 503

    finally:
        cursor.close()
        db.close()

    transactions_total.labels(
        type="TRANSFER", status="success"
    ).inc()

    email_status = notify(
        sender, sent_id, amount,
        sender_balance, "DEBIT"
    )

    notify(
        recipient, received_id, amount,
        recipient_balance, "CREDIT"
    )

    return jsonify(
        message="Transfer successful",
        transaction_id=sent_id,
        balance=str(sender_balance),
        email_status=email_status,
        email_sent=email_status == "SENT"
    )


@app.get("/api/transactions")
@login_required
def transactions():
    db = get_db()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute("""
            SELECT transaction_id, transaction_type,
                   amount, balance_after, related_account,
                   status, created_at
            FROM transactions
            WHERE user_id = %s
            ORDER BY id DESC LIMIT 100
        """, (session["user_id"],))

        records = cursor.fetchall()

        for record in records:
            record["amount"] = str(record["amount"])
            record["balance_after"] = str(
                record["balance_after"]
            )
            record["created_at"] = (
                record["created_at"].isoformat()
            )

        return jsonify(transactions=records)

    finally:
        cursor.close()
        db.close()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
