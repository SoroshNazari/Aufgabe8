#!/bin/bash
# Script to run tests bypassing the colon-in-path issue
TEMP_DIR="/tmp/comasys-backend-test"
echo "Copying project to $TEMP_DIR..."
rm -rf "$TEMP_DIR"
cp -R "$(pwd)" "$TEMP_DIR"
cd "$TEMP_DIR"
echo "Running tests..."
chmod +x gradlew
./gradlew test
echo "Tests finished. You can find the report in $TEMP_DIR/build/reports/tests/test/index.html"
