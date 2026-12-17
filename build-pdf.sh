#!/usr/bin/env bash
set -euo pipefail

readonly CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
readonly PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
readonly OUTPUT_DIR="$PROJECT_DIR/out"
readonly OUTPUT_FILE="$OUTPUT_DIR/Amir-Alami-CV.pdf"

mkdir -p "$OUTPUT_DIR"

"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$OUTPUT_FILE" "file://$PROJECT_DIR/index.html"

echo "Built $OUTPUT_FILE"
