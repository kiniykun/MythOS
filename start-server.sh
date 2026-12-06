#!/bin/sh
cd "$(dirname "$0")/server" || exit 1
node server.js
