FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_billing_service/target/*.jar app.jar

EXPOSE 8084

ENTRYPOINT ["java", "-jar", "app.jar"]

