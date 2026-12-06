#!/bin/sh
# One-time setup in the kit folder. Needs Node 20+, Python 3 and ffmpeg.
set -e
cd "$(dirname "$0")"
npm install --silent
# Chromium for Playwright (skipped if a Playwright browser is already installed on this machine)
node -e "require('playwright').chromium.launch().then(b=>b.close())" 2>/dev/null || npx playwright install chromium
python3 -c "import numpy, scipy" 2>/dev/null || pip install numpy scipy || pip install --break-system-packages numpy scipy
command -v ffmpeg >/dev/null || echo "ffmpeg is missing: install it (apt install ffmpeg / brew install ffmpeg)"
echo "kit ready"
