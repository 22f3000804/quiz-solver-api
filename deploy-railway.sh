#!/bin/bash
# Railway Deployment Helper Script
# This script will guide you through deploying to Railway

set -e

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║      RAILWAY DEPLOYMENT - STEP BY STEP GUIDE             ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ ERROR: .env file not found"
    echo "   Please create .env from .env.example first"
    exit 1
fi

# Load environment variables
source .env

echo "📋 Pre-Deployment Checklist:"
echo ""
echo "1️⃣  Environment Variables (from your .env)"
echo "   ✓ GROQ_API_KEY: ${GROQ_API_KEY:0:10}..."
echo "   ✓ STUDENT_EMAIL: $STUDENT_EMAIL"
echo "   ✓ STUDENT_SECRET: ***"
echo ""

# Check if Railway CLI is installed
echo "2️⃣  Checking Railway CLI..."
if ! command -v railway &> /dev/null; then
    echo "   ⚠️  Railway CLI not installed"
    echo ""
    echo "   Choose your deployment method:"
    echo ""
    echo "   A) Install Railway CLI and deploy via terminal (Recommended)"
    echo "   B) Deploy via GitHub + Railway Dashboard (Easier)"
    echo ""
    read -p "   Enter choice (A/B): " choice
    
    case $choice in
        [Aa]* )
            echo ""
            echo "   Installing Railway CLI..."
            npm install -g @railway/cli
            if [ $? -ne 0 ]; then
                echo "   ❌ Failed to install Railway CLI"
                echo "   Try: sudo npm install -g @railway/cli"
                exit 1
            fi
            echo "   ✅ Railway CLI installed"
            ;;
        [Bb]* )
            echo ""
            echo "╔═══════════════════════════════════════════════════════════╗"
            echo "║         DEPLOY VIA GITHUB (EASIEST METHOD)               ║"
            echo "╚═══════════════════════════════════════════════════════════╝"
            echo ""
            echo "Step 1: Push to GitHub"
            echo "─────────────────────────"
            echo ""
            read -p "Do you have a GitHub repository set up? (y/n): " has_repo
            
            if [[ $has_repo == [Yy]* ]]; then
                echo ""
                echo "Run these commands to push your code:"
                echo ""
                echo "  git add ."
                echo "  git commit -m 'Ready for Railway deployment'"
                echo "  git push"
                echo ""
                read -p "Press Enter when you've pushed to GitHub..."
            else
                echo ""
                echo "Create a GitHub repository first:"
                echo "  1. Go to https://github.com/new"
                echo "  2. Create a new repository"
                echo "  3. Run these commands:"
                echo ""
                echo "     git init"
                echo "     git add ."
                echo "     git commit -m 'Initial commit'"
                echo "     git branch -M main"
                echo "     git remote add origin <your-repo-url>"
                echo "     git push -u origin main"
                echo ""
                read -p "Press Enter when done..."
            fi
            
            echo ""
            echo "Step 2: Deploy on Railway"
            echo "─────────────────────────"
            echo ""
            echo "  1. Go to https://railway.app"
            echo "  2. Click 'Login' and sign in with GitHub"
            echo "  3. Click 'New Project'"
            echo "  4. Select 'Deploy from GitHub repo'"
            echo "  5. Choose your repository"
            echo "  6. Railway will auto-detect the Dockerfile"
            echo ""
            read -p "Press Enter when project is created..."
            
            echo ""
            echo "Step 3: Add Environment Variables"
            echo "──────────────────────────────────"
            echo ""
            echo "In Railway dashboard, go to Variables tab and add:"
            echo ""
            echo "  GROQ_API_KEY = $GROQ_API_KEY"
            echo "  STUDENT_EMAIL = $STUDENT_EMAIL"
            echo "  STUDENT_SECRET = $STUDENT_SECRET"
            echo "  NODE_ENV = production"
            echo "  HEADLESS = true"
            echo ""
            echo "  ⚠️  Do NOT set PORT (Railway sets it automatically)"
            echo ""
            read -p "Press Enter when variables are added..."
            
            echo ""
            echo "Step 4: Deploy!"
            echo "───────────────"
            echo ""
            echo "  Railway will automatically:"
            echo "  • Build your Docker image"
            echo "  • Deploy the container"
            echo "  • Assign a public URL"
            echo ""
            echo "  Wait for the build to complete (3-5 minutes)"
            echo ""
            read -p "Press Enter when deployment is complete..."
            
            echo ""
            echo "Step 5: Get Your URL"
            echo "────────────────────"
            echo ""
            echo "  1. In Railway dashboard, go to Settings"
            echo "  2. Look for 'Domains' section"
            echo "  3. Copy your app URL"
            echo ""
            read -p "Enter your Railway URL (e.g., https://yourapp.railway.app): " railway_url
            
            if [ ! -z "$railway_url" ]; then
                echo ""
                echo "Testing your deployment..."
                echo ""
                
                # Test health endpoint
                echo "  Testing health endpoint..."
                if curl -s "${railway_url}/health" | grep -q "healthy"; then
                    echo "  ✅ Health check passed"
                else
                    echo "  ⚠️  Health check failed - check Railway logs"
                fi
                
                echo ""
                echo "  Your API is deployed at: $railway_url"
                echo ""
                echo "  Test it with:"
                echo "  curl ${railway_url}/health"
                echo ""
            fi
            
            echo ""
            echo "╔═══════════════════════════════════════════════════════════╗"
            echo "║              DEPLOYMENT COMPLETE! 🎉                      ║"
            echo "╚═══════════════════════════════════════════════════════════╝"
            echo ""
            echo "Your Quiz Solver API is now live on Railway!"
            echo ""
            echo "Next steps:"
            echo "  • Test the health endpoint"
            echo "  • Submit a test quiz"
            echo "  • Monitor logs in Railway dashboard"
            echo "  • Submit your URL for evaluation"
            echo ""
            exit 0
            ;;
        * )
            echo "Invalid choice"
            exit 1
            ;;
    esac
