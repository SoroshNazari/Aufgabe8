#!/bin/bash

BASE_URL="http://localhost:8080/api/v1"
echo "Testing API at $BASE_URL"

# 1. Create Conference
echo "------------------------------------------------"
echo "1. Creating Conference..."
CONF_PAYLOAD='{"name":"TestConf2025","startDate":"2025-05-01","endDate":"2025-05-03"}'
CONF_RES=$(curl -s -X POST "$BASE_URL/conferences" -H "Content-Type: application/json" -d "$CONF_PAYLOAD")
echo "Response: $CONF_RES"
CONF_ID=$(echo "$CONF_RES" | grep -o '"id":"[^"]*"' | cut -d'"' -f4)
echo "Conference ID: $CONF_ID"

if [ -z "$CONF_ID" ]; then
  echo "Error: Failed to create conference"
  exit 1
fi

# 2. Get Conferences
echo "------------------------------------------------"
echo "2. Getting Conferences..."
curl -s -X GET "$BASE_URL/conferences"
echo ""

# 3. Create Room
echo "------------------------------------------------"
echo "3. Creating Room..."
ROOM_PAYLOAD='{"name":"Main Hall","capacity":500}'
ROOM_RES=$(curl -s -X POST "$BASE_URL/rooms" -H "Content-Type: application/json" -d "$ROOM_PAYLOAD")
echo "Response: $ROOM_RES"
ROOM_ID=$(echo "$ROOM_RES" | grep -o '"id":"[^"]*"' | cut -d'"' -f4)
echo "Room ID: $ROOM_ID"

if [ -z "$ROOM_ID" ]; then
  echo "Error: Failed to create room"
  exit 1
fi

# 4. Create Talk
echo "------------------------------------------------"
echo "4. Creating Talk..."
TALK_PAYLOAD='{"title":"Intro to API Testing","description":"Testing basics","speakerId":"3fa85f64-5717-4562-b3fc-2c963f66afa6","durationMinutes":30}'
TALK_RES=$(curl -s -X POST "$BASE_URL/conferences/$CONF_ID/talks" -H "Content-Type: application/json" -d "$TALK_PAYLOAD")
echo "Response: $TALK_RES"
TALK_ID=$(echo "$TALK_RES" | grep -o '"id":"[^"]*"' | cut -d'"' -f4)
echo "Talk ID: $TALK_ID"

if [ -z "$TALK_ID" ]; then
  echo "Error: Failed to create talk"
  exit 1
fi

# 5. Get Talks for Conference
echo "------------------------------------------------"
echo "5. Get Talks..."
curl -s -X GET "$BASE_URL/conferences/$CONF_ID/talks"
echo ""

# 6. Schedule Talk
echo "------------------------------------------------"
echo "6. Schedule Talk..."
# Note: startTime format must match what the server expects (OffsetDateTime), usually ISO8601
SCHEDULE_PAYLOAD="{\"roomId\":\"$ROOM_ID\",\"startTime\":\"2025-05-01T10:00:00Z\"}"
curl -s -X POST "$BASE_URL/talks/$TALK_ID/schedule" -H "Content-Type: application/json" -d "$SCHEDULE_PAYLOAD"
echo ""

# 7. Vote Talk
echo "------------------------------------------------"
echo "7. Vote Talk..."
VOTE_PAYLOAD='{"score":1}'
curl -s -X POST "$BASE_URL/talks/$TALK_ID/vote" -H "Content-Type: application/json" -d "$VOTE_PAYLOAD"
echo ""

# 8. Give Feedback
echo "------------------------------------------------"
echo "8. Give Feedback..."
FEEDBACK_PAYLOAD='{"rating":5,"comment":"Great talk!"}'
curl -s -X POST "$BASE_URL/talks/$TALK_ID/feedback" -H "Content-Type: application/json" -d "$FEEDBACK_PAYLOAD"
echo ""

# 9. Send Notification
echo "------------------------------------------------"
echo "9. Send Notification..."
NOTIF_PAYLOAD='{"title":"Hello","message":"Welcome!"}'
curl -s -X POST "$BASE_URL/conferences/$CONF_ID/notifications" -H "Content-Type: application/json" -d "$NOTIF_PAYLOAD"
echo ""

echo "------------------------------------------------"
echo "Tests Completed."
