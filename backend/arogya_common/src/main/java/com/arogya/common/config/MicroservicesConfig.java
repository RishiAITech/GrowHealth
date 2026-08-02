package com.arogya.common.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

/**
 * Microservices Configuration
 * 
 * This configuration class provides centralized access to all microservices
 * endpoints and configurations. It should be used by all services to communicate
 * with other microservices through service discovery.
 * 
 * Location: arogya-common module (shared across all services)
 * 
 * Usage in other services:
 * @Autowired
 * private MicroservicesConfig microservicesConfig;
 * 
 * String patientServiceUrl = microservicesConfig.getPatientServiceUrl();
 */
@Configuration
@PropertySource("classpath:microservices.properties")
public class MicroservicesConfig {

    // Service Discovery
    @Value("${eureka.client.service-url.defaultZone:http://localhost:8761/eureka/}")
    private String eurekaServerUrl;

    // Service Names (as registered in Eureka)
    @Value("${microservices.service-discovery.name:arogya-service-discovery}")
    private String serviceDiscoveryName;

    @Value("${microservices.api-gateway.name:arogya-api-gateway}")
    private String apiGatewayName;

    @Value("${microservices.auth-service.name:arogya-auth-service}")
    private String authServiceName;

    @Value("${microservices.patient-service.name:arogya-patient-service}")
    private String patientServiceName;

    @Value("${microservices.appointment-service.name:arogya-appointment-service}")
    private String appointmentServiceName;

    @Value("${microservices.billing-service.name:arogya-billing-service}")
    private String billingServiceName;

    @Value("${microservices.laboratory-service.name:arogya-laboratory-service}")
    private String laboratoryServiceName;

    @Value("${microservices.pharmacy-service.name:arogya-pharmacy-service}")
    private String pharmacyServiceName;

    @Value("${microservices.emr-service.name:arogya-emr-service}")
    private String emrServiceName;

    @Value("${microservices.staff-service.name:arogya-staff-service}")
    private String staffServiceName;

    @Value("${microservices.notification-service.name:arogya-notification-service}")
    private String notificationServiceName;

    @Value("${microservices.inventory-service.name:arogya-inventory-service}")
    private String inventoryServiceName;

    // Service URLs (for direct access or through API Gateway)
    // These will be resolved through Eureka service discovery
    public String getServiceUrl(String serviceName) {
        // In production, use Eureka service discovery
        // For now, return localhost URLs
        return switch (serviceName) {
            case "arogya-service-discovery" -> "http://localhost:8761";
            case "arogya-api-gateway" -> "http://localhost:8080";
            case "arogya-auth-service" -> "http://localhost:8081";
            case "arogya-patient-service" -> "http://localhost:8082";
            case "arogya-appointment-service" -> "http://localhost:8083";
            case "arogya-billing-service" -> "http://localhost:8084";
            case "arogya-laboratory-service" -> "http://localhost:8085";
            case "arogya-pharmacy-service" -> "http://localhost:8086";
            case "arogya-emr-service" -> "http://localhost:8087";
            case "arogya-staff-service" -> "http://localhost:8088";
            case "arogya-notification-service" -> "http://localhost:8089";
            case "arogya-inventory-service" -> "http://localhost:8090";
            default -> throw new IllegalArgumentException("Unknown service: " + serviceName);
        };
    }

    // Getters for service names
    public String getServiceDiscoveryName() {
        return serviceDiscoveryName;
    }

    public String getApiGatewayName() {
        return apiGatewayName;
    }

    public String getAuthServiceName() {
        return authServiceName;
    }

    public String getPatientServiceName() {
        return patientServiceName;
    }

    public String getAppointmentServiceName() {
        return appointmentServiceName;
    }

    public String getBillingServiceName() {
        return billingServiceName;
    }

    public String getLaboratoryServiceName() {
        return laboratoryServiceName;
    }

    public String getPharmacyServiceName() {
        return pharmacyServiceName;
    }

    public String getEmrServiceName() {
        return emrServiceName;
    }

    public String getStaffServiceName() {
        return staffServiceName;
    }

    public String getNotificationServiceName() {
        return notificationServiceName;
    }

    public String getInventoryServiceName() {
        return inventoryServiceName;
    }

    public String getEurekaServerUrl() {
        return eurekaServerUrl;
    }

    // Helper methods for common service URLs
    public String getAuthServiceUrl() {
        return getServiceUrl(authServiceName);
    }

    public String getPatientServiceUrl() {
        return getServiceUrl(patientServiceName);
    }

    public String getAppointmentServiceUrl() {
        return getServiceUrl(appointmentServiceName);
    }

    public String getBillingServiceUrl() {
        return getServiceUrl(billingServiceName);
    }

    public String getApiGatewayUrl() {
        return getServiceUrl(apiGatewayName);
    }
}

