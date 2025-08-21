#!/bin/bash

# Infrabel Design System V3 - Changelog Generation Script
# This script generates changelogs for all packages in the monorepo

set -e

echo "🚀 Starting changelog generation for Infrabel Design System V3..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the root directory
if [ ! -f "package.json" ] || [ ! -d "1-infrabel-designsystem" ]; then
    print_error "Please run this script from the root directory of the Design System V3 project"
    exit 1
fi

# Check if git is available and we're in a git repository
if ! command -v git &> /dev/null; then
    print_error "Git is required but not installed"
    exit 1
fi

if [ ! -d ".git" ]; then
    print_error "Not in a git repository"
    exit 1
fi

# Check for uncommitted changes
if ! git diff --quiet || ! git diff --cached --quiet; then
    print_warning "You have uncommitted changes. It's recommended to commit them before generating changelog."
    read -p "Do you want to continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Main changelog generation function
generate_changelog() {
    local package_path="$1"
    local package_name="$2"
    
    print_status "Generating changelog for $package_name..."
    
    cd "$package_path"
    
    # Check if package.json exists
    if [ ! -f "package.json" ]; then
        print_warning "No package.json found in $package_path, skipping..."
        cd - > /dev/null
        return
    fi
    
    # Check if standard-version is available (check root level first)
    if command -v standard-version &> /dev/null || npm list standard-version &> /dev/null || (cd ../../.. && npm list standard-version &> /dev/null) 2>/dev/null; then
        print_status "Using standard-version for $package_name..."
        
        # First, let's see what standard-version would do
        if npx standard-version --dry-run > /tmp/standard-version-dry-run.log 2>&1; then
            print_status "Standard-version detected changes for $package_name"
            
            # Generate the changelog without version bump and commit
            npx standard-version --skip.bump --skip.commit --skip.tag 2>/dev/null || {
                print_warning "Standard-version failed, trying alternative approach for $package_name"
                generate_basic_changelog
            }
        else
            print_warning "Standard-version found no changes for $package_name, generating basic changelog"
            generate_basic_changelog
        fi
    else
        # Fallback: Generate basic changelog from git log
        print_warning "standard-version not available, generating basic changelog for $package_name"
        generate_basic_changelog
    fi
    
    cd - > /dev/null
    print_success "Completed changelog generation for $package_name"
}

