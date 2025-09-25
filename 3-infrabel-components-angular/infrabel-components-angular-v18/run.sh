#!/bin/bash
set -euo pipefail

if [ ! -d "node_modules" ] || { [ -f "package-lock.json" ] && [ "package-lock.json" -nt "node_modules" ]; }; then
	echo ">> Installing dependencies for infrabel-components-angular"
	npm install
fi

npm run start