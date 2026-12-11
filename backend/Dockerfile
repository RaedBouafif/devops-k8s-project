FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
RUN --mount=type=secret,id=build-ca,required=false \
    if [ -f /run/secrets/build-ca ]; then \
      awk '/-----BEGIN CERTIFICATE-----/{i++} i>0{print > ("/tmp/ca-" i ".crt")}' /run/secrets/build-ca; \
      for f in /tmp/ca-*.crt; do \
        [ -s "$f" ] && keytool -importcert -noprompt -trustcacerts -alias "$(basename "$f")" -keystore "$JAVA_HOME/lib/security/cacerts" -storepass changeit -file "$f" || true; \
      done; \
    fi && \
    mvn dependency:go-offline -B
COPY src ./src
RUN --mount=type=secret,id=build-ca,required=false \
    if [ -f /run/secrets/build-ca ]; then \
      awk '/-----BEGIN CERTIFICATE-----/{i++} i>0{print > ("/tmp/ca-" i ".crt")}' /run/secrets/build-ca; \
      for f in /tmp/ca-*.crt; do \
        [ -s "$f" ] && keytool -importcert -noprompt -trustcacerts -alias "b-$(basename "$f")" -keystore "$JAVA_HOME/lib/security/cacerts" -storepass changeit -file "$f" || true; \
      done; \
    fi && \
    mvn clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]