FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_emr_service/target/*.jar app.jar
EXPOSE 8087

ENTRYPOINT ["java", "-jar", "app.jar"]

