#!/bin/bash
# Quick test runner for Quiz Solver API

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║      QUIZ SOLVER API - QUICK TEST                        ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ ERROR: .env file not found"
    echo "   Please create .env from .env.example:"
    echo "   cp .env.example .env"
    echo "   Then edit .env with your credentials"
    exit 1
fi

# Check if node_modules exists
if [ ! -d node_modules ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ ERROR: npm install failed"
        exit 1
    fi
fi

# Check if server is running
echo "🔍 Checking if server is running..."
if curl -s http://localhost:3000/health > /dev/null 2>&1; then
    echo "✅ Server is running"
else
    echo "⚠️  Server not detected at http://localhost:3000"
    echo ""
    echo "Please start the server in another terminal:"
    echo "   npm start"
    echo ""
    echo "Then run this script again."
    exit 1
fi

echo ""
echo "Running endpoint tests..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
node test-local.js

if [ $? -eq 0 ]; then
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "Running demo quiz test..."
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    node test-demo.js
fi

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                  TESTING COMPLETE                         ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""
echo "Next steps:"
echo "  1. Review test results above"
echo "  2. Check server logs for quiz processing"
echo "  3. If all tests pass, deploy to Railway!"
echo ""
