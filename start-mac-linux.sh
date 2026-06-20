#!/usr/bin/env bash
# ============================================================
#   Blanco Bake Shop - macOS / Linux one-click launcher
#   Run from terminal:  ./start-mac-linux.sh
#   Or make it double-clickable via Finder (Get Info → Open with → Terminal)
# ============================================================

set -e

cd "$(dirname "$0")"

echo ""
echo "  ============================================"
echo "    Blanco Bake Shop - Local Server Launcher"
echo "  ============================================"
echo ""

# Check Node.js
if ! command -v node >/dev/null 2>&1; then
  echo "  [ERROR] Node.js is not installed."
  echo ""
  echo "  Install it from https://nodejs.org (LTS version recommended)"
  echo "  Or with Homebrew on macOS:  brew install node"
  echo "  Or on Ubuntu/Debian:        sudo apt install nodejs npm"
  echo ""
  read -p "  Press Enter to exit..."
  exit 1
fi

echo "  [OK] Node.js found: $(node --version)"
echo ""

# Install dependencies if missing
if [ ! -d "node_modules" ]; then
  echo "  [STEP 1/3] Installing dependencies (first time only, ~2 minutes)..."
  echo ""
  npm install
  echo ""
else
  echo "  [STEP 1/3] Dependencies already installed. Skipping."
  echo ""
fi

# Initialize database if missing
if [ ! -f "prisma/blanco.db" ]; then
  echo "  [STEP 2/3] Initializing SQLite database..."
  npm run db:push
  echo ""
else
  echo "  [STEP 2/3] Database already exists. Skipping."
  echo ""
fi

# Start dev server
echo "  [STEP 3/3] Starting dev server..."
echo ""
echo "  ============================================"
echo "   Open your browser to: http://localhost:3000"
echo "   Press Ctrl + C in this window to stop."
echo "  ============================================"
echo ""

npm run dev
