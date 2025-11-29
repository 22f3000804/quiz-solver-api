# Railway Deployment Guide

This project is optimized for deployment on Railway.app with full Playwright support.

## Quick Deploy to Railway

### Method 1: One-Click Deploy (GitHub)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Railway**
   - Visit [railway.app](https://railway.app)
   - Click "Start a New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway will auto-detect the Dockerfile

3. **Configure Environment Variables**
   
   In Railway dashboard, go to Variables tab and add:
   
   | Variable | Value | Required |
   |----------|-------|----------|
   | `GROQ_API_KEY` | Your Groq API key | ✅ |
   | `STUDENT_EMAIL` | Your IIT Madras email | ✅ |
   | `STUDENT_SECRET` | Your student secret | ✅ |
   | `NODE_ENV` | `production` | ✅ |
   | `HEADLESS` | `true` | ✅ |
   | `PORT` | Auto-assigned by Railway | ⚠️ Auto-set |

4. **Deploy**
   - Railway will automatically build and deploy
   - Get your public URL from the Settings tab

### Method 2: Railway CLI

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize new project
railway init

# Add environment variables
railway variables set GROQ_API_KEY="your-groq-api-key"
railway variables set STUDENT_EMAIL="your-email@ds.study.iitm.ac.in"
railway variables set STUDENT_SECRET="your-secret-key"
railway variables set NODE_ENV="production"
railway variables set HEADLESS="true"

# Deploy
railway up

# Get deployment URL
railway domain
```

## Configuration Files

This project includes Railway-specific configuration:

- **`railway.json`**: Deployment configuration (Docker builder)
- **`nixpacks.toml`**: Alternative Nix-based build (if Docker not used)
- **`Procfile`**: Process definition for Railway
- **`.dockerignore`**: Optimizes Docker build size
- **`Dockerfile`**: Playwright-compatible container

## Build System Options

Railway supports two build methods:

### Option A: Dockerfile (Default - Recommended)
- Uses official Playwright Docker image
- Includes all Chromium dependencies
- Configured in `railway.json`
- **Best for browser automation projects**

### Option B: Nixpacks
- Railway's native build system
- Configured in `nixpacks.toml`
- Lighter weight but may need tuning
- Switch by removing `railway.json`

## Monitoring Your Deployment

### View Logs
```bash
railway logs
```

Or view in Railway dashboard → Deployments → View Logs

### Check Health
```bash
curl https://your-app.railway.app/health
```

### Test Quiz Endpoint
```bash
curl -X POST https://your-app.railway.app/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@ds.study.iitm.ac.in",
    "secret": "your-secret-key",
    "url": "https://quiz-url.com/start"
  }'
```

## Troubleshooting

### Build Fails
- Check Railway build logs
- Ensure all environment variables are set
- Verify Dockerfile builds locally: `docker build -t test .`

### Browser Launch Fails
- Ensure using Dockerfile build (not Nixpacks)
- Check `HEADLESS=true` is set
- Verify memory allocation (Railway provides adequate memory)

### Timeout Issues
- Railway has generous timeouts (not like AWS Lambda)
- Check quiz complexity and 3-minute limit
- Review logs for specific errors

### Port Binding Issues
- Railway auto-assigns PORT environment variable
- Server correctly uses `process.env.PORT || 3000`
- Don't override PORT in Railway variables

## Cost Considerations

Railway offers:
- **Hobby Plan**: $5/month + usage
- **Free Trial**: $5 credit for new users
- **Usage-Based**: Pay for what you use

This project typically uses:
- ~1GB RAM during quiz solving
- Minimal CPU when idle
- Low data transfer

## Auto-Deploy on Git Push

Once connected to GitHub, Railway automatically:
1. Detects new commits to main branch
2. Builds new Docker image
3. Deploys to production
4. Zero downtime deployment

## Custom Domain (Optional)

1. Go to Railway dashboard → Settings
2. Click "Generate Domain" or "Add Custom Domain"
3. Follow DNS configuration steps
4. SSL is automatic and free

## Support

- Railway Docs: https://docs.railway.app
- Railway Discord: https://discord.gg/railway
- Project Issues: https://github.com/your-repo/issues

## Comparison with Other Platforms

| Feature | Railway | AWS EB | Heroku |
|---------|---------|--------|--------|
| Setup Time | ⚡ 5 min | 🕐 15-30 min | ⚡ 5 min |
| Playwright Support | ✅ Excellent | ⚠️ Needs config | ⚠️ Buildpack needed |
| Auto-Deploy | ✅ Yes | ⚠️ CLI needed | ✅ Yes |
| Pricing | 💰 $5/month | 💰💰 $20+/month | 💰💰 $7+/month |
| Free Tier | ✅ $5 credit | ❌ No | ⚠️ Limited |
| Docker Support | ✅ Native | ✅ Native | ⚠️ Container Registry |

**Recommended:** Railway for this project due to excellent Docker/Playwright support and simple deployment.
