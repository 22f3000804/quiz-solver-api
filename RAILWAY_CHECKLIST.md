# Railway Deployment Checklist

Use this checklist to ensure your deployment is successful.

## Pre-Deployment

- [ ] All code is committed to Git
- [ ] `.env.example` exists with all required variables documented
- [ ] No secrets in `.env` are committed (check with `git log -p .env`)
- [ ] `package.json` has correct Node.js version (>=22.0.0)
- [ ] Dependencies are up to date (`npm outdated`)
- [ ] Project builds locally (`docker build -t test .`)
- [ ] Tests pass locally (if applicable)

## Railway Setup

- [ ] Railway account created at https://railway.app
- [ ] GitHub repository is public or Railway has access
- [ ] New Railway project created
- [ ] Project linked to GitHub repository

## Environment Variables

Configure these in Railway dashboard → Variables:

### Required Variables
- [ ] `GROQ_API_KEY` - Get from https://console.groq.com
- [ ] `STUDENT_EMAIL` - Your IIT Madras email
- [ ] `STUDENT_SECRET` - Your student secret key
- [ ] `NODE_ENV` - Set to `production`
- [ ] `HEADLESS` - Set to `true`

### Auto-Set by Railway
- [ ] `PORT` - Automatically assigned (do NOT set manually)

## Deployment Configuration

- [ ] `railway.json` exists (Docker build configuration)
- [ ] `Dockerfile` exists and builds successfully
- [ ] `.dockerignore` excludes unnecessary files
- [ ] `Procfile` exists with start command
- [ ] `nixpacks.toml` exists (alternative builder)

## First Deployment

- [ ] Pushed code to GitHub main branch
- [ ] Railway detected new commit
- [ ] Build started in Railway dashboard
- [ ] Build completed successfully (check logs)
- [ ] Deployment is live (status shows "Active")
- [ ] Public URL is accessible

## Post-Deployment Testing

### Health Check
```bash
curl https://your-app.railway.app/health
```
- [ ] Returns 200 OK
- [ ] Response includes `"status": "healthy"`

### API Info
```bash
curl https://your-app.railway.app/
```
- [ ] Returns API information
- [ ] Shows correct version (2.0.0)
- [ ] Lists all capabilities

### Quiz Endpoint Test
```bash
curl -X POST https://your-app.railway.app/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@ds.study.iitm.ac.in",
    "secret": "your-secret-key",
    "url": "https://test-quiz-url.com/start"
  }'
```
- [ ] Returns 200 or appropriate status
- [ ] Request is accepted
- [ ] Check Railway logs for processing

## Monitoring

- [ ] Railway logs are accessible
- [ ] No errors in deployment logs
- [ ] Application logs show successful startup
- [ ] Browser pre-launch completed successfully
- [ ] Memory usage is within limits (~1-2GB)

## Domain Setup (Optional)

- [ ] Custom domain configured in Railway
- [ ] DNS records updated
- [ ] SSL certificate provisioned automatically
- [ ] Domain is accessible via HTTPS

## Optimization Checklist

- [ ] Deployment uses Dockerfile (recommended for Playwright)
- [ ] `.dockerignore` minimizes build context
- [ ] Production dependencies only (`npm install --omit=dev`)
- [ ] Health checks respond quickly (<100ms)
- [ ] Logs are clean (no excessive warnings)

## Troubleshooting

If deployment fails, check:

### Build Issues
- [ ] Review Railway build logs
- [ ] Test Docker build locally: `docker build -t test .`
- [ ] Verify all dependencies install: `npm ci`
- [ ] Check Node.js version matches requirements

### Runtime Issues
- [ ] Check environment variables are set correctly
- [ ] Review application logs in Railway
- [ ] Verify GROQ_API_KEY is valid
- [ ] Ensure PORT is not manually set
- [ ] Check memory limits (should be adequate on Railway)

### Browser Issues
- [ ] Confirm using Dockerfile (not Nixpacks)
- [ ] Verify HEADLESS=true is set
- [ ] Check Playwright is installed in Docker image
- [ ] Review browser launch logs

## Security Checklist

- [ ] No API keys in code
- [ ] All secrets in environment variables
- [ ] `.env` is in `.gitignore`
- [ ] `.env.example` has no real values
- [ ] HTTPS is enabled (automatic on Railway)
- [ ] Credentials validation works (403 on wrong secret)

## Maintenance

### Regular Tasks
- [ ] Monitor logs weekly
- [ ] Check for dependency updates monthly
- [ ] Review Railway usage and costs
- [ ] Test quiz endpoint periodically
- [ ] Backup environment variables

### Before Updates
- [ ] Test changes locally
- [ ] Review Railway deployment preview
- [ ] Check build logs for warnings
- [ ] Verify health endpoint after deploy

## Documentation

- [ ] README.md updated with Railway instructions
- [ ] RAILWAY_DEPLOY.md provides detailed guide
- [ ] .env.example lists all required variables
- [ ] API endpoints documented
- [ ] Troubleshooting guide available

## Success Criteria

✅ Your deployment is successful when:

1. Railway shows "Active" status
2. Public URL loads API info page
3. `/health` endpoint returns healthy status
4. POST `/quiz` accepts valid requests
5. Logs show no errors
6. Browser launches successfully (check logs)
7. Quiz solving completes within timeout
8. Auto-deploy works on git push

## Support Resources

- **Railway Docs**: https://docs.railway.app
- **Railway Discord**: https://discord.gg/railway
- **Playwright Docs**: https://playwright.dev
- **Groq API**: https://console.groq.com/docs
- **Project Issues**: GitHub Issues tab

---

## Quick Reference

### Railway CLI Commands
```bash
railway login              # Login to Railway
railway init               # Initialize project
railway link               # Link to existing project
railway up                 # Deploy current directory
railway logs               # View application logs
railway logs --tail        # Stream logs in real-time
railway status             # Check deployment status
railway domain             # Get deployment URL
railway variables          # List environment variables
railway variables set KEY=value  # Set variable
railway open               # Open in browser
railway environment        # Switch environment
```

### Useful URLs
- Railway Dashboard: https://railway.app/dashboard
- Project Settings: https://railway.app/project/[your-project-id]/settings
- Environment Variables: https://railway.app/project/[your-project-id]/variables
- Deployments: https://railway.app/project/[your-project-id]/deployments

---

**Last Updated**: November 2025
**Platform**: Railway.app
**Build System**: Docker (Playwright official image)
**Recommended Plan**: Hobby ($5/month + usage)
