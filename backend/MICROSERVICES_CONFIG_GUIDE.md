# Microservices Configuration Guide

## 📍 Location of Config File

The microservices configuration is located in:
```
backend/arogya-common/src/main/java/com/arogya/common/config/MicroservicesConfig.java
backend/arogya-common/src/main/resources/microservices.properties
```

## 🎯 Purpose

This configuration provides centralized access to all microservices endpoints and service names. It's shared across all services through the `arogya-common` module.

## 📦 Structure

### 1. MicroservicesConfig.java
- **Location**: `arogya-common/src/main/java/com/arogya/common/config/MicroservicesConfig.java`
- **Purpose**: Java configuration class that provides service URLs and names
- **Usage**: Autowire this class in any service to access other microservices

### 2. microservices.properties
- **Location**: `arogya-common/src/main/resources/microservices.properties`
- **Purpose**: Property file containing service names and ports
- **Usage**: Referenced by MicroservicesConfig class

## 🔧 How to Use

### Step 1: Add Dependency
Ensure your service's `pom.xml` includes `arogya-common`:

```xml
<dependency>
    <groupId>com.arogya</groupId>
    <artifactId>arogya-common</artifactId>
    <version>${project.version}</version>
</dependency>
```

### Step 2: Autowire the Config
In your service class (Controller, Service, etc.):

```java
import com.arogya.common.config.MicroservicesConfig;
import org.springframework.beans.factory.annotation.Autowired;

@RestController
public class MyController {
    
    @Autowired
    private MicroservicesConfig microservicesConfig;
    
    // Use it to get service URLs
    public void callOtherService() {
        String patientServiceUrl = microservicesConfig.getPatientServiceUrl();
        // patientServiceUrl = "http://localhost:8082"
    }
}
```

### Step 3: Access Service URLs

```java
// Get specific service URLs
String authServiceUrl = microservicesConfig.getAuthServiceUrl();
String patientServiceUrl = microservicesConfig.getPatientServiceUrl();
String appointmentServiceUrl = microservicesConfig.getAppointmentServiceUrl();
String billingServiceUrl = microservicesConfig.getBillingServiceUrl();
String apiGatewayUrl = microservicesConfig.getApiGatewayUrl();

// Get service URL by name
String serviceUrl = microservicesConfig.getServiceUrl("arogya-patient-service");

// Get service names
String patientServiceName = microservicesConfig.getPatientServiceName();
String authServiceName = microservicesConfig.getAuthServiceName();
```

## 🌐 Service-to-Service Communication

### Option 1: Direct HTTP Call (Development)
```java
@Autowired
private MicroservicesConfig microservicesConfig;
@Autowired
private RestTemplate restTemplate;

public PatientDTO getPatient(Long id) {
    String patientServiceUrl = microservicesConfig.getPatientServiceUrl();
    String url = patientServiceUrl + "/api/patients/" + id;
    return restTemplate.getForObject(url, PatientDTO.class);
}
```

### Option 2: Through API Gateway (Production)
```java
@Autowired
private MicroservicesConfig microservicesConfig;

public PatientDTO getPatient(Long id) {
    String apiGatewayUrl = microservicesConfig.getApiGatewayUrl();
    String url = apiGatewayUrl + "/api/patients/" + id;
    return restTemplate.getForObject(url, PatientDTO.class);
}
```

### Option 3: Using Eureka Service Discovery (Recommended)
```java
@Autowired
private DiscoveryClient discoveryClient;
@Autowired
private MicroservicesConfig microservicesConfig;

public PatientDTO getPatient(Long id) {
    String serviceName = microservicesConfig.getPatientServiceName();
    List<ServiceInstance> instances = discoveryClient.getInstances(serviceName);
    
    if (!instances.isEmpty()) {
        ServiceInstance instance = instances.get(0);
        String url = "http://" + instance.getHost() + ":" + instance.getPort() 
                    + "/api/patients/" + id;
        return restTemplate.getForObject(url, PatientDTO.class);
    }
    throw new RuntimeException("Service not available");
}
```

## 📋 Available Services

| Service | Name | Port | URL Helper Method |
|---------|------|------|-------------------|
| Service Discovery | arogya-service-discovery | 8761 | - |
| API Gateway | arogya-api-gateway | 8080 | `getApiGatewayUrl()` |
| Auth Service | arogya-auth-service | 8081 | `getAuthServiceUrl()` |
| Patient Service | arogya-patient-service | 8082 | `getPatientServiceUrl()` |
| Appointment Service | arogya-appointment-service | 8083 | `getAppointmentServiceUrl()` |
| Billing Service | arogya-billing-service | 8084 | `getBillingServiceUrl()` |
| Laboratory Service | arogya-laboratory-service | 8085 | - |
| Pharmacy Service | arogya-pharmacy-service | 8086 | - |
| EMR Service | arogya-emr-service | 8087 | - |
| Staff Service | arogya-staff-service | 8088 | - |
| Notification Service | arogya-notification-service | 8089 | - |
| Inventory Service | arogya-inventory-service | 8090 | - |

## 🔄 Adding New Services

### Step 1: Update microservices.properties
```properties
microservices.new-service.name=arogya-new-service
microservices.new-service.port=8091
```

### Step 2: Update MicroservicesConfig.java
```java
@Value("${microservices.new-service.name:arogya-new-service}")
private String newServiceName;

public String getNewServiceName() {
    return newServiceName;
}

public String getNewServiceUrl() {
    return getServiceUrl(newServiceName);
}
```

### Step 3: Add to switch statement
```java
case "arogya-new-service" -> "http://localhost:8091";
```

## ⚙️ Configuration Best Practices

1. **Use Environment Variables**: Override properties via environment variables in production
2. **Service Discovery**: In production, use Eureka for dynamic service discovery
3. **API Gateway**: Route all external requests through the API Gateway
4. **Load Balancing**: Use Eureka with multiple service instances for load balancing
5. **Health Checks**: Ensure all services have health check endpoints

## 🚀 Example: Complete Service Communication

```java
@Service
@RequiredArgsConstructor
public class AppointmentService {
    
    private final MicroservicesConfig microservicesConfig;
    private final RestTemplate restTemplate;
    
    public AppointmentDTO createAppointment(AppointmentRequest request) {
        // 1. Validate patient exists (call Patient Service)
        String patientServiceUrl = microservicesConfig.getPatientServiceUrl();
        PatientDTO patient = restTemplate.getForObject(
            patientServiceUrl + "/api/patients/" + request.getPatientId(),
            PatientDTO.class
        );
        
        // 2. Check doctor availability (call Staff Service)
        String staffServiceUrl = microservicesConfig.getStaffServiceUrl();
        // ... call staff service
        
        // 3. Create appointment
        // ... business logic
        
        // 4. Send notification (call Notification Service)
        String notificationServiceUrl = microservicesConfig.getNotificationServiceUrl();
        // ... call notification service
        
        return appointmentDTO;
    }
}
```

## 📝 Notes

- The config file is in `arogya-common` so it's available to all services
- Service URLs are currently hardcoded for localhost (development)
- In production, use Eureka service discovery for dynamic URLs
- All services should register with Eureka for service discovery
- Use API Gateway for external API access and routing

