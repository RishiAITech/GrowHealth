package com.arogya.common.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

/**
 * RestTemplate Configuration for Microservices Communication
 * 
 * This configuration provides RestTemplate beans for service-to-service communication.
 * 
 * Note: For Eureka load balancing, add @LoadBalanced annotation in your service-specific
 * configuration class that has Spring Cloud dependencies.
 * 
 * Location: arogya-common module (shared across all services)
 */
@Configuration
public class RestTemplateConfig {

    /**
     * Standard RestTemplate for HTTP calls
     * Use this for direct service calls or external APIs
     * 
     * For load-balanced calls with Eureka, create a separate configuration
     * in your service with @LoadBalanced annotation
     */
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

