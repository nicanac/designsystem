#!/bin/bash
set -euo pipefail

BASE_DIR=$(pwd)

function ensure_dependencies() {
  local directory="$1"
  local lock_file="$directory/package-lock.json"

  if [ ! -d "$directory/node_modules" ] || { [ -f "$lock_file" ] && [ "$lock_file" -nt "$directory/node_modules" ]; }; then
    echo ">> Installing dependencies in $directory"
    (cd "$directory" && npm install)
  fi
}

function ensure_build_artifact() {
  local directory="$1"
  local artifact="$2"
  local build_command="$3"

  if [ ! -e "$directory/$artifact" ]; then
    echo ">> Bootstrapping build in $directory"
    (cd "$directory" && eval "$build_command")
  fi
}

function new_tab() {
  local tab_name=$1
  local command=$2
  osascript \
    -e "tell application \"Terminal\"" \
    -e "tell application \"System Events\" to keystroke \"t\" using {command down}" \
    -e "do script \"printf '\\e]1;$tab_name\\a'; $command\" in front window" \
    -e "end tell" > /dev/null
}

# Ensure workspace dependencies are ready
ensure_dependencies "$BASE_DIR"
ensure_dependencies "$BASE_DIR/1-infrabel-designsystem"
ensure_dependencies "$BASE_DIR/2-infrabel-theme-primeng/infrabel-theme-primeng-v17"
ensure_dependencies "$BASE_DIR/3-infrabel-components-angular/infrabel-components-angular-v18"

# Prebuild packages so downstream watchers have assets immediately
ensure_build_artifact "$BASE_DIR/1-infrabel-designsystem" "dist/styles.scss" "npm run buildForWebsite"
ensure_build_artifact "$BASE_DIR/2-infrabel-theme-primeng" "dist/infrabel-theme-primeng-v17/infrabel-common.scss" "cd infrabel-theme-primeng-v17 && npm run buildForWebsite"

# Design system
new_tab "Design system" "cd $BASE_DIR/1-infrabel-designsystem; chmod +x run.sh; ./run.sh"

# Infrabel PrimeNG custom theme
new_tab "PrimeNG custom theme" "cd $BASE_DIR/2-infrabel-theme-primeng/infrabel-theme-primeng-v17; chmod +x run.sh; ./run.sh"

# Demo app
new_tab "Demo app" "cd $BASE_DIR/3-infrabel-components-angular/infrabel-components-angular-v18; chmod +x run.sh; ./run.sh"
