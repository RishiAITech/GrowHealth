FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_notification_service/target/*.jar app.jar

EXPOSE 8089

ENTRYPOINT ["java", "-jar", "app.jar"]

