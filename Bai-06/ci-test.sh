#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"

echo '[1/4] Static analysis'
node --check server.js
if [[ -n "${SONAR_HOST_URL:-}" && -n "${SONAR_TOKEN:-}" ]]; then
  sonar-scanner -Dsonar.qualitygate.wait=true
else
  echo 'SonarQube not configured. Set SONAR_HOST_URL and SONAR_TOKEN to run SonarScanner.'
fi

echo '[2/4] Start local API'
port=${PORT:-3000}
api="http://127.0.0.1:$port"
PORT="$port" node server.js &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' EXIT
for attempt in {1..30}; do
  kill -0 "$server_pid"
  if curl --fail --silent "$api/api/students" > /dev/null; then break; fi
  sleep 1
done
kill -0 "$server_pid"
curl --fail --silent "$api/api/students" > /dev/null

echo '[3/4] API contract'
newman run Student-API-Tests.json --env-var "baseUrl=$api" \
  --reporters cli,json --reporter-json-export newman-report.json

echo '[4/4] Defensive response policy checks'
node --test test/response-policy.test.js
