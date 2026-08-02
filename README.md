# Arogya - Hospital Management System

A comprehensive microservices-based hospital management system built with React (Frontend) and Spring Boot (Backend).

## 🏥 Project Overview

This is a large-scale hospital management system designed to handle:
- Extensive patient data management
- Multiple API endpoints
- High-volume data processing
- Real-time updates and notifications
- Comprehensive reporting and analytics

## 📁 Project Structure

```
Arogya/
├── backend/                    # Backend Microservices
│   ├── arogya-common/              # Shared utilities, DTOs, exceptions
│   ├── arogya-service-discovery/   # Eureka Service Discovery
│   ├── arogya-api-gateway/         # Spring Cloud Gateway
│   ├── arogya-auth-service/        # Authentication & Authorization
│   ├── arogya-patient-service/     # Patient Management
│   ├── arogya-appointment-service/ # Appointment Scheduling
│   ├── arogya-billing-service/     # Billing & Payments
│   ├── arogya-laboratory-service/  # Laboratory Management
│   ├── arogya-pharmacy-service/    # Pharmacy Management
│   ├── arogya-emr-service/         # Electronic Medical Records
│   ├── arogya-staff-service/       # Staff Management
│   ├── arogya-notification-service/# Notifications
│   └── arogya-inventory-service/   # Inventory Management
├── Frontend/                   # React Application
├── k8s/                        # Kubernetes manifests
├── docker-compose.yml          # Docker Compose for local development
└── ARCHITECTURE.md             # Detailed architecture documentation
```

## 🚀 Tech Stack

### Backend Microservices
- **Framework**: Spring Boot 3.5.7
- **Language**: Java 21 (LTS)
- **Service Discovery**: Netflix Eureka
- **API Gateway**: Spring Cloud Gateway
- **Build Tool**: Maven 3.x / Gradle 8.x
- **Security**: Spring Security + JWT

### Databases
- **PostgreSQL**: 17.7 (Primary database for transactional data)
- **MongoDB**: 8.0.15 (Document store for EMR and Lab reports)
- **Redis**: 7.2.x (Caching and session management)

### Frontend
- **Framework**: React 19.2.0 with TypeScript
- **State Management**: Zustand / Redux Toolkit
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Data Fetching**: TanStack Query
- **UI Library**: Material-UI
- **Build Tool**: Vite

### DevOps & Infrastructure
- **Containerization**: Docker (Latest Stable)
- **Orchestration**: Kubernetes 1.34.x
- **Service Mesh**: (Optional) Istio
- **CI/CD**: GitHub Actions / Jenkins

## 📋 Microservices Architecture

### Core Services

1. **Service Discovery (Eureka)**
   - Port: 8761
   - Service registration and discovery

2. **API Gateway**
   - Port: 8080
   - Request routing, load balancing, authentication

3. **Auth Service**
   - Port: 8081
   - User authentication, JWT token generation

4. **Patient Service**
   - Port: 8082
   - Patient registration, profiles, medical history

5. **Appointment Service**
   - Port: 8083
   - Appointment scheduling, rescheduling, cancellations

6. **Billing Service**
   - Port: 8084
   - Invoice generation, payment processing

7. **Laboratory Service**
   - Port: 8085
   - Lab test orders, results, reports (MongoDB)

8. **Pharmacy Service**
   - Port: 8086
   - Prescription management, drug inventory

9. **EMR Service**
   - Port: 8087
   - Electronic Medical Records (MongoDB)

10. **Staff Service**
    - Port: 8088
    - Staff management, roles, permissions

11. **Notification Service**
    - Port: 8089
    - Email, SMS, push notifications

12. **Inventory Service**
    - Port: 8090
    - Medical supplies, equipment tracking

## 🛠️ Development Setup

### Prerequisites
- **Java**: 21 (LTS)
- **Node.js**: 21+ and npm/yarn
- **PostgreSQL**: 17.7 or 18.x
- **MongoDB**: 8.0.15
- **Redis**: 7.2.x
- **Maven**: 3.x (Latest stable)
- **Docker**: Latest Stable Engine & Compose
- **Kubernetes**: 1.34.x (for production deployment)

