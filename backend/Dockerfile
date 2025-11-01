# Use Java 21
FROM eclipse-temurin:21-jdk-alpine

WORKDIR /app

# Copy Gradle wrapper
COPY gradlew .
COPY gradlew.bat .
COPY gradle ./gradle

# Copy Gradle build files
COPY build.gradle .
COPY settings.gradle .

# Copy source code
COPY src ./src

RUN chmod +x gradlew

# Build the project
RUN ./gradlew build -x test

# Expose Spring Boot port
EXPOSE 8080

# Run JAR
CMD ["java", "-jar", "build/libs/backend-0.0.1-SNAPSHOT.jar"]
