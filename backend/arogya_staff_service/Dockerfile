FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_staff_service/target/*.jar app.jar

EXPOSE 8088

ENTRYPOINT ["java", "-jar", "app.jar"]