else
    echo "   ✅ Railway CLI installed"
fi

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║         DEPLOY VIA RAILWAY CLI                            ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Login to Railway
echo "3️⃣  Logging in to Railway..."
echo ""
echo "   A browser window will open for authentication"
read -p "   Press Enter to continue..."
railway login

if [ $? -ne 0 ]; then
    echo "   ❌ Railway login failed"
    exit 1
fi
echo "   ✅ Logged in to Railway"
echo ""

# Initialize or link project
echo "4️⃣  Setting up Railway project..."
if [ -f .railway.json ]; then
    echo "   Project already linked"
else
    echo ""
    read -p "   Do you have an existing Railway project? (y/n): " has_project
    
    if [[ $has_project == [Yy]* ]]; then
        echo "   Run: railway link"
        railway link
    else
        echo "   Creating new project..."
        railway init
    fi
fi
echo "   ✅ Project ready"
echo ""

# Set environment variables
echo "5️⃣  Setting environment variables..."
railway variables set GROQ_API_KEY="$GROQ_API_KEY"
railway variables set STUDENT_EMAIL="$STUDENT_EMAIL"
railway variables set STUDENT_SECRET="$STUDENT_SECRET"
railway variables set NODE_ENV="production"
railway variables set HEADLESS="true"
echo "   ✅ Environment variables set"
echo ""

# Deploy
echo "6️⃣  Deploying to Railway..."
echo ""
echo "   This will:"
echo "   • Upload your code"
echo "   • Build Docker image"
echo "   • Deploy the container"
echo ""
read -p "   Press Enter to start deployment..."

railway up

if [ $? -ne 0 ]; then
    echo "   ❌ Deployment failed"
    echo "   Check Railway logs for details"
    exit 1
fi

echo ""
echo "   ✅ Deployment initiated"
echo ""

# Get URL
echo "7️⃣  Getting deployment URL..."
echo ""
RAILWAY_URL=$(railway domain 2>/dev/null || echo "")

if [ -z "$RAILWAY_URL" ]; then
    echo "   Generate a domain in Railway dashboard:"
    echo "   railway open"
    railway open
else
    echo "   Your app URL: https://$RAILWAY_URL"
fi
echo ""

# Test deployment
echo "8️⃣  Testing deployment..."
sleep 10  # Wait for deployment to be ready

if [ ! -z "$RAILWAY_URL" ]; then
    echo "   Testing health endpoint..."
    if curl -s "https://${RAILWAY_URL}/health" | grep -q "healthy"; then
        echo "   ✅ Health check passed"
    else
        echo "   ⚠️  Health check pending - deployment may still be in progress"
    fi
fi

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║              DEPLOYMENT COMPLETE! 🎉                      ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""
echo "Your Quiz Solver API is deployed!"
echo ""

if [ ! -z "$RAILWAY_URL" ]; then
    echo "URL: https://$RAILWAY_URL"
    echo ""
    echo "Test it:"
    echo "  curl https://${RAILWAY_URL}/health"
    echo ""
fi

echo "Useful commands:"
echo "  railway logs         # View logs"
echo "  railway status       # Check status"
echo "  railway open         # Open dashboard"
echo "  railway domain       # Get URL"
echo ""
echo "Next steps:"
echo "  • Monitor deployment in Railway dashboard"
echo "  • Test the quiz endpoint"
echo "  • Submit your URL for evaluation"
echo ""
