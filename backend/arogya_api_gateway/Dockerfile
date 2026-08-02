FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_api_gateway/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]

