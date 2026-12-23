USE novabank;

ALTER TABLE users
ADD COLUMN phone_number VARCHAR(20) DEFAULT NULL;

ALTER TABLE transactions
MODIFY COLUMN transaction_type ENUM(
    'DEPOSIT',
    'WITHDRAWAL',
    'TRANSFER_SENT',
    'TRANSFER_RECEIVED',
    'LOAN_REPAYMENT',
    'LIC_PAYMENT',
    'INSURANCE_PAYMENT'
) NOT NULL;

CREATE TABLE IF NOT EXISTS loans (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    loan_type VARCHAR(50) NOT NULL,
    principal DECIMAL(15,2) NOT NULL,
    outstanding DECIMAL(15,2) NOT NULL,
    tenure_months INT NOT NULL,
    status ENUM('PENDING','ACTIVE','CLOSED')
        DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS insurance_policies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    policy_number VARCHAR(50) NOT NULL UNIQUE,
    insurance_type VARCHAR(50) NOT NULL,
    coverage_amount DECIMAL(15,2) NOT NULL,
    premium DECIMAL(15,2) NOT NULL,
    status ENUM('ACTIVE','EXPIRED')
        DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS lic_payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    policy_number VARCHAR(50) NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    transaction_id VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (transaction_id)
        REFERENCES transactions(transaction_id)
);