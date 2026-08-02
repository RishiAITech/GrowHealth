FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY backend/arogya_inventory_service/target/*.jar app.jar

EXPOSE 8090

ENTRYPOINT ["java", "-jar", "app.jar"]

