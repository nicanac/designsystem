#!/bin/bash
set -euo pipefail

echo "=========================================="
echo "  Starting Infrabel Design System Build  "
echo "=========================================="
echo ""
echo "This script will:"
echo "  1. Check and install dependencies in all required folders"
echo "  2. Build necessary artifacts"
echo "  3. Launch development servers in separate tabs"
echo ""

BASE_DIR=$(pwd)

function ensure_node_version() {
  if ! command -v node >/dev/null 2>&1; then
    echo "Error: Node.js is not installed. Please install a version between 20.0 and 20.99." >&2
    exit 1
  fi

  local raw_version
  raw_version=$(node --version 2>/dev/null | sed 's/^v//')
  local major minor
  major=${raw_version%%.*}
  minor=${raw_version#*.}
  minor=${minor%%.*}

  if [ "$major" != "20" ]; then
    echo "Error: Node.js version $raw_version detected. Please use a version between 20.0 and 20.99." >&2
    exit 1
  fi

  if [ "$minor" -gt 99 ]; then
    echo "Error: Node.js version $raw_version detected. Please use a version between 20.0 and 20.99." >&2
    exit 1
  fi

  echo ">> Node.js version $raw_version detected"
}

function ensure_dependencies() {
  local directory="$1"
  local package_json="$directory/package.json"
  local lock_file="$directory/package-lock.json"

  # Check if package.json exists
  if [ ! -f "$package_json" ]; then
    echo ">> Warning: No package.json found in $directory"
    return
  fi

  # Install if node_modules doesn't exist OR if package-lock.json is newer than node_modules
  if [ ! -d "$directory/node_modules" ]; then
    echo ">> Installing dependencies in $directory (node_modules not found)"
    (cd "$directory" && npm install)
  elif [ -f "$lock_file" ] && [ "$lock_file" -nt "$directory/node_modules" ]; then
    echo ">> Installing dependencies in $directory (package-lock.json updated)"
    (cd "$directory" && npm install)
  else
    echo ">> Dependencies already installed in $directory"
  fi
}

# Ensure vsts-npm-auth is installed and .npmrc is present for private feed auth
function ensure_npm_auth() {
  local pkg_dir="$BASE_DIR/3-infrabel-components-angular/infrabel-components-angular-v18"
  local npmrc_file="$pkg_dir/.npmrc"

  # Install vsts-npm-auth globally if missing
  if ! command -v vsts-npm-auth >/dev/null 2>&1; then
    echo ">> Installing vsts-npm-auth globally"
    npm i -g vsts-npm-auth || echo "Warning: failed to install vsts-npm-auth (you may need to run this script with sufficient privileges)"
  else
    echo ">> vsts-npm-auth already installed"
  fi

  # Create or ensure .npmrc contains required lines
  if [ ! -f "$npmrc_file" ] || ! grep -q "@infrabel:registry" "$npmrc_file"; then
    echo ">> Creating/updating $npmrc_file with Infrabel registry settings"
    mkdir -p "$(dirname "$npmrc_file")"
    cat > "$npmrc_file" <<'NPMRC'
@infrabel:registry=https://pkgs.dev.azure.com/INFRABEL/a1831-ds/_packaging/a1831-dsv3-feed/npm/registry/
registry=https://registry.npmjs.org/
@infrabel:always-auth=true
NPMRC
  else
    echo ">> .npmrc already contains Infrabel registry settings"
  fi

  # Attempt to generate token (idempotent). Do not fail the whole script if this step fails.
  if [ -x "$(command -v vsts-npm-auth)" ]; then
    echo ">> Running vsts-npm-auth to generate authentication token"
    (cd "$pkg_dir" && vsts-npm-auth -config .npmrc) || echo "Warning: vsts-npm-auth failed (check your network/credentials)"
  else
    echo "Warning: vsts-npm-auth not available to run token generation"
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

# Verify Node.js version before proceeding
ensure_node_version

# Ensure npm authentication is configured
ensure_npm_auth

# Ensure workspace dependencies are ready
ensure_dependencies "$BASE_DIR"
ensure_dependencies "$BASE_DIR/1-infrabel-designsystem"
ensure_dependencies "$BASE_DIR/2-infrabel-theme-primeng/infrabel-theme-primeng-v17"
ensure_dependencies "$BASE_DIR/3-infrabel-components-angular/infrabel-components-angular-v18"

# Prebuild packages so downstream watchers have assets immediately
ensure_build_artifact "$BASE_DIR/1-infrabel-designsystem" "dist/styles.scss" "npm run buildForWebsite"
ensure_build_artifact "$BASE_DIR/2-infrabel-theme-primeng" "dist/infrabel-theme-primeng-v17/infrabel-common.scss" "cd infrabel-theme-primeng-v17 && npm run buildForWebsite"

echo ""
echo "=========================================="
echo "  Launching development servers...        "
echo "=========================================="
echo ""

# Design system
new_tab "Design system" "cd $BASE_DIR/1-infrabel-designsystem; chmod +x run.sh; ./run.sh"

# Infrabel PrimeNG custom theme
new_tab "PrimeNG custom theme" "cd $BASE_DIR/2-infrabel-theme-primeng/infrabel-theme-primeng-v17; chmod +x run.sh; ./run.sh"

# Demo app
new_tab "Demo app" "cd $BASE_DIR/3-infrabel-components-angular/infrabel-components-angular-v18; chmod +x run.sh; ./run.sh"
