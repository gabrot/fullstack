#!/usr/bin/env sh
set -e
# Build and run tests in Docker Compose; containers are brought down afterwards
docker-compose -f docker-compose.test.yml up --build --abort-on-container-exit --exit-code-from app
EXIT_CODE=$?
# Tear down volumes/containers
docker-compose -f docker-compose.test.yml down
exit $EXIT_CODE
