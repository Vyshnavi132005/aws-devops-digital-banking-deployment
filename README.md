
<div align="center">

# 🏦 NovaBank

### AWS Cloud & DevOps Automated Digital Banking Deployment

<img src="assets/novabank-banner.png" width="100%" alt="NovaBank Banner">

![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=white)
![DevOps](https://img.shields.io/badge/DevOps-0078D7?style=for-the-badge&logo=infinity&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![Prometheus](https://img.shields.io/badge/Prometheus-E6522C?style=for-the-badge&logo=prometheus&logoColor=white)
![Grafana](https://img.shields.io/badge/Grafana-F46800?style=for-the-badge&logo=grafana&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)
![Bash](https://img.shields.io/badge/Bash-4EAA25?style=for-the-badge&logo=gnubash&logoColor=white)

![CI Pipeline](https://github.com/Vyshnavi132005/aws-devops-digital-banking-deployment/actions/workflows/ci.yml/badge.svg)

**Build • Containerize • Automate • Deploy • Monitor**

</div>

---

## 📖 Project Overview

NovaBank is a cloud-based digital banking simulation developed and deployed using AWS Cloud and DevOps technologies.

The primary objective of this project is to implement an end-to-end DevOps lifecycle by integrating cloud infrastructure, containerization, container orchestration, CI/CD automation, application monitoring, and deployment recovery.

The application is hosted on an AWS EC2 Ubuntu server using Docker and Kubernetes (K3s). GitHub Actions performs continuous integration, while Bash scripting and systemd timers automate continuous deployment.

Prometheus and Grafana are integrated to monitor application health and HTTP request metrics.

> This project is developed for educational and practical learning purposes. It is not a production banking system and does not process real financial transactions.

---

## 📑 Table of Contents

- [Project Objectives](#-project-objectives)
- [Application Features](#-application-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Animated CI/CD Workflow](#-animated-cicd-workflow)
- [Repository Structure](#-repository-structure)
- [Step-by-Step Implementation](#-step-by-step-implementation)
- [Deployment Automation](#-deployment-automation)
- [Monitoring and Observability](#-monitoring-and-observability)
- [Security Implementation](#-security-implementation)
- [Project Screenshots](#-project-screenshots)
- [Skills Gained](#-skills-gained)
- [Future Enhancements](#-future-enhancements)
- [Conclusion](#-conclusion)
- [Author](#-author)

---

## 🎯 Project Objectives

- Deploy a full-stack application on AWS Cloud.
- Configure and manage Linux cloud infrastructure.
- Containerize frontend, backend, and database services.
- Implement Kubernetes-based container orchestration.
- Automate Continuous Integration using GitHub Actions.
- Automate Continuous Deployment using Bash and systemd.
- Implement application health checks and rollback.
- Monitor application performance using Prometheus.
- Visualize application metrics using Grafana.
- Understand the complete Cloud and DevOps lifecycle.

---

## 💳 Application Features

| Feature | Description |
|---|---|
| Customer Registration | Create a new customer account |
| User Authentication | Customer login and logout |
| Banking Dashboard | View account information |
| Deposit | Simulate depositing money |
| Withdrawal | Simulate withdrawing money |
| Fund Transfer | Simulate transferring funds |
| Transaction History | View previous transactions |
| Customer Profile | Manage customer information |
| Loan Services | Access simulated loan services |
| Insurance Services | Access simulated insurance services |
| Health Monitoring | Verify application and database connectivity |
| Application Metrics | Collect metrics for monitoring |

---

## 🛠️ Technology Stack

### ☁️ AWS Cloud Infrastructure

| Technology | Purpose |
|---|---|
| Amazon EC2 | Cloud server hosting |
| EC2 Security Groups | Network access management |
| Ubuntu Linux | Server operating system |

### ⚙️ DevOps Tools

| Tool | Purpose |
|---|---|
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | Continuous Integration |
| Docker | Application containerization |
| Docker Compose | Multi-container application execution |
| Kubernetes (K3s) | Container orchestration |
| kubectl | Kubernetes resource management |
| Bash Scripting | Deployment automation |
| systemd | Automated deployment scheduling |
| Prometheus | Application metrics collection |
| Grafana | Monitoring and visualization |
| Bandit | Python security scanning |

### 💻 Application Technologies

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | User interface styling |
| JavaScript | Frontend functionality |
| Python | Backend programming |
| Flask | REST API development |
| Gunicorn | Python application server |
| Nginx | Web server and reverse proxy |
| MySQL | Database management |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    DEV[Developer] --> GIT[Git and GitHub]
    GIT --> CI[GitHub Actions CI Pipeline]

    CI --> CHECK{CI Successful?}
    CHECK -->|No| STOP[Deployment Skipped]
    CHECK -->|Yes| CD[Automated CD Script]

    subgraph AWS[AWS Cloud - EC2 Ubuntu Server]
        TIMER[systemd Timer] --> CD
        CD --> BUILD[Docker Image Build]
        BUILD --> IMPORT[K3s Container Image Import]

        subgraph K8S[Kubernetes K3s Cluster]
            IMPORT --> FRONTEND[Nginx Frontend]
            IMPORT --> BACKEND[Flask Backend]
            FRONTEND --> BACKEND
            BACKEND --> MYSQL[(MySQL Database)]
            MYSQL --> PVC[Persistent Volume]
            BACKEND --> HEALTH[Health Check]
            BACKEND --> PROM[Prometheus]
            PROM --> GRAFANA[Grafana]
        end
    end

    USER[Application User] --> FRONTEND
    HEALTH --> RESULT{Healthy?}
    RESULT -->|Yes| SUCCESS[Deployment Successful]
    RESULT -->|No| ROLLBACK[Restore Previous Application Images]

    style AWS fill:#fff3e0,stroke:#ff9900,color:#333
    style K8S fill:#e8f0fe,stroke:#326ce5,color:#333
    style CI fill:#dbeafe,stroke:#2088ff,color:#333
    style SUCCESS fill:#dcfce7,stroke:#16a34a,color:#333
    style ROLLBACK fill:#fee2e2,stroke:#dc2626,color:#333
    style PROM fill:#fff0e8,stroke:#e6522c,color:#333
    style GRAFANA fill:#fff3e0,stroke:#f46800,color:#333
```

### Architecture Explanation

1. Application source code is maintained in GitHub.
2. GitHub Actions validates code changes.
3. A systemd timer periodically triggers the deployment script on EC2.
4. The deployment script checks the latest commit and its CI status.
5. Docker builds new application images.
6. Images are imported into the K3s container runtime.
7. Kubernetes updates frontend and backend deployments.
8. Application health checks validate the deployment.
9. Previous application images are restored if deployment validation fails.
10. Prometheus collects application metrics.
11. Grafana visualizes application performance.

---

## 🔄 Animated CI/CD Workflow

<div align="center">

<img src="assets/cicd-workflow.gif" width="100%" alt="NovaBank Animated CI CD Workflow">

### Automated DevOps Deployment Lifecycle

**Code → Commit → Validate → Build → Deploy → Verify → Monitor**

</div>

---

### CI/CD Pipeline Flow

```mermaid
flowchart TD
    A[Developer Updates Code] --> B[Git Commit]
    B --> C[Git Push to GitHub]
    C --> D[GitHub Actions CI]

    D --> E[Install Python Dependencies]
    E --> F[Python Syntax Validation]
    F --> G[JavaScript Syntax Validation]
    G --> H[Bandit Security Scan]

    H --> I{CI Passed?}

    I -->|No| J[Fix Code Issues]
    J --> A

    I -->|Yes| K[EC2 systemd Timer]
    K --> L[Check Latest Commit SHA]
    L --> M{New Validated Commit?}

    M -->|No| N[Skip Deployment]
    M -->|Yes| O[Build Docker Images]

    O --> P[Import Images into K3s]
    P --> Q[Update Kubernetes Deployments]
    Q --> R[Verify Rollout]
    R --> S[Application Health Check]

    S --> T{Application Healthy?}

    T -->|Yes| U[Record Deployed Commit]
    T -->|No| V[Restore Previous Images]

    U --> W[Prometheus Monitoring]
    W --> X[Grafana Dashboards]

    style D fill:#dbeafe,stroke:#2088ff,color:#333
    style O fill:#dbeafe,stroke:#2496ed,color:#333
    style Q fill:#e8f0fe,stroke:#326ce5,color:#333
    style U fill:#dcfce7,stroke:#16a34a,color:#333
    style V fill:#fee2e2,stroke:#dc2626,color:#333
```

---

## 📂 Repository Structure

```text
aws-devops-digital-banking-deployment/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── assets/
│   ├── novabank-banner.png
│   └── cicd-workflow.gif
│
├── backend/
│   ├── app.py
│   ├── email_service.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── script.js
│   ├── dashboard.js
│   ├── style.css
│   ├── home.css
│   ├── dashboard.css
│   ├── nginx.conf
│   └── Dockerfile
│
├── database/
│   ├── init.sql
│   └── migration_v2.sql
│
├── kubernetes/
│   ├── namespace.yaml
│   └── deployment.yaml
│
├── deployment/
│   ├── deploy.sh
│   ├── novabank-cd.service
│   └── novabank-cd.timer
│
├── monitoring/
│   ├── prometheus.yaml
│   └── grafana.yaml
│
├── screenshots/
│   └── Project implementation screenshots
│
├── .env.example
├── .gitignore
├── docker-compose.yml
└── README.md
```

---

## 🚀 Step-by-Step Implementation

### Phase 1: AWS Cloud Infrastructure Setup

#### Step 1: Launch an AWS EC2 Instance

- Created an Amazon EC2 instance.
- Selected Ubuntu Linux as the operating system.
- Configured the instance security group.
- Configured secure access to the cloud server.
- Connected to the instance for application deployment.

#### Step 2: Connect to the EC2 Server

Connected to the Ubuntu server using EC2 Instance Connect or SSH.

```bash
ssh -i your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

#### Step 3: Update and Verify the Linux Server

```bash
sudo apt update
sudo apt upgrade -y
```

Verified the operating system and server resources.

```bash
lsb_release -a
hostname
free -h
df -h
```

---

### Phase 2: Git and GitHub Integration

#### Step 4: Configure Git

Installed Git on the Ubuntu server.

```bash
sudo apt install git -y
git --version
```

#### Step 5: Clone the Project Repository

```bash
git clone https://github.com/Vyshnavi132005/aws-devops-digital-banking-deployment.git
```

```bash
cd aws-devops-digital-banking-deployment
```

Verified the repository files.

```bash
ls -la
git status
git remote -v
```

---

### Phase 3: Docker Containerization

#### Step 6: Install Docker

Installed Docker and the Docker Compose plugin using the official Docker installation procedure for Ubuntu.

Verified the Docker installation.

```bash
docker --version
docker compose version
sudo systemctl status docker
```

Configured Docker user permissions.

```bash
sudo usermod -aG docker $USER
```

Logged out and connected again to apply the group permissions.

#### Step 7: Containerize Application Components

Created Dockerfiles for the frontend and backend.

The application consists of three main services:

- Frontend: Nginx
- Backend: Python Flask and Gunicorn
- Database: MySQL

```mermaid
flowchart LR
    USER[User] --> NGINX[Nginx Container]
    NGINX --> FLASK[Flask Container]
    FLASK --> MYSQL[(MySQL Container)]
    MYSQL --> VOLUME[Persistent Docker Volume]

    style NGINX fill:#dcfce7,stroke:#009639,color:#333
    style FLASK fill:#dbeafe,stroke:#3776ab,color:#333
    style MYSQL fill:#e0f2fe,stroke:#4479a1,color:#333
```

#### Step 8: Configure Environment Variables

Created an environment configuration file.

```bash
cp .env.example .env
nano .env
```

Configured the required environment variables:

```env
MYSQL_DATABASE=novabank
MYSQL_USER=novabank_user
MYSQL_PASSWORD=your_secure_password
MYSQL_ROOT_PASSWORD=your_secure_root_password
SECRET_KEY=your_secure_random_secret
SMTP_ENABLED=false
```

Actual passwords and credentials are not committed to GitHub.

#### Step 9: Build and Run Docker Containers

```bash
docker compose up -d --build
```

Verified the running containers.

```bash
docker compose ps
docker ps
docker images
```

Checked application logs.

```bash
docker compose logs --tail=100
```

Verified application health locally.

```bash
curl http://127.0.0.1:8080/api/health
```

---

### Phase 4: Kubernetes Deployment

#### Step 10: Install Kubernetes (K3s)

Installed K3s, a lightweight Kubernetes distribution suitable for a single-node EC2 environment.

Verified the cluster.

```bash
sudo k3s kubectl get nodes
```

Configured kubectl access for the deployment user.

```bash
mkdir -p ~/.kube
sudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/config
sudo chown "$USER":"$USER" ~/.kube/config
chmod 600 ~/.kube/config
```

```bash
export KUBECONFIG=$HOME/.kube/config
kubectl get nodes
```

#### Step 11: Create Kubernetes Resources

Created a dedicated namespace for NovaBank.

```bash
kubectl apply -f kubernetes/namespace.yaml
```

```bash
kubectl get namespaces
```

Configured Kubernetes Secrets for application credentials.

After securely configuring the required environment variables, created the secret.

```bash
kubectl create secret generic novabank-secret \
  --from-env-file=.env \
  -n novabank
```

Built the application images using the names expected by the Kubernetes manifests and imported them into the K3s container runtime.

Also imported the MySQL 8.4 image before deploying, because the manifests use local images.

Applied the Kubernetes deployment configuration.

```bash
kubectl apply -f kubernetes/deployment.yaml
```

Initialized the Kubernetes MySQL database using `database/init.sql` on the fresh database.

The Docker Compose database initialization does not automatically initialize the separate Kubernetes database.

The migration file is intended for an existing older database schema and should not be applied again to a fresh schema that already includes those changes.

#### Step 12: Verify Kubernetes Resources

```bash
kubectl get pods -n novabank
kubectl get deployments -n novabank
kubectl get services -n novabank
kubectl get pvc -n novabank
```

Checked backend logs.

```bash
kubectl logs deployment/backend -n novabank
```

Verified frontend and backend rollout status.

```bash
kubectl rollout status deployment/frontend -n novabank
kubectl rollout status deployment/backend -n novabank
```

---

### Phase 5: Continuous Integration

#### Step 13: Configure GitHub Actions

Created the CI workflow inside:

```text
.github/workflows/ci.yml
```

The CI pipeline is triggered by:

- Push events to the main branch.
- Pull requests targeting the main branch.
- Manual workflow execution.

The workflow performs:

1. Repository checkout.
2. Python environment setup.
3. Backend dependency installation.
4. Python syntax validation.
5. Node.js environment setup.
6. JavaScript syntax validation.
7. Bandit security scanning.

```mermaid
flowchart LR
    A[Git Push] --> B[GitHub Actions]
    B --> C[Python Validation]
    C --> D[JavaScript Validation]
    D --> E[Bandit Scan]
    E --> F{Result}
    F -->|Pass| G[CI Successful]
    F -->|Fail| H[Fix Issues]

    style G fill:#dcfce7,stroke:#16a34a,color:#333
    style H fill:#fee2e2,stroke:#dc2626,color:#333
```

The CI workflow validates code and performs static security checks. It does not directly deploy the application to EC2.

---

### Phase 6: Continuous Deployment Automation

#### Step 14: Develop the Automated Deployment Script

Created a Bash deployment script.

```text
deployment/deploy.sh
```

The script performs the following operations:

- Prevents concurrent deployment executions.
- Fetches the latest commit from GitHub.
- Checks whether the commit is already deployed.
- Verifies the GitHub Actions CI result for the commit.
- Checks for uncommitted local changes.
- Updates the local repository.
- Builds frontend and backend Docker images.
- Tags images using the Git commit SHA.
- Imports images into the K3s container runtime.
- Updates Kubernetes deployments.
- Verifies rollout status.
- Performs application health checks.
- Restores previous application images if validation fails.
- Records the successfully deployed commit.

#### Step 15: Configure systemd Service and Timer

Created the following automation files:

```text
deployment/novabank-cd.service
deployment/novabank-cd.timer
```

Installed the deployment script.

```bash
mkdir -p ~/novabank-cd

cp deployment/deploy.sh ~/novabank-cd/deploy.sh

chmod +x ~/novabank-cd/deploy.sh
```

Installed the systemd service and timer.

```bash
sudo cp deployment/novabank-cd.service /etc/systemd/system/
sudo cp deployment/novabank-cd.timer /etc/systemd/system/
```

Reloaded systemd.

```bash
sudo systemctl daemon-reload
```

Enabled and started the timer.

```bash
sudo systemctl enable --now novabank-cd.timer
```

Verified the timer.

```bash
systemctl status novabank-cd.timer
```

```bash
systemctl list-timers --all
```

Viewed deployment logs.

```bash
sudo journalctl -u novabank-cd.service -n 100 --no-pager
```

The deployment timer is configured to:

- Start approximately 60 seconds after boot.
- Run again approximately 120 seconds after the previous service execution finishes.
- Skip deployment when no new validated commit is available.

The EC2 deployment user requires appropriate Docker, Kubernetes, and restricted non-interactive K3s image import permissions.

#### Step 16: Verify Automated Deployment

Updated the application source code and pushed changes to GitHub.

```bash
git add .
git commit -m "Update NovaBank application"
git push origin main
```

After successful CI validation, the EC2 deployment automation detects the new commit and updates the Kubernetes application.

This eliminates the need to manually execute the complete deployment process after every validated application change.

---

### Phase 7: Monitoring and Observability

#### Step 17: Deploy Prometheus

Configured Prometheus to collect application metrics from the Flask backend.

```bash
kubectl apply -f monitoring/prometheus.yaml
```

Verified the monitoring resources.

```bash
kubectl get pods -n novabank
kubectl get services -n novabank
```

Prometheus collects metrics from the backend `/metrics` endpoint at configured intervals.

#### Step 18: Deploy Grafana

```bash
kubectl apply -f monitoring/grafana.yaml
```

Configured Prometheus as the Grafana data source.

```text
http://prometheus:9090
```

Created dashboards to visualize:

- Application availability.
- HTTP request rate.
- Application metrics.
- Backend monitoring information.

---

### Phase 8: Application Verification

#### Step 19: Access the Application

Used Kubernetes service port forwarding for application verification.

```bash
kubectl port-forward -n novabank svc/frontend 8080:80
```

When accessing the application from a local computer, an SSH tunnel can be used to securely forward the EC2 port.

#### Step 20: Verify Application Functionality

Verified the following application features:

- Customer registration.
- Customer login.
- Banking dashboard.
- Deposit transactions.
- Withdrawal transactions.
- Database connectivity.
- Application health.
- Monitoring dashboards.
- Automated deployment status.

---

## ⚡ Deployment Automation

NovaBank implements a pull-based Continuous Deployment mechanism.

Unlike a deployment pipeline that requires GitHub Actions to directly connect to the cloud server, NovaBank uses a scheduled deployment process running inside EC2.

| Automation Feature | Implementation |
|---|---|
| Source Code Management | GitHub |
| Continuous Integration | GitHub Actions |
| Deployment Trigger | systemd Timer |
| Deployment Logic | Bash Script |
| Image Versioning | Git Commit SHA |
| Image Building | Docker |
| Image Storage | Local K3s Container Runtime |
| Container Orchestration | Kubernetes |
| Deployment Verification | Kubernetes Rollout Status |
| Health Validation | Application Health Endpoint |
| Failure Recovery | Restore Previous Application Images |

### Deployment Decision Workflow

```mermaid
flowchart TD
    A[systemd Timer Trigger] --> B[Fetch Latest Git Commit]
    B --> C{Already Deployed?}

    C -->|Yes| D[Skip Deployment]
    C -->|No| E{CI Successful?}

    E -->|No| F[Wait for Validated Commit]
    E -->|Yes| G[Build New Images]

    G --> H[Update Kubernetes]
    H --> I[Verify Rollout and Health]

    I --> J{Healthy?}
    J -->|Yes| K[Save Deployed Commit SHA]
    J -->|No| L[Restore Previous Images]

    style K fill:#dcfce7,stroke:#16a34a,color:#333
    style L fill:#fee2e2,stroke:#dc2626,color:#333
```

---

## 📊 Monitoring and Observability

Monitoring is an essential part of the DevOps lifecycle.

NovaBank integrates Prometheus and Grafana to monitor application availability and performance.

```mermaid
flowchart LR
    A[Customer Requests] --> B[Nginx Frontend]
    B --> C[Flask Backend]
    C --> D[(MySQL)]
    C --> E[Metrics Endpoint]
    E --> F[Prometheus]
    F --> G[Grafana]
    G --> H[Monitoring Dashboards]

    style F fill:#fff0e8,stroke:#e6522c,color:#333
    style G fill:#fff3e0,stroke:#f46800,color:#333
```

### Prometheus

- Collects application metrics.
- Scrapes the backend metrics endpoint.
- Monitors application targets.
- Supports time-series metrics queries.

### Grafana

- Connects to Prometheus as a data source.
- Visualizes application availability.
- Displays HTTP request rates.
- Provides graphical monitoring dashboards.

### Monitoring Benefits

- Improved application visibility.
- Easier application troubleshooting.
- Application health verification.
- Performance analysis.
- Understanding of DevOps observability practices.

---

## 🔐 Security Implementation

The project incorporates the following security practices:

- AWS Security Groups for network access control.
- SSH-based server access.
- Environment variables for sensitive credentials.
- Kubernetes Secrets for application configuration.
- Git ignore rules to exclude sensitive environment files.
- Bandit static security scanning.
- Non-root backend container execution.
- Nginx reverse proxy configuration.
- Internal Kubernetes ClusterIP services.
- Application health checks.
- Deployment validation before recording success.

This is a learning environment. Additional production security controls, HTTPS, secret encryption, comprehensive security testing, and database backup strategies would be required for a real banking application.

---

## 📸 Project Screenshots

### Phase 1: AWS Infrastructure

<details>
<summary><b>1. AWS EC2 Instance</b></summary>

<br>

Created the AWS EC2 instance for hosting the NovaBank application.

<img src="screenshots/ec2-instance.png" width="100%" alt="AWS EC2 Instance">

</details>

<details>
<summary><b>2. EC2 Instance Connection</b></summary>

<br>

Connected to the Ubuntu cloud server.

<img src="screenshots/ec2-instance-connect.png" width="100%" alt="EC2 Connection">

</details>

<details>
<summary><b>3. Ubuntu Server Verification</b></summary>

<br>

Verified the Ubuntu operating system.

<img src="screenshots/ubuntu-version.png" width="100%" alt="Ubuntu Version">

</details>

---

### Phase 2: Git and GitHub

<details>
<summary><b>4. GitHub Repository</b></summary>

<br>

Created and maintained the NovaBank source code repository.

<img src="screenshots/github-repository.png" width="100%" alt="GitHub Repository">

</details>

<details>
<summary><b>5. Repository Cloning</b></summary>

<br>

Cloned the project repository into the AWS EC2 server.

<img src="screenshots/repository-cloned.png" width="100%" alt="Repository Cloning">

</details>

---

### Phase 3: Docker Containerization

<details>
<summary><b>6. Docker Installation</b></summary>

<br>

Installed Docker on the Ubuntu server.

<img src="screenshots/docker-installation.png" width="100%" alt="Docker Installation">

</details>

<details>
<summary><b>7. Docker Verification</b></summary>

<br>

Verified Docker installation and configuration.

<img src="screenshots/docker-verification.png" width="100%" alt="Docker Verification">

</details>

<details>
<summary><b>8. Docker Image Build</b></summary>

<br>

Built Docker images for the application components.

<img src="screenshots/docker-image-build.png" width="100%" alt="Docker Image Build">

</details>

<details>
<summary><b>9. Running Docker Containers</b></summary>

<br>

Verified the running application containers.

<img src="screenshots/docker-containers.png" width="100%" alt="Docker Containers">

</details>

---

### Phase 4: CI/CD Automation

<details>
<summary><b>10. GitHub Actions CI Success</b></summary>

<br>

Verified successful execution of the Continuous Integration pipeline.

<img src="screenshots/github-actions-success.png" width="100%" alt="GitHub Actions Success">

</details>

<details>
<summary><b>11. Automated CD Timer</b></summary>

<br>

Configured the systemd timer for automated deployment.

<img src="screenshots/automated-cd-timer.png" width="100%" alt="Automated CD Timer">

</details>

<details>
<summary><b>12. Successful Automatic Deployment</b></summary>

<br>

Verified successful execution of the automated deployment process.

<img src="screenshots/automatic-cd-success.png" width="100%" alt="Automatic CD Success">

</details>

---

### Phase 5: Kubernetes Monitoring and Observability

<details>
<summary><b>13. Kubernetes Monitoring Pods</b></summary>

<br>

Verified the Kubernetes monitoring workloads.

<img src="screenshots/kubernetes-monitoring-pods.png" width="100%" alt="Kubernetes Monitoring Pods">

</details>

<details>
<summary><b>14. Prometheus Monitoring Targets</b></summary>

<br>

Verified Prometheus metrics collection targets.

<img src="screenshots/prometheus-targets.png" width="100%" alt="Prometheus Targets">

</details>

<details>
<summary><b>15. Prometheus Web Dashboard</b></summary>

<br>

Accessed the Prometheus monitoring interface.

<img src="screenshots/prometheus-web-dashboard.png" width="100%" alt="Prometheus Web Dashboard">

</details>

<details>
<summary><b>16. Grafana Prometheus Data Source</b></summary>

<br>

Integrated Prometheus with Grafana.

<img src="screenshots/grafana-prometheus-datasource.png" width="100%" alt="Grafana Prometheus Data Source">

</details>

<details>
<summary><b>17. Grafana Application Status</b></summary>

<br>

Visualized application availability using Grafana.

<img src="screenshots/grafana-application-status.png" width="100%" alt="Grafana Application Status">

</details>

<details>
<summary><b>18. Grafana HTTP Request Rate</b></summary>

<br>

Monitored application HTTP request metrics.

<img src="screenshots/grafana-http-request-rate.png" width="100%" alt="Grafana HTTP Request Rate">

</details>

---

### Phase 6: NovaBank Application

<details>
<summary><b>19. NovaBank Login Page</b></summary>

<br>

<img src="screenshots/novabank-login.png" width="100%" alt="NovaBank Login">

</details>

<details>
<summary><b>20. Customer Registration</b></summary>

<br>

<img src="screenshots/customer-registration.png" width="100%" alt="Customer Registration">

</details>

<details open>
<summary><b>21. NovaBank Banking Dashboard</b></summary>

<br>

<img src="screenshots/banking-dashboard.png" width="100%" alt="NovaBank Banking Dashboard">

</details>

<details>
<summary><b>22. Deposit Transaction</b></summary>

<br>

<img src="screenshots/deposit-transaction.png" width="100%" alt="Deposit Transaction">

</details>

<details>
<summary><b>23. Withdrawal Transaction</b></summary>

<br>

<img src="screenshots/withdrawal-transaction.png" width="100%" alt="Withdrawal Transaction">

</details>

---

## 🧠 Skills Gained

### AWS Cloud

- EC2 instance provisioning.
- Cloud server management.
- Network security configuration.
- Cloud application deployment.

### Linux Administration

- Ubuntu server configuration.
- Package management.
- File permissions.
- Process and service management.
- systemd services and timers.
- Linux troubleshooting.

### DevOps

- Git and GitHub version control.
- Docker containerization.
- Docker Compose.
- Kubernetes orchestration.
- GitHub Actions CI pipelines.
- Bash deployment automation.
- Continuous Deployment.
- Container image versioning.
- Application health validation.
- Deployment failure recovery.

### Monitoring and Observability

- Prometheus configuration.
- Application metrics collection.
- Grafana data source integration.
- Monitoring dashboard creation.
- Application availability monitoring.
- HTTP request rate visualization.

### Application Deployment

- Frontend and backend integration.
- Nginx reverse proxy.
- Flask application hosting.
- MySQL database integration.
- Persistent storage.
- Environment configuration.
- Kubernetes Secrets.

---

## 🏆 Project Outcomes

- Implemented an AWS-hosted digital banking application.
- Containerized frontend, backend, and database services.
- Deployed application workloads using Kubernetes.
- Implemented automated CI validation using GitHub Actions.
- Configured pull-based Continuous Deployment.
- Integrated commit-based Docker image versioning.
- Implemented deployment health verification.
- Configured application image rollback.
- Integrated Prometheus and Grafana monitoring.
- Verified core digital banking application features.
- Documented the end-to-end Cloud and DevOps implementation.

---

## 🔮 Future Enhancements

- Infrastructure provisioning using Terraform.
- Configuration management using Ansible.
- Amazon ECR integration for container images.
- Amazon EKS for managed Kubernetes.
- Amazon RDS for managed database services.
- AWS Application Load Balancer.
- HTTPS using AWS Certificate Manager.
- AWS Secrets Manager integration.
- Argo CD for GitOps-based deployment.
- Trivy container vulnerability scanning.
- Centralized logging using EFK.
- Alertmanager and PagerDuty integration.
- Horizontal Pod Autoscaling.
- Automated database backups.
- Comprehensive application testing.

These are potential future improvements and are not presented as completed implementations.

---

## 🎯 Conclusion

This project provided hands-on experience in building, deploying, automating, securing, and monitoring an AWS Cloud and DevOps-based digital banking application.

Throughout this project, I worked with AWS EC2, Linux, Git, GitHub, Docker, Docker Compose, Kubernetes (K3s), GitHub Actions, Bash scripting, systemd, Prometheus, Grafana, Nginx, Python Flask, and MySQL.

I implemented an end-to-end DevOps workflow that integrates source code management, containerization, Continuous Integration, automated Continuous Deployment, application health checks, deployment recovery, and continuous monitoring.

This project strengthened my practical understanding of:

- AWS Cloud infrastructure.
- Linux server administration.
- DevOps tools and methodologies.
- CI/CD pipeline automation.
- Container orchestration.
- Application deployment and troubleshooting.
- Monitoring and observability.
- Application reliability and deployment recovery.

The NovaBank project helped me understand how AWS Cloud and DevOps technologies work together to automate application delivery, improve operational efficiency, and maintain application reliability.

---

## 👩‍💻 Author

<div align="center">

### SRIKAKULAM VYSHNAVI

**AWS Cloud & DevOps Enthusiast**

B.Tech – Computer Science and Engineering

Passionate about Cloud Computing, DevOps, Infrastructure Automation, Kubernetes, CI/CD, and Observability.

[![GitHub](https://img.shields.io/badge/GitHub-Vyshnavi132005-181717?style=for-the-badge&logo=github)](https://github.com/Vyshnavi132005)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/vyshnavi-srikakulam/)

---

### ⭐ If you find this project useful, consider giving this repository a star!

**Learn • Build • Automate • Deploy • Monitor**

Made with dedication to AWS Cloud & DevOps.

</div>
