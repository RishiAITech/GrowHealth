FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_service_discovery/target/*.jar app.jar

EXPOSE 8761

ENTRYPOINT ["java", "-jar", "app.jar"]

