#!/bin/bash

# AL Practicals - Development Server Launcher
# This script starts the Next.js development server for local testing

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║                                                            ║${NC}"
echo -e "${BLUE}║   ${GREEN}AL Practicals - Sri Lankan A/L Physics & Chemistry${BLUE}      ║${NC}"
echo -e "${BLUE}║   ${NC}Interactive Practicals Platform${BLUE}                          ║${NC}"
echo -e "${BLUE}║                                                            ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Get the directory where the script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Node modules not found. Installing dependencies...${NC}"
    npm install
    if [ $? -ne 0 ]; then
        echo -e "\033[0;31mFailed to install dependencies. Please check your npm configuration.${NC}"
        exit 1
    fi
    echo ""
fi

# Check if .next build exists (optional - for faster startup)
if [ ! -d ".next" ]; then
    echo -e "${YELLOW}No build found. Building the project first...${NC}"
    npm run build
    if [ $? -ne 0 ]; then
        echo -e "\033[0;31mBuild failed. Please check for errors above.${NC}"
        exit 1
    fi
    echo ""
fi

echo -e "${GREEN}Starting development server...${NC}"
echo ""
echo -e "The website will be available at:"
echo -e "  ${BLUE}➜  Local:   ${NC}http://localhost:3000"
echo -e "  ${BLUE}➜  Network: ${NC}http://$(hostname -I | awk '{print $1}'):3000"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop the server${NC}"
echo ""
echo "────────────────────────────────────────────────────────────────"
echo ""

# Start the development server
npm run dev
