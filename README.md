# Config Server — FreightFlow Platform

Centralized Spring Cloud Config Server providing externalized YAML configuration to all FreightFlow platform and business microservices.

## Student Information

| Field | Value |
| :--- | :--- |
| **Student Name** | `R.M.M.K Rathnayaka` |
| **Google Classroom Name** | `GDSE73` |
| **Student Number** | `241731055` |
| **Student Email** | `rathnayakamalindi7@gmail.com` |
| **Cloud Project / Account ID** | `e0579be9-82be-4afb-a97d-f737c53ac7d0` |
| **GitHub Username** | `Malindi-kaveesha` |

## Project Description

- Part of the **ITS2130 - Enterprise Cloud Architecture (HDSE 73/74)** final project (**FreightFlow**).
- Runs on port `8888` using `native` profile locally (`config-repo/`) and `git` profile on Azure.
- Deployed on **Microsoft Azure VMs / VMSS (IaaS)** across multiple Availability Zones behind an Internal Load Balancer and managed by **PM2** with automatic restart and centralized logging (`/var/log/pm2/`).

## Technology Stack

- **Java 25** (Eclipse Temurin)
- Spring Boot `3.5.9` & Spring Cloud `2025.0.0` (Config Server)
- Spring Boot Actuator (`/actuator/health`)
- PM2 Process Manager

## Setup / Getting Started

```bash
# Build from the backend-platform parent repository (with submodules)
git clone --recurse-submodules https://github.com/Malindi-kaveesha/backend-platform.git
cd backend-platform
mvn clean package -DskipTests -pl config-server

# Run with PM2 (production Azure VM)
sudo mkdir -p /var/log/pm2 && sudo chown $USER:$USER /var/log/pm2
pm2 start config-server/ecosystem.config.js
pm2 save
```

Health check: `http://localhost:8888/actuator/health`

> **GitHub About Section:** Set a clear short description in this repository's GitHub **About** panel.
