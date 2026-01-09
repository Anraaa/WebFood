# Stage 1: Build
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app

# 1. Copy pom.xml dulu (untuk caching dependencies)
COPY pom.xml .
RUN mvn dependency:go-offline

# 2. Copy folder src secara spesifik
# Pastikan folder 'src' ada di folder yang sama dengan Dockerfile ini
COPY src ./src

# 3. Verifikasi struktur folder sebelum build
RUN ls -R /app

# 4. Jalankan build
RUN mvn clean package -DskipTests

# Stage 2: Runtime
FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
# Gunakan nama file yang spesifik jika memungkinkan untuk menghindari error wildcard
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]