FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_patient_service/target/*.jar app.jar

EXPOSE 8082

ENTRYPOINT ["java", "-jar", "app.jar"]

