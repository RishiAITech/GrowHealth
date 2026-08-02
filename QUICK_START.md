# 🚀 Quick Start Guide

## Prerequisites Checklist

- [ ] Java 17+ installed
- [ ] Node.js 18+ and npm installed
- [ ] PostgreSQL 14+ installed and running
- [ ] Redis installed (optional, for caching)
- [ ] Maven 3.8+ installed
- [ ] IDE (IntelliJ IDEA, VS Code, or Eclipse)

## Step-by-Step Setup

### 1. Database Setup

```bash
# Create PostgreSQL database
psql -U postgres
CREATE DATABASE arogya_db;
\q
```

### 2. Backend Setup

```bash
# Navigate to project root
cd Arogya

# Build all microservices
mvn clean install

# Start Service Discovery first
cd backend/arogya-service-discovery
mvn spring-boot:run

# Then start other services in separate terminals
# API Gateway
cd backend/arogya-api-gateway
mvn spring-boot:run

# Other services similarly...
```

Backend will be available at: `http://localhost:8080/api`

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd Arogya/Frontend

# Install dependencies
npm install

# Create .env file (copy from .env.example if exists)
# VITE_API_BASE_URL=http://localhost:8080/api

# Run development server
npm run dev
```

Frontend will be available at: `http://localhost:3000`

### 4. Verify Installation

1. **Backend Health Check**: 
   - Visit: `http://localhost:8080/api/health`
   - Should return: `{"success":true,"data":{"status":"UP",...}}`

2. **API Documentation**:
   - Visit: `http://localhost:8080/api/swagger-ui.html`
   - Should show Swagger UI

3. **Frontend**:
   - Visit: `http://localhost:3000`
   - Should show welcome page

## Next Steps

1. ✅ Review [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed architecture
2. ✅ Check [Frontend README](./Frontend/README.md) for frontend details
3. ✅ Review [DATABASE_SETUP.md](./DATABASE_SETUP.md) for database optimization
4. ✅ Review [README.md](./README.md) for microservices setup

## Development Workflow

### Backend Development
1. Create entity classes in appropriate module
2. Create repository interfaces
3. Create service layer with business logic
4. Create REST controllers
5. Write unit and integration tests

### Frontend Development
1. Create API service functions
2. Create React components
3. Set up routing
4. Implement state management
5. Add form validation

## Common Issues

### Backend won't start
- Check PostgreSQL is running
- Verify database credentials
- Check port 8080 is not in use

### Frontend can't connect to backend
- Verify backend is running on port 8080
- Check CORS configuration in `application.yml`
- Verify API base URL in frontend `.env`

### Database connection errors
- Verify PostgreSQL is running
- Check database exists: `psql -U postgres -l`
- Verify credentials in `application.yml`

## Project Structure Overview

```
Arogya/
├── backend/                 # Backend Microservices
│   ├── arogya-common/      # Shared utilities
│   ├── arogya-service-discovery/  # Eureka
│   ├── arogya-api-gateway/ # API Gateway
│   └── [other services]/   # Individual microservices
├── Frontend/                # React application
│   ├── src/                # React source code
│   ├── public/             # Static files
│   └── package.json        # npm dependencies
├── ARCHITECTURE.md          # Architecture documentation
├── DATABASE_SETUP.md        # Database setup guide
└── README.md                # Project overview
```

## Getting Help

- Check documentation files in the project
- Review Spring Boot documentation: https://spring.io/projects/spring-boot
- Review React documentation: https://react.dev
- Check PostgreSQL documentation: https://www.postgresql.org/docs/

---

**Happy Coding! 🎉**

