
import os
import ssl
import smtplib
from email.message import EmailMessage


def send_email(recipient, subject, body):
    if os.getenv("SMTP_ENABLED", "false").lower() != "true":
        return "PENDING"

    message = EmailMessage()
    message["From"] = os.environ["SMTP_USER"]
    message["To"] = recipient
    message["Subject"] = subject
    message.set_content(body)

    try:
        with smtplib.SMTP(
            os.getenv("SMTP_HOST", "smtp.gmail.com"),
            int(os.getenv("SMTP_PORT", "587")),
            timeout=10
        ) as server:
            server.starttls(context=ssl.create_default_context())
            server.login(
                os.environ["SMTP_USER"],
                os.environ["SMTP_PASSWORD"]
            )
            server.send_message(message)

        return "SENT"

    except (OSError, smtplib.SMTPException):
        return "FAILED"


def transaction_email(name, account, amount, balance,
                      transaction_id, notification_type):
    action = (
        "credited" if notification_type == "CREDIT"
        else "debited"
    )

    subject = f"NovaBank Alert: Amount {action.title()}"

    body = f"""
Dear {name},

Your NovaBank demo account ending in {account[-4:]}
has been {action} successfully.

Amount: INR {amount:,.2f}
Available Balance: INR {balance:,.2f}
Transaction ID: {transaction_id}

Thank you for banking with NovaBank.

This is an automated notification from a simulated
banking application. No real money is involved.
"""
    return subject, body
