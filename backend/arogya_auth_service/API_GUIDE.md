# Auth Service API Guide

## 📍 Where to Write APIs

### Recommended Structure:
```
arogya-auth-service/
├── src/main/java/com/arogya/auth/
│   ├── controller/          ← Write REST Controllers here
│   │   └── AuthController.java
│   ├── service/            ← Write Business Logic here
│   │   └── AuthService.java
│   ├── repository/         ← Write Data Access here
│   │   └── UserRepository.java
│   ├── entity/             ← Write JPA Entities here
│   │   └── User.java
│   ├── dto/                ← Write Data Transfer Objects here
│   │   ├── LoginRequest.java
│   │   └── RegisterRequest.java
│   ├── config/             ← Write Configuration classes here
│   │   └── SecurityConfig.java
│   └── util/               ← Write Utility classes here
│       └── JwtUtil.java
```

## 🔐 Login API

### Endpoint
```
POST /api/auth/login
```

### Request Body
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Response (Success - 200)
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "user@example.com",
      "name": "John Doe",
      "role": "PATIENT"
    }
  }
}
```

### Response (Error - 401)
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

## 📝 Register API

### Endpoint
```
POST /api/auth/register
```

### Request Body
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "user@example.com",
  "phone": "1234567890",
  "role": "PATIENT",
  "password": "Password123"
}
```

### Response (Success - 201)
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "user@example.com",
      "name": "John Doe",
      "role": "PATIENT"
    }
  }
}
```

## 🔧 Configuration

### Application Properties
Location: `src/main/resources/application.yml`

Key configurations:
- Server Port: 8081
- Database: PostgreSQL
- JWT Secret: Configure via environment variable `JWT_SECRET`
- Eureka: Service discovery configuration

### Environment Variables
```bash
DB_USERNAME=arogya_user
DB_PASSWORD=arogya_password
JWT_SECRET=your-secret-key-here
REDIS_HOST=localhost
REDIS_PORT=6379
EUREKA_SERVER_URL=http://localhost:8761/eureka/
```

## 🚀 Running the Service

```bash
# From project root
cd backend/arogya-auth-service
mvn spring-boot:run

# Or build and run
mvn clean install
java -jar target/arogya-auth-service-1.0.0-SNAPSHOT.jar
```

## 📚 Using Microservices Config

To access other microservices, use the `MicroservicesConfig` class:

```java
@Autowired
private MicroservicesConfig microservicesConfig;

// Get service URL
String patientServiceUrl = microservicesConfig.getPatientServiceUrl();
// Returns: http://localhost:8082

// Get service name
String patientServiceName = microservicesConfig.getPatientServiceName();
// Returns: arogya-patient-service
```

## 🧪 Testing

### Using cURL
```bash
# Login
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Register
curl -X POST http://localhost:8081/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "email":"user@example.com",
    "phone":"1234567890",
    "role":"PATIENT",
    "password":"Password123"
  }'
```

