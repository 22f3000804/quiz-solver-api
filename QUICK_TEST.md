# 🚀 QUICK START - Test Your API

## Before You Start

1. Create `.env` file:
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

2. Install dependencies:
   ```bash
   npm install
   npx playwright install chromium
   ```

## Test in 3 Steps

### Terminal 1: Start Server
```bash
npm start
```
Wait for: `Ready to accept quiz requests!`

### Terminal 2: Run Tests
```bash
npm test
```
Look for: `🎉 ALL TESTS PASSED!`

### Terminal 2: Test Demo
```bash
npm run test:demo
```
Look for: `✅ DEMO TEST SUCCESSFUL`

## Quick Commands

| Command | What it does |
|---------|-------------|
| `npm start` | Start server |
| `npm test` | Run all endpoint tests |
| `npm run test:demo` | Test with demo quiz |
| `npm run test:all` | Run everything |
| `./run-tests.sh` | Automated test runner |

## Expected Results

### ✅ SUCCESS
```
Total Tests: 10
Passed: 10
Failed: 0
Success Rate: 100.0%

🎉 ALL TESTS PASSED!
```

### ❌ FAILURE
Check:
1. Is server running? (`npm start`)
2. Is `.env` file correct?
3. Is GROQ_API_KEY valid?
4. Are Playwright browsers installed?

## Manual Quick Test

```bash
# Health check
curl http://localhost:3000/health

# Submit quiz
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "YOUR_EMAIL",
    "secret": "YOUR_SECRET",
    "url": "https://tds-llm-analysis.s-anand.net/demo"
  }'
```

## What Each Test Checks

1. ✅ Health endpoint works
2. ✅ API info returns correctly
3. ✅ Quiz docs available
4. ✅ Invalid JSON rejected (400)
5. ✅ Missing fields rejected (400)
6. ✅ Wrong secret rejected (403)
7. ✅ Wrong email rejected (403)
8. ✅ Bad URL rejected (400)
9. ✅ 404 for missing endpoints
10. ✅ Valid requests accepted (200)

## When All Tests Pass

You're ready to deploy to Railway! 🎉

See: [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md)

## Need Help?

- Full guide: [TESTING_GUIDE.md](TESTING_GUIDE.md)
- Checklist: [PRE_DEPLOYMENT_CHECKLIST.md](PRE_DEPLOYMENT_CHECKLIST.md)
- Deploy guide: [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md)

---

**TL;DR:**
1. `npm start` (Terminal 1)
2. `npm test` (Terminal 2)
3. See all green ✅
4. Deploy to Railway 🚀
