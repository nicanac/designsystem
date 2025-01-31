#!/bin/bash

BASE_DIR=$(pwd)

function new_tab() {
  TAB_NAME=$1
  COMMAND=$2
  osascript \
    -e "tell application \"Terminal\"" \
    -e "tell application \"System Events\" to keystroke \"t\" using {command down}" \
    -e "do script \"printf '\\\e]1;$TAB_NAME\\\a'; $COMMAND\" in front window" \
    -e "end tell" > /dev/null
}

# Design system
new_tab "Design system" "cd $BASE_DIR/1-infrabel-designsystem; chmod +x run.sh; ./run.sh"

# Infrabel PrimeNG custom theme
new_tab "PrimeNG custom theme" "cd $BASE_DIR/2-infrabel-theme-primeng/infrabel-theme-primeng-v17; chmod +x run.sh; ./run.sh"

# Demo app
new_tab "Demo app" "cd $BASE_DIR/3-infrabel-components-angular/infrabel-components-angular-v19; chmod +x run.sh; ./run.sh"
