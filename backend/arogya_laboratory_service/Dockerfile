FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_laboratory_service/target/*.jar app.jar

EXPOSE 8085

ENTRYPOINT ["java", "-jar", "app.jar"]

