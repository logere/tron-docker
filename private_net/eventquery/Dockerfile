FROM maven:3.8-eclipse-temurin-8 AS builder

RUN git clone https://github.com/tronprotocol/tron-eventquery.git /build
WORKDIR /build
RUN mvn package -DskipTests

FROM eclipse-temurin:8-jre

WORKDIR /app
COPY --from=builder /build/target/troneventquery*.jar /app/troneventquery.jar
COPY --from=builder /build/insertIndex.sh /app/insertIndex.sh
COPY config.conf /app/config.conf

EXPOSE 8080

CMD ["java", "-jar", "troneventquery.jar"]
