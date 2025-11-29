# Railway Deployment - Quick Start

This project is now **Railway-ready** for instant deployment! 🚀

## What's Been Added

### Configuration Files
- ✅ `railway.json` - Railway deployment configuration
- ✅ `nixpacks.toml` - Alternative Nix-based builder
- ✅ `Procfile` - Process definition
- ✅ `.dockerignore` - Optimized Docker builds
- ✅ Updated `Dockerfile` - Railway-compatible PORT handling

### Documentation
- ✅ `RAILWAY_DEPLOY.md` - Comprehensive deployment guide
- ✅ `RAILWAY_CHECKLIST.md` - Step-by-step deployment checklist
- ✅ Updated `README.md` - Railway deployment section added

### Code Updates
- ✅ `package.json` - Added npm version requirement
- ✅ `.gitignore` - Updated to track Railway config files

## Deploy in 5 Minutes

### Option 1: GitHub Deploy (Easiest)
1. Push to GitHub: `git push`
2. Go to https://railway.app
3. Click "Deploy from GitHub repo"
4. Add environment variables:
   - `GROQ_API_KEY`
   - `STUDENT_EMAIL`
   - `STUDENT_SECRET`
   - `NODE_ENV=production`
   - `HEADLESS=true`
5. Done! Railway auto-deploys ✨

### Option 2: Railway CLI
```bash
npm install -g @railway/cli
railway login
railway init
railway variables set GROQ_API_KEY="your-key"
railway variables set STUDENT_EMAIL="your-email"
railway variables set STUDENT_SECRET="your-secret"
railway variables set NODE_ENV="production"
railway variables set HEADLESS="true"
railway up
```

## Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `GROQ_API_KEY` | Your Groq API key | `gsk_...` |
| `STUDENT_EMAIL` | IIT Madras email | `user@ds.study.iitm.ac.in` |
| `STUDENT_SECRET` | Student secret | `your-secret-key` |
| `NODE_ENV` | Environment | `production` |
| `HEADLESS` | Browser mode | `true` |

⚠️ **Note**: `PORT` is automatically set by Railway - don't override it!

## Verify Deployment

```bash
# Health check
curl https://your-app.railway.app/health

# Test quiz endpoint
curl -X POST https://your-app.railway.app/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@ds.study.iitm.ac.in",
    "secret": "your-secret",
    "url": "https://quiz-url.com"
  }'
```

## Why Railway?

✅ **5-minute setup** vs 30+ min on AWS  
✅ **Native Playwright support** - no config needed  
✅ **Auto-deploy** on git push  
✅ **$5/month** vs $20+ on AWS  
✅ **Free trial** with $5 credit  
✅ **Zero downtime** deployments  
✅ **Built-in monitoring** and logs  

## Support & Resources

📖 **Full Guide**: [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md)  
✅ **Checklist**: [RAILWAY_CHECKLIST.md](RAILWAY_CHECKLIST.md)  
📚 **Railway Docs**: https://docs.railway.app  
💬 **Railway Discord**: https://discord.gg/railway  

## Build System

This project uses **Docker** by default (recommended for Playwright):
- Based on official Playwright image
- Includes all Chromium dependencies
- Tested and production-ready

Alternative: Remove `railway.json` to use Nixpacks (configured in `nixpacks.toml`)

## Troubleshooting

**Build fails?**
- Check environment variables are set
- Verify locally: `docker build -t test .`

**Browser issues?**
- Ensure using Dockerfile (not Nixpacks)
- Verify `HEADLESS=true`

**Port binding errors?**
- Don't set PORT manually in Railway
- Railway auto-assigns it

**Need help?**
- Check Railway logs: `railway logs`
- Review [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md)
- Open an issue on GitHub

---

**Status**: ✅ Ready for Railway Deployment  
**Last Updated**: November 2025  
**Platform**: Railway.app  
**Build Time**: ~3-5 minutes  
**Estimated Cost**: $5-10/month  
