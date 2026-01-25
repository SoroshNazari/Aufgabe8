#!/bin/bash
# Script to run tests with coverage bypassing the colon-in-path issue
TEMP_DIR="/tmp/comasys-backend-test"
echo "Copying project to $TEMP_DIR..."
rm -rf "$TEMP_DIR"
cp -R "$(pwd)" "$TEMP_DIR"
cd "$TEMP_DIR"
echo "Running tests with coverage..."
chmod +x gradlew
./gradlew test jacocoTestReport
echo ""
echo "Tests finished."
echo "Coverage report: $TEMP_DIR/build/reports/jacoco/test/html/index.html"
echo "Test report: $TEMP_DIR/build/reports/tests/test/index.html"
