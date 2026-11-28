#!/bin/sh
cd "$(dirname "$0")/server" || exit 1
[ -d node_modules ] || npm install --omit=dev --no-audit --no-fund   # SoundCloud for Music
node server.js
