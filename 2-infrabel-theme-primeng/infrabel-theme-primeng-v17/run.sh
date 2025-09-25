#!/bin/bash
set -euo pipefail

if [ ! -d "node_modules" ] || { [ -f "package-lock.json" ] && [ "package-lock.json" -nt "node_modules" ]; }; then
	echo ">> Installing dependencies for @infrabel/infrabel-theme-primeng"
	npm install
fi

npm run buildForDev