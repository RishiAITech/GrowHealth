FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_auth_service/target/*.jar app.jar

EXPOSE 8081

ENTRYPOINT ["java", "-jar", "app.jar"]

