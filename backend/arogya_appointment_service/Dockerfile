FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_appointment_service/target/*.jar app.jar

EXPOSE 8083

ENTRYPOINT ["java", "-jar", "app.jar"]

