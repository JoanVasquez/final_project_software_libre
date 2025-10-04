#!/usr/bin/bash

set -euo pipefail

cd ./backend

# Load environment variables
export $(grep -v '^#' .env | xargs)

echo "🧹 Cleaning up previous containers..."
docker compose -f docker-compose.dev.yml down

echo "🚀 Starting MySQL..."
docker compose -f docker-compose.dev.yml up -d --build mysql

echo "⏳ Waiting for MySQL to be ready..."
TIMEOUT=60
SLEEP=5

for i in $(seq 1 $((TIMEOUT/SLEEP))); do
    if docker compose -f docker-compose.dev.yml ps mysql | grep -q "healthy"; then
        echo "✅ MySQL is ready and healthy"
        break
    fi
    echo "⏳ Waiting for MySQL... ($((i * SLEEP))s)"
    sleep $SLEEP
done

if ! docker compose -f docker-compose.dev.yml ps mysql | grep -q "healthy"; then
    echo "❌ MySQL failed to start"
    docker compose -f docker-compose.dev.yml logs mysql
    exit 1
fi

echo "🚀 Starting application..."
docker compose -f docker-compose.dev.yml up -d --build app

echo "✅ All services are running!"
docker compose -f docker-compose.dev.yml ps