# Fallback function for basic changelog generation
generate_basic_changelog() {
    local changelog_file="CHANGELOG.md"
    local temp_file="CHANGELOG.tmp"
    
    # Get current version from package.json
    local current_version=$(node -p "require('./package.json').version" 2>/dev/null || echo "unknown")
    
    # Get the latest tag to determine what's new
    local last_tag=$(git describe --tags --abbrev=0 2>/dev/null || echo "")
    local commit_range=""
    
    if [ -n "$last_tag" ]; then
        commit_range="$last_tag..HEAD"
        print_status "Generating changelog from $last_tag to HEAD"
    else
        commit_range="--since=\"1 month ago\""
        print_status "No tags found, generating changelog from last month"
    fi
    
    # Generate basic changelog header
    cat > "$temp_file" << EOF
# Changelog

All notable changes to this project will be documented in this file.

## [$current_version] - $(date +%Y-%m-%d)

EOF

    # Count commits in each category
    local feat_count=$(eval "git log $commit_range --oneline --grep=\"^feat\" --grep=\"^\\*\\*.*:\\*\\*\" --grep=\"^\\* \" --extended-regexp -i" | wc -l 2>/dev/null || echo "0")
    local fix_count=$(eval "git log $commit_range --oneline --grep=\"^fix\" --grep=\"^\\* \" --extended-regexp -i" | wc -l 2>/dev/null || echo "0")
    
    # Add Features section
    echo "### Features" >> "$temp_file"
    eval "git log $commit_range --oneline --grep=\"^feat\" --grep=\"^\\*\\*.*:\\*\\*\" --grep=\"dropdown component\" --grep=\"^\\* \" --extended-regexp -i --pretty=\"format:- %s (%h)\"" >> "$temp_file" 2>/dev/null || true
    
    # Add some common feature patterns
    eval "git log $commit_range --oneline --grep=\"component\" --grep=\"^\\*\\*\" --extended-regexp -i --pretty=\"format:- %s (%h)\"" | head -10 >> "$temp_file" 2>/dev/null || true
    
    echo "" >> "$temp_file"
    echo "### Bug Fixes" >> "$temp_file"
    
    # Add bug fixes
    eval "git log $commit_range --oneline --grep=\"^fix\" --grep=\"^\\* \" --extended-regexp -i --pretty=\"format:- %s (%h)\"" >> "$temp_file" 2>/dev/null || true
    
    # Add other fixes
    eval "git log $commit_range --oneline --grep=\"\\bfix\\b\" --extended-regexp -i --pretty=\"format:- %s (%h)\"" | head -10 >> "$temp_file" 2>/dev/null || true
    
    echo "" >> "$temp_file"
    echo "### Other Changes" >> "$temp_file"
    
    # Add other significant commits
    eval "git log $commit_range --oneline --grep=\"^style\" --grep=\"^doc\" --grep=\"^refactor\" --extended-regexp -i --pretty=\"format:- %s (%h)\"" | head -15 >> "$temp_file" 2>/dev/null || true
    
    # If changelog exists, append old content
    if [ -f "$changelog_file" ]; then
        echo "" >> "$temp_file"
        echo "---" >> "$temp_file"
        echo "" >> "$temp_file"
        echo "## Previous Releases" >> "$temp_file"
        echo "" >> "$temp_file"
        tail -n +3 "$changelog_file" >> "$temp_file" 2>/dev/null || true
    fi
    
    mv "$temp_file" "$changelog_file"
    print_success "Generated basic changelog with $feat_count features and $fix_count fixes"
}

# Define packages to process
declare -A packages=(
    ["./"]="Root (Design System V3)"
    ["1-infrabel-designsystem/"]="Core Design System"
    ["2-infrabel-theme-primeng/infrabel-theme-primeng-v17/"]="PrimeNG Theme"
    ["3-infrabel-components-angular/infrabel-components-angular-v17/"]="Angular Components v17"
    ["3-infrabel-components-angular/infrabel-components-angular-v18/"]="Angular Components v18"
    ["4-infrabel-theme-bootstrap/infrabel-theme-bootstrap-v5/"]="Bootstrap Theme"
)

# Process packages based on command line arguments
if [ $# -eq 0 ]; then
    # Generate for all packages
    print_status "Generating changelogs for all packages..."
    
    for package_path in "${!packages[@]}"; do
        if [ -d "$package_path" ]; then
            generate_changelog "$package_path" "${packages[$package_path]}"
        else
            print_warning "Directory $package_path not found, skipping..."
        fi
    done
else
    # Generate for specific package
    case "$1" in
        "root"|"all")
            for package_path in "${!packages[@]}"; do
                if [ -d "$package_path" ]; then
                    generate_changelog "$package_path" "${packages[$package_path]}"
                fi
            done
            ;;
        "designsystem"|"core")
            generate_changelog "1-infrabel-designsystem/" "Core Design System"
            ;;
        "theme"|"primeng")
            generate_changelog "2-infrabel-theme-primeng/infrabel-theme-primeng-v17/" "PrimeNG Theme"
            ;;
        "components"|"angular")
            generate_changelog "3-infrabel-components-angular/infrabel-components-angular-v18/" "Angular Components v18"
            ;;
        "bootstrap")
            generate_changelog "4-infrabel-theme-bootstrap/infrabel-theme-bootstrap-v5/" "Bootstrap Theme"
            ;;
        *)
            print_error "Unknown package: $1"
            echo "Available options: root, designsystem, theme, components, bootstrap"
            exit 1
            ;;
    esac
fi

print_success "🎉 Changelog generation completed!"
print_status "You can now review the generated CHANGELOG.md files in each package directory"
print_status "Remember to commit the changelog updates if you're satisfied with them"
