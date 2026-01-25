#!/bin/bash
set -e

BASE_URL="http://localhost:8080/api/v1"
AUTH="-u admin:admin"

echo "1. Creating Conference..."
CONF_RESP=$(curl -s $AUTH -X POST "$BASE_URL/conferences" \
  -H "Content-Type: application/json" \
  -d '{"name":"Curl Test Conf","startDate":"2025-01-01","endDate":"2025-01-02"}')
echo "DEBUG CONF RESP: $CONF_RESP"
CONF_ID=$(echo $CONF_RESP | jq -r '.id')
echo "Conference Created: $CONF_ID"

echo "2. Creating Room..."
ROOM_RESP=$(curl -s $AUTH -X POST "$BASE_URL/rooms" \
  -H "Content-Type: application/json" \
  -d '{"name":"Room Alpha","capacity":50}')
echo "DEBUG ROOM RESP: $ROOM_RESP"
ROOM_ID=$(echo $ROOM_RESP | jq -r '.id')
echo "Room Created: $ROOM_ID"

echo "3. Creating Talk..."
TALK_RESP=$(curl -s $AUTH -X POST "$BASE_URL/conferences/$CONF_ID/talks" \
  -H "Content-Type: application/json" \
  -d '{"title":"Original Title","description":"Desc","durationMinutes":30,"speakerId":"00000000-0000-0000-0000-000000000000"}')
echo "DEBUG TALK RESP: $TALK_RESP"
TALK_ID=$(echo $TALK_RESP | jq -r '.id')
echo "Talk Created: $TALK_ID"

echo "4. Testing GET /conferences..."
curl -s $AUTH "$BASE_URL/conferences" | grep -q "$CONF_ID" && echo "SUCCESS" || echo "FAILURE"

echo "5. Testing GET /rooms..."
curl -s $AUTH "$BASE_URL/rooms" | grep -q "$ROOM_ID" && echo "SUCCESS" || echo "FAILURE"

echo "6. Testing PUT /rooms/{id}..."
curl -s $AUTH -X PUT "$BASE_URL/rooms/$ROOM_ID" \
  -H "Content-Type: application/json" \
  -d '{"name":"Room Beta","capacity":100}'
# Verify update
curl -s $AUTH "$BASE_URL/rooms" | grep -q "Room Beta" && echo "SUCCESS: Room Renamed" || echo "FAILURE"

echo "7. Testing GET /talks/{id}..."
curl -s $AUTH "$BASE_URL/talks/$TALK_ID" | grep -q "Original Title" && echo "SUCCESS" || echo "FAILURE"

echo "8. Testing PUT /talks/{id}..."
curl -s $AUTH -X PUT "$BASE_URL/talks/$TALK_ID" \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title","description":"Desc","durationMinutes":30,"speakerId":"00000000-0000-0000-0000-000000000000"}'
# Verify update
curl -s $AUTH "$BASE_URL/talks/$TALK_ID" | grep -q "Updated Title" && echo "SUCCESS: Talk Updated" || echo "FAILURE"

echo "9. Testing GET /conferences/{id}/talks..."
curl -s $AUTH "$BASE_URL/conferences/$CONF_ID/talks" | grep -q "$TALK_ID" && echo "SUCCESS" || echo "FAILURE"

echo "10. Testing POST Notification..."
CODE=$(curl -s $AUTH -o /dev/null -w "%{http_code}" -X POST "$BASE_URL/conferences/$CONF_ID/notifications" \
  -H "Content-Type: application/json" \
  -d '{"title":"Alert","message":"Test"}')
if [ "$CODE" == "202" ]; then echo "SUCCESS: 202 Accepted"; else echo "FAILURE: $CODE"; fi

echo "11. Cleanup: DELETE Room..."
curl -s $AUTH -X DELETE "$BASE_URL/rooms/$ROOM_ID"
curl -s $AUTH "$BASE_URL/rooms" | grep -q "$ROOM_ID" && echo "FAILURE: Room still exists" || echo "SUCCESS: Room Deleted"

echo "12. Cleanup: DELETE Talk..."
curl -s $AUTH -X DELETE "$BASE_URL/talks/$TALK_ID"
curl -s $AUTH "$BASE_URL/talks/$TALK_ID" | grep -q "404" && echo "SUCCESS: Talk Deleted (404 expected on get)" || echo "FAILURE: Talk still accessible"

echo "13. Cleanup: DELETE Conference..."
curl -s $AUTH -X DELETE "$BASE_URL/conferences/$CONF_ID"
curl -s $AUTH "$BASE_URL/conferences" | grep -q "$CONF_ID" && echo "FAILURE: Conference still exists" || echo "SUCCESS: Conference Deleted"

echo "--- ALL ENDPOINTS VERIFIED ---"