### Local Development with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild and start
docker-compose up -d --build
```

### Manual Setup

#### 1. Start Infrastructure Services
```bash
# PostgreSQL
docker run -d --name postgres -e POSTGRES_PASSWORD=password -p 5000:5000 postgres:17.7

# MongoDB
docker run -d --name mongodb -p 27017:27017 mongo:8.0.15

# Redis
docker run -d --name redis -p 6379:6379 redis:7.2-alpine
```

#### 2. Build and Run Microservices
```bash
# Build all services
mvn clean install

# Start Service Discovery
cd backend/arogya-service-discovery
mvn spring-boot:run

# Start API Gateway
cd backend/arogya-api-gateway
mvn spring-boot:run

# Start other services similarly
```

#### 3. Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```

### Kubernetes Deployment

```bash
# Create namespace
kubectl apply -f k8s/namespace.yaml

# Deploy databases
kubectl apply -f k8s/postgres/
kubectl apply -f k8s/mongodb/
kubectl apply -f k8s/redis/

# Deploy service discovery
kubectl apply -f k8s/service-discovery/

# Deploy API Gateway
kubectl apply -f k8s/api-gateway/

# Deploy other services
# (Similar pattern for each service)
```

## 📚 Documentation

- [Architecture Guide](./ARCHITECTURE.md) - Comprehensive architecture and best practices
- [Database Setup](./DATABASE_SETUP.md) - Database configuration guide
- [Quick Start](./QUICK_START.md) - Quick start guide

## 🔒 Security

- JWT-based authentication with refresh tokens
- Role-based access control (RBAC)
- HTTPS enforcement
- Input validation and sanitization
- Audit logging for sensitive operations
- API Gateway rate limiting
- Service-to-service authentication

## 📊 Performance

- Server-side pagination
- Redis caching layer
- Database query optimization
- Code splitting and lazy loading (frontend)
- CDN for static assets
- Horizontal scaling with Kubernetes
- Load balancing via API Gateway

## 🐳 Docker

### Build Images
```bash
# Build all service images
docker-compose build

# Build specific service
docker build -f backend/arogya-patient-service/Dockerfile -t arogya/patient-service:latest .
```

### Run Services
```bash
# Start all services
docker-compose up -d

# Check service status
docker-compose ps

# View service logs
docker-compose logs -f [service-name]
```

## ☸️ Kubernetes

### Prerequisites
- Kubernetes cluster (1.34.x)
- kubectl configured
- Docker images pushed to registry

### Deploy to Kubernetes
```bash
# Apply all configurations
kubectl apply -f k8s/

# Check deployments
kubectl get deployments -n arogya

# Check services
kubectl get services -n arogya

# View pods
kubectl get pods -n arogya
```

## 🔄 Service Communication

- **Synchronous**: REST APIs via API Gateway
- **Service Discovery**: Eureka for dynamic service location
- **Caching**: Redis for distributed caching
- **Message Queue**: (Optional) RabbitMQ/Kafka for async communication

## 📈 Monitoring & Observability

- Spring Boot Actuator for health checks
- Eureka Dashboard for service discovery
- (Recommended) Prometheus + Grafana for metrics
- (Recommended) ELK Stack for centralized logging

## 🧪 Testing

```bash
# Run all tests
mvn test

# Run tests for specific service
cd backend/arogya-patient-service
mvn test

# Integration tests
mvn verify
```

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Ensure all services build successfully
5. Submit a pull request

## 📝 License

[Your License Here]

---

## 🎯 Service Ports Summary

| Service | Port | Database |
|---------|------|----------|
| Service Discovery | 8761 | - |
| API Gateway | 8080 | - |
| Auth Service | 8081 | PostgreSQL |
| Patient Service | 8082 | PostgreSQL |
| Appointment Service | 8083 | PostgreSQL |
| Billing Service | 8084 | PostgreSQL |
| Laboratory Service | 8085 | MongoDB |
| Pharmacy Service | 8086 | PostgreSQL |
| EMR Service | 8087 | MongoDB |
| Staff Service | 8088 | PostgreSQL |
| Notification Service | 8089 | Redis |
| Inventory Service | 8090 | PostgreSQL |
| Frontend | 3000/80 | - |
| PostgreSQL | 5432 | - |
| MongoDB | 27017 | - |
| Redis | 6379 | - |

---

**Status**: 🚧 In Development - Microservices Architecture

