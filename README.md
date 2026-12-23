\# 🏦 NovaBank — Digital Banking Application



<div align="center">



<img src="assets/novabank-banner.png" width="100%" alt="NovaBank Banner"/>



\### AWS \& DevOps — End-to-End Digital Banking Application Deployment



\*\*Smart Banking. Simplified.\*\*



!\[AWS](https://img.shields.io/badge/AWS-EC2-FF9900?style=for-the-badge\&logo=amazonwebservices\&logoColor=white)

!\[Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge\&logo=docker\&logoColor=white)

!\[Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge\&logo=kubernetes\&logoColor=white)

!\[GitHub Actions](https://img.shields.io/badge/GitHub\_Actions-2088FF?style=for-the-badge\&logo=githubactions\&logoColor=white)

!\[Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge\&logo=python\&logoColor=white)

!\[MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge\&logo=mysql\&logoColor=white)

!\[Prometheus](https://img.shields.io/badge/Prometheus-E6522C?style=for-the-badge\&logo=prometheus\&logoColor=white)

!\[Grafana](https://img.shields.io/badge/Grafana-F46800?style=for-the-badge\&logo=grafana\&logoColor=white)



\[!\[NovaBank CI](https://github.com/Vyshnavi132005/aws-devops-digital-banking-deployment/actions/workflows/ci.yml/badge.svg)](https://github.com/Vyshnavi132005/aws-devops-digital-banking-deployment/actions)



!\[Project Status](https://img.shields.io/badge/Project-Completed-success)

!\[Deployment](https://img.shields.io/badge/Deployment-Automated-blue)

!\[Environment](https://img.shields.io/badge/Environment-AWS-orange)



\[Overview](#-project-overview) •

\[Architecture](#-system-architecture) •

\[CI/CD](#-automated-cicd-pipeline) •

\[Monitoring](#-monitoring-and-observability) •

\[Screenshots](#-project-showcase)



</div>



\---



\## 📖 Project Overview



\*\*NovaBank\*\* is a full-stack digital banking simulation designed and deployed using AWS Cloud and DevOps technologies.



The project demonstrates the complete application deployment lifecycle, from source code management and containerization to Kubernetes orchestration, automated continuous deployment, security scanning and application observability.



The application was initially deployed using Docker Compose and later migrated to a Kubernetes cluster running on AWS EC2.



A pull-based continuous deployment pipeline automatically detects validated GitHub commits, builds Docker images and performs Kubernetes rolling updates.



> This project focuses on practical AWS Cloud Engineering, DevOps automation, Linux administration, container orchestration and monitoring.



\---



\## ✨ Project Highlights



| Component | Implementation |

|---|---|

| Cloud Infrastructure | AWS EC2 |

| Application | Full-stack digital banking simulation |

| Containerization | Docker and Docker Compose |

| Orchestration | Single-node Kubernetes using K3s |

| CI Pipeline | GitHub Actions |

| CD Pipeline | Automated Bash script and systemd timer |

| Security Scanning | Bandit |

| Database | MySQL with persistent storage |

| Monitoring | Prometheus and Grafana |

| Notifications | Gmail SMTP |

| Application Access | Private SSH tunneling |

| Deployment Strategy | Rolling updates with rollback logic |



\---



\## 💳 Banking Application Features



\### Customer Management



\- Customer registration and authentication

\- Unique bank account generation

\- Virtual debit cards

\- Customer profile management

\- Password hashing and protected account access



\### Banking Operations



\- Account balance management

\- Deposit and withdrawal transactions

\- Customer-to-customer fund transfers

\- Transaction history

\- Digital transaction receipts

\- Transaction filtering and CSV export



\### Additional Banking Modules



\- Loan applications and repayment

\- LIC premium payments

\- Insurance payments

\- Credit and debit email notifications

\- Interactive dashboard

\- Dark mode



All banking operations are simulated for educational purposes.



\---



\## 🛠️ Technology Stack



<div align="center">



<img src="https://skillicons.dev/icons?i=aws,linux,ubuntu,docker,kubernetes,github,githubactions,git\&perline=8" alt="Cloud and DevOps Tools"/>



<br/>



<img src="https://skillicons.dev/icons?i=python,flask,mysql,nginx,html,css,js,bash,prometheus,grafana\&perline=10" alt="Application and Monitoring Tools"/>



</div>



| Layer | Technologies |

|---|---|

| Cloud | Amazon Web Services — EC2 |

| Operating System | Ubuntu Linux |

| Frontend | HTML, CSS, JavaScript |

| Backend | Python, Flask, Gunicorn |

| Database | MySQL |

| Web Server | Nginx |

| Containers | Docker, Docker Compose |

| Orchestration | Kubernetes, K3s |

| Version Control | Git, GitHub |

| CI/CD | GitHub Actions, Bash, systemd |

| Security | Bandit, Kubernetes Secrets |

| Observability | Prometheus, Grafana |

| Email Service | Gmail SMTP |



\---



\## 🏗️ System Architecture



```mermaid

flowchart TD

&#x20;   U\["Customer Browser"] --> SSH\["Secure SSH Tunnel"]



&#x20;   subgraph AWS\["AWS Cloud - EC2 Ubuntu"]

&#x20;       SSH --> FE



&#x20;       subgraph K3S\["Kubernetes K3s Cluster"]

&#x20;           FE\["Nginx Frontend"]

&#x20;           BE\["Python Flask Backend"]

&#x20;           DB\[("MySQL Database")]

&#x20;           PVC\[("Persistent Volume")]

&#x20;           PROM\["Prometheus"]

&#x20;           GRAF\["Grafana"]

&#x20;           SEC\["Kubernetes Secrets"]



&#x20;           FE --> BE

&#x20;           BE --> DB

&#x20;           DB --> PVC

&#x20;           SEC --> BE

&#x20;           SEC --> DB

&#x20;           PROM -->|Scrape Metrics| BE

&#x20;           GRAF -->|Query Metrics| PROM

&#x20;       end

&#x20;   end



&#x20;   BE --> SMTP\["Gmail SMTP"]

&#x20;   SMTP --> EMAIL\["Transaction Email Notifications"]



&#x20;   classDef cloud fill:#FF9900,color:#111827,stroke:#FF9900

&#x20;   classDef app fill:#2563EB,color:#FFFFFF,stroke:#1D4ED8

&#x20;   classDef database fill:#047857,color:#FFFFFF,stroke:#065F46

&#x20;   classDef monitor fill:#C2410C,color:#FFFFFF,stroke:#9A3412



&#x20;   class SSH cloud

&#x20;   class FE,BE app

&#x20;   class DB,PVC database

&#x20;   class PROM,GRAF monitor

```



\### Architecture Explanation



\- AWS EC2 hosts the Ubuntu server and Kubernetes cluster.

\- Nginx serves the frontend and forwards API requests to Flask.

\- Flask handles banking operations and database communication.

\- MySQL stores customer accounts and transaction records.

\- Persistent Volume Claims maintain database storage.

\- Kubernetes Secrets provide application credentials.

\- Prometheus collects backend application metrics.

\- Grafana visualizes application availability and request activity.

\- SSH tunneling provides private access to application and monitoring services.



\---



\## 🔄 Automated CI/CD Pipeline



<div align="center">



<img src="assets/cicd-workflow.gif" width="100%" alt="Animated NovaBank CI/CD Workflow"/>



</div>



The NovaBank CI/CD pipeline automates application validation, container image creation and Kubernetes deployment.



\### CI/CD Workflow



```mermaid

flowchart TD

&#x20;   A\["Developer Pushes Code"] --> B\["GitHub Repository"]

&#x20;   B --> C\["GitHub Actions CI"]

&#x20;   C --> D\["Python and JavaScript Validation"]

&#x20;   D --> E\["Bandit Security Scan"]

&#x20;   E --> F{"CI Successful?"}



&#x20;   F -->|No| G\["Deployment Blocked"]

&#x20;   F -->|Yes| H\["EC2 systemd Timer"]



&#x20;   H --> I\["Fetch Latest Validated Commit"]

&#x20;   I --> J\["Build Docker Images"]

&#x20;   J --> K\["Tag Images with Commit SHA"]

&#x20;   K --> L\["Import Images into K3s"]

&#x20;   L --> M\["Kubernetes Rolling Update"]

&#x20;   M --> N{"Health Check Passed?"}



&#x20;   N -->|Yes| O\["Deployment Successful"]

&#x20;   N -->|No| P\["Restore Previous Images"]



&#x20;   classDef success fill:#059669,color:#FFFFFF,stroke:#047857

&#x20;   classDef failure fill:#DC2626,color:#FFFFFF,stroke:#B91C1C

&#x20;   classDef process fill:#2563EB,color:#FFFFFF,stroke:#1D4ED8



&#x20;   class O success

&#x20;   class G,P failure

&#x20;   class C,H,J,L,M process

```



\### Continuous Integration — GitHub Actions



The CI workflow performs:



\- Repository checkout

\- Python environment setup

\- Backend dependency installation

\- Python syntax validation

\- JavaScript syntax validation

\- Bandit static security scanning

\- Workflow success or failure reporting



\### Continuous Deployment — Bash and systemd



The EC2 deployment automation performs:



1\. Automatically checks GitHub approximately every two minutes.

2\. Detects new commits on the main branch.

3\. Verifies successful GitHub Actions CI results.

4\. Builds frontend and backend Docker images.

5\. Tags images using the Git commit SHA.

6\. Imports images directly into the K3s container runtime.

7\. Performs Kubernetes rolling updates.

8\. Verifies application health.

9\. Restores previous application images if deployment verification fails.

10\. Records the successfully deployed commit.



\### Deployment Highlights



\- Pull-based continuous deployment

\- Automated GitHub update detection

\- CI-based deployment approval

\- Commit-based image versioning

\- Kubernetes rolling updates

\- Application health verification

\- Automated image rollback logic

\- No external container registry required



\---



\## ☁️ AWS Cloud Implementation



AWS EC2 provides the infrastructure for application hosting, container orchestration and deployment automation.



\### Implementation



\- Provisioned an Ubuntu EC2 instance.

\- Configured SSH connectivity and security group rules.

\- Installed Docker and Docker Compose.

\- Configured the K3s Kubernetes cluster.

\- Deployed application and database components.

\- Configured persistent storage.

\- Implemented automated CI/CD.

\- Deployed Prometheus and Grafana.

\- Accessed services through private SSH tunnels.



\---



\## 🐳 Docker and Docker Compose



The application was initially containerized using Docker Compose.



| Container | Responsibility |

|---|---|

| Frontend | Nginx web server and static application files |

| Backend | Flask APIs and banking business logic |

| MySQL | Customer accounts and transaction storage |



\### Docker Implementation



\- Custom frontend Dockerfile

\- Custom backend Dockerfile

\- Multi-container application deployment

\- Docker networking

\- Persistent database volumes

\- Environment-based configuration

\- Container health checks

\- Commit-based image tagging during CD



\---



\## ☸️ Kubernetes Orchestration



The containerized application was migrated to a single-node K3s Kubernetes cluster.



\### Kubernetes Resources



| Resource | Purpose |

|---|---|

| Namespace | NovaBank resource isolation |

| Deployments | Application and monitoring workloads |

| ClusterIP Services | Internal service communication |

| ConfigMaps | Non-sensitive configuration |

| Secrets | Application and database credentials |

| Persistent Volume Claims | MySQL and Grafana storage |

| Readiness Probes | Application readiness verification |

| Resource Requests and Limits | Workload resource management |



\### Deployed Components



```text

novabank namespace

│

├── Frontend

├── Backend

├── MySQL

├── Prometheus

└── Grafana

```



All five components were deployed and observed running successfully.



\---



\## 📊 Monitoring and Observability



\### Prometheus



Prometheus collects application metrics from the Flask backend.



Monitoring includes:



\- Backend availability

\- HTTP request metrics

\- Application transaction metrics

\- Prometheus target health

\- Periodic application metric collection



\### Grafana



Grafana integrates with Prometheus to visualize application metrics.



Configured dashboards include:



| Dashboard | Purpose |

|---|---|

| Application Status | Monitor backend availability |

| HTTP Request Rate | Visualize application request activity |



\### Monitoring Architecture



```mermaid

flowchart LR

&#x20;   A\["Flask Application"] --> B\["Metrics Endpoint"]

&#x20;   B --> C\["Prometheus"]

&#x20;   C --> D\["Grafana"]

&#x20;   D --> E\["Monitoring Dashboards"]



&#x20;   classDef monitoring fill:#EA580C,color:#FFFFFF,stroke:#C2410C

&#x20;   class C,D monitoring

```



\---



\## 🔐 Security Implementation



The project incorporates foundational application and infrastructure security practices.



\- Password hashing

\- Authenticated banking routes

\- Environment-based credential management

\- Kubernetes Secrets

\- Bandit static security scanning

\- Restricted SSH connectivity

\- Private application endpoints

\- Private monitoring endpoints

\- Database transaction consistency

\- Sensitive files excluded using `.gitignore`

\- Deployment blocked when CI validation fails



> This is an educational implementation and is not intended to meet production banking security or compliance requirements.



\---



\## 📸 Project Showcase



\### 🏦 NovaBank Application



<table>

<tr>

<td align="center" width="50%">

<b>Application Landing Page</b><br/>

<img src="screenshots/novabank-login.png" width="100%"/>

</td>

<td align="center" width="50%">

<b>Customer Registration</b><br/>

<img src="screenshots/customer-registration.png" width="100%"/>

</td>

</tr>

</table>



\### 💳 Digital Banking Dashboard



<div align="center">



<img src="screenshots/banking-dashboard.png" width="100%" alt="NovaBank Dashboard"/>



</div>



\### 💰 Banking Transactions



<table>

<tr>

<td align="center" width="50%">

<b>Deposit Transaction</b><br/>

<img src="screenshots/deposit-transaction.png" width="100%"/>

</td>

<td align="center" width="50%">

<b>Withdrawal Transaction</b><br/>

<img src="screenshots/withdrawal-transaction.png" width="100%"/>

</td>

</tr>

</table>



\### ☁️ AWS Infrastructure and Docker



<table>

<tr>

<td align="center" width="50%">

<b>AWS EC2 Instance</b><br/>

<img src="screenshots/ec2-instance.png" width="100%"/>

</td>

<td align="center" width="50%">

<b>Docker Containers</b><br/>

<img src="screenshots/docker-containers.png" width="100%"/>

</td>

</tr>

</table>



\### ☸️ Kubernetes Deployment



<div align="center">



<img src="screenshots/kubernetes-monitoring-pods.png" width="100%" alt="Kubernetes Pods"/>



</div>



\### ⚙️ Automated CI/CD Pipeline



<table>

<tr>

<td align="center" width="50%">

<b>GitHub Actions CI</b><br/>

<img src="screenshots/github-actions-success.png" width="100%"/>

</td>

<td align="center" width="50%">

<b>Automatic CD Success</b><br/>

<img src="screenshots/automatic-cd-success.png" width="100%"/>

</td>

</tr>

</table>



\### 📊 Prometheus Monitoring



<div align="center">



<img src="screenshots/prometheus-web-dashboard.png" width="100%" alt="Prometheus Monitoring"/>



</div>



\### 📈 Grafana Dashboards



<table>

<tr>

<td align="center" width="50%">

<b>Application Availability</b><br/>

<img src="screenshots/grafana-application-status.png" width="100%"/>

</td>

<td align="center" width="50%">

<b>HTTP Request Rate</b><br/>

<img src="screenshots/grafana-http-request-rate.png" width="100%"/>

</td>

</tr>

</table>



<div align="center">



\[📁 View All Implementation Screenshots](./screenshots/)



</div>



\---



\## 📂 Repository Structure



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

│   ├── email\_service.py

│   ├── requirements.txt

│   └── Dockerfile

│

├── frontend/

│   ├── index.html

│   ├── login.html

│   ├── register.html

│   ├── dashboard.html

│   ├── dashboard.js

│   ├── dashboard.css

│   ├── script.js

│   ├── style.css

│   ├── nginx.conf

│   └── Dockerfile

│

├── database/

│   ├── init.sql

│   └── migration\_v2.sql

│

├── kubernetes/

│   ├── namespace.yaml

│   └── deployment.yaml

│

├── monitoring/

│   ├── prometheus.yaml

│   └── grafana.yaml

│

├── deployment/

│   ├── deploy.sh

│   ├── novabank-cd.service

│   └── novabank-cd.timer

│

├── screenshots/

├── .env.example

├── .gitignore

├── docker-compose.yml

└── README.md

```



\---



\## 🚀 Getting Started



\### Prerequisites



\- Linux environment

\- Git

\- Docker

\- Docker Compose



\### Clone the Repository



```bash

git clone https://github.com/Vyshnavi132005/aws-devops-digital-banking-deployment.git



cd aws-devops-digital-banking-deployment

```



\### Configure Environment Variables



```bash

cp .env.example .env

```



Update the `.env` file with secure database passwords and a random application secret.



Configure SMTP credentials only if email notifications are required.



Never commit the actual `.env` file to GitHub.



\### Build and Start the Application



```bash

docker compose up -d --build

```



\### Verify Containers



```bash

docker compose ps

```



\### Access Application



```text

http://localhost:8080

```



For remote EC2 deployments, use SSH port forwarding.



\---



\## 🔧 Kubernetes and Deployment Verification



\### Check Kubernetes Nodes



```bash

kubectl get nodes

```



\### Check Application Pods



```bash

kubectl get pods -n novabank

```



\### Check Kubernetes Services



```bash

kubectl get svc -n novabank

```



\### Check Persistent Storage



```bash

kubectl get pvc -n novabank

```



\### Verify Automation Timer



```bash

sudo systemctl status novabank-cd.timer

```



\### View Continuous Deployment Logs



```bash

sudo journalctl -u novabank-cd.service --no-pager

```



\### Check Last Successfully Deployed Commit



```bash

cat \~/novabank-cd/last-deployed

```



\---



\## 🎯 Key Learning Outcomes



Through this project, I gained practical experience in:



\- AWS EC2 infrastructure provisioning

\- Linux server administration

\- Full-stack application deployment

\- Docker image creation and containerization

\- Multi-container application management

\- Kubernetes orchestration using K3s

\- Git and GitHub source code management

\- GitHub Actions continuous integration

\- Automated continuous deployment

\- Bash scripting and systemd automation

\- Application health checks and rollback strategies

\- MySQL database persistence

\- Application security scanning

\- Prometheus and Grafana monitoring

\- Infrastructure and deployment troubleshooting



\---



\## 📌 Project Status



| Implementation | Status |

|---|---|

| Digital Banking Application | Completed |

| AWS EC2 Infrastructure | Completed |

| Docker Containerization | Completed |

| Docker Compose Deployment | Completed |

| Kubernetes Deployment | Completed |

| GitHub Actions CI | Completed |

| Automated CD Verification | Completed |

| Bandit Security Scanning | Completed |

| Prometheus Monitoring | Completed |

| Grafana Dashboards | Completed |

| Project Documentation | Completed |



The application was deployed in a temporary AWS environment for hands-on learning and demonstration.



A permanently hosted public application URL is not provided.



The CI pipeline performs static validation and security scanning. Comprehensive functional testing and production security hardening are outside the scope of this project.



\---



\## 🔮 Future Enhancements



\- Infrastructure as Code

\- Managed Kubernetes deployment

\- Managed database integration

\- HTTPS and custom domain configuration

\- Centralized logging

\- Automated functional and integration testing

\- Advanced security scanning

\- High-availability architecture



\---



\## ⚠️ Disclaimer



NovaBank is an educational digital banking simulation created for AWS Cloud and DevOps learning.



It does not process real financial transactions, connect to actual banking networks or provide production banking services.



\---



\## 👩‍💻 Author



<div align="center">



\### SRIKAKULAM VYSHNAVI



\*\*Cloud \& DevOps Enthusiast\*\*



Passionate about AWS Cloud, DevOps, containerization, infrastructure automation and application monitoring.



\[!\[GitHub](https://img.shields.io/badge/GitHub-Vyshnavi132005-181717?style=for-the-badge\&logo=github)](https://github.com/Vyshnavi132005)



\[!\[LinkedIn](https://img.shields.io/badge/LinkedIn-Vyshnavi\_Srikakulam-0077B5?style=for-the-badge\&logo=linkedin)](https://www.linkedin.com/in/vyshnavi-srikakulam/)



\---



\### ⭐ If you find this project useful, consider starring the repository.



\*\*Built with AWS Cloud, DevOps and a passion for continuous learning.\*\*



<img src="https://capsule-render.vercel.app/api?type=waving\&color=0:0B1120,50:1E3A5F,100:C9A227\&height=120\&section=footer" width="100%"/>



</div>



