# Technology Stack - Arogya Hospital Management System

## 📋 Version Specifications

This document outlines the exact technology versions used in the Arogya microservices architecture.

## Backend Technologies

### Core Framework
- **Spring Boot**: 3.5.7
- **Spring Cloud**: 2024.0.0
- **Java**: 21 (LTS - Long Term Support)

### Build Tools
- **Maven**: 3.x (Latest stable)
- **Gradle**: 8.x (Alternative build tool)

### Service Discovery & Gateway
- **Netflix Eureka**: For service discovery and registration
- **Spring Cloud Gateway**: For API routing and load balancing

### Databases
- **PostgreSQL**: 17.7 (or 18.x)
  - Used by: Auth, Patient, Appointment, Billing, Pharmacy, Staff, Inventory services
- **MongoDB**: 8.0.15
  - Used by: Laboratory, EMR services
- **Redis**: 7.2.x
  - Used for: Caching, session management, distributed locks

### Security
- **Spring Security**: Included in Spring Boot 3.5.7
- **JWT (JSON Web Tokens)**: 0.12.6
  - Library: io.jsonwebtoken (jjwt)

### Utilities
- **Lombok**: 1.18.34
- **MapStruct**: 1.5.5.Final
- **SpringDoc OpenAPI**: 2.6.0

## Frontend Technologies

### Core Framework
- **React**: 19.2.0
- **React DOM**: 19.2.0
- **TypeScript**: 5.2.2+

### Build & Development
- **Vite**: 5.0.8+
- **Node.js**: 21+ (for development)

### State Management & Data Fetching
- **Zustand**: 4.4.7
- **TanStack Query (React Query)**: 5.12.0
- **Axios**: 1.6.2

### UI & Forms
- **Material-UI (MUI)**: 5.15.0
- **React Hook Form**: 7.48.2
- **Zod**: 3.22.4 (Schema validation)

### Routing
- **React Router DOM**: 6.20.0

## DevOps & Infrastructure

### Containerization
- **Docker**: Latest Stable Engine & Compose
  - Base Images:
    - `eclipse-temurin:21-jdk-alpine` (Build stage)
    - `eclipse-temurin:21-jre-alpine` (Runtime)
    - `node:21-alpine` (Frontend build)
    - `nginx:alpine` (Frontend production)

### Orchestration
- **Kubernetes**: 1.34.x
  - API Version: v1
  - Deployment strategy: Rolling updates

### Database Images
- **PostgreSQL**: `postgres:17.7`
- **MongoDB**: `mongo:8.0.15`
- **Redis**: `redis:7.2-alpine`

## Development Tools

### Code Quality
- **ESLint**: 8.55.0+
- **Prettier**: 3.1.0+
- **TypeScript ESLint**: 6.14.0+

### Testing (Recommended)
- **JUnit 5**: For backend unit tests
- **Mockito**: For mocking
- **React Testing Library**: For frontend tests
- **Jest**: For JavaScript/TypeScript testing

## Version Compatibility Matrix

| Component | Version | Compatible With |
|-----------|---------|-----------------|
| Spring Boot 3.5.7 | 3.5.7 | Java 21, Spring Cloud 2024.0.0 |
| Java 21 | 21 LTS | Spring Boot 3.5.x, Maven 3.x, Gradle 8.x |
| React 19.2.0 | 19.2.0 | Node.js 21+, Vite 5.x |
| PostgreSQL 17.7 | 17.7 | Spring Boot 3.5.x, JDBC 4.3+ |
| MongoDB 8.0.15 | 8.0.15 | Spring Data MongoDB 4.x |
| Redis 7.2.x | 7.2.x | Spring Data Redis 3.x |
| Kubernetes 1.34.x | 1.34.x | Docker 24.x+, kubectl 1.34.x |

## Upgrade Path

### Planned Upgrades
- Monitor Spring Boot releases for security patches
- Keep Java 21 LTS until next LTS (Java 25)
- React 19.x is latest stable
- PostgreSQL 18.x available as alternative
- Kubernetes follows upstream releases

### Breaking Changes to Watch
- Spring Boot 3.5.x → 3.6.x (when released)
- React 19.x → 20.x (when released)
- Java 21 → 22 (non-LTS, consider waiting for 25 LTS)

## Notes

- All versions are pinned to ensure reproducible builds
- LTS versions are preferred for production stability
- Latest stable versions are used for development tools
- Docker images use specific tags (not `latest`) for consistency

---

**Last Updated**: 2024
**Maintained By**: Arogya Development Team

