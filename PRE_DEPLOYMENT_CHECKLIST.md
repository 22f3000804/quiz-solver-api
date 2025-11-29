# Pre-Deployment Testing Checklist

Complete this checklist before deploying to Railway.

## ✅ Environment Setup

- [ ] `.env` file created from `.env.example`
- [ ] `GROQ_API_KEY` set and valid
- [ ] `STUDENT_EMAIL` set correctly
- [ ] `STUDENT_SECRET` set correctly
- [ ] All dependencies installed (`npm install`)
- [ ] Playwright browsers installed (`npx playwright install chromium`)

## ✅ Server Health

- [ ] Server starts without errors (`npm start`)
- [ ] Browser pre-launches successfully
- [ ] Health endpoint responds (`curl http://localhost:3000/health`)
- [ ] No environment variable errors in logs
- [ ] Server shows "Ready to accept quiz requests!"

## ✅ API Endpoint Tests

Run: `npm test` or `npm run test:endpoints`

- [ ] GET `/health` returns 200 with healthy status
- [ ] GET `/` returns 200 with API information
- [ ] GET `/quiz` returns 200 with documentation
- [ ] POST `/quiz` with invalid JSON returns 400
- [ ] POST `/quiz` with missing fields returns 400
- [ ] POST `/quiz` with invalid secret returns 403
- [ ] POST `/quiz` with invalid email returns 403
- [ ] POST `/quiz` with invalid URL format returns 400
- [ ] GET `/nonexistent` returns 404
- [ ] POST `/quiz` with valid request returns 200

**Expected Result:** 10/10 tests pass

## ✅ Demo Quiz Test

Run: `npm run test:demo`

- [ ] Demo request accepted (200 status)
- [ ] Server logs show quiz processing started
- [ ] Question extracted from demo page
- [ ] LLM analysis performed
- [ ] Answer submitted to demo endpoint
- [ ] No errors in server logs
- [ ] Completes within 3 minutes

## ✅ Response Code Validation

### 200 - Success
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@ds.study.iitm.ac.in",
    "secret": "your-secret-key",
    "url": "https://tds-llm-analysis.s-anand.net/demo"
  }'
```
- [ ] Returns: `{"status": "accepted", ...}`

### 400 - Invalid JSON
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d 'invalid json'
```
- [ ] Returns: `{"error": "Invalid JSON", ...}`

### 400 - Missing Fields
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com"}'
```
- [ ] Returns: `{"error": "Missing required fields", ...}`

### 403 - Invalid Secret
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@ds.study.iitm.ac.in",
    "secret": "wrong-secret",
    "url": "https://example.com/quiz"
  }'
```
- [ ] Returns: `{"error": "Invalid secret", ...}`

## ✅ Quiz Processing Verification

Check server logs for complete flow:

- [ ] Request received and validated
- [ ] Browser launches
- [ ] Page loads successfully
- [ ] Question text extracted
- [ ] Question type detected (TEXT/IMAGE/AUDIO/CSV/PDF)
- [ ] LLM model selected appropriately
- [ ] Answer generated
- [ ] Submission URL extracted
- [ ] Answer submitted
- [ ] Response parsed correctly
- [ ] Next URL followed (if provided)
- [ ] Completes within 3 minutes

## ✅ Question Type Handling

Test or verify code handles:

- [ ] Text questions (simple analysis)
- [ ] Image questions (vision model)
- [ ] Audio questions (transcription)
- [ ] CSV questions (data analysis)
- [ ] PDF questions (text extraction)
- [ ] Code execution (Python calculations)
- [ ] Web scraping (if required)
- [ ] API calls (if required)
- [ ] JSON data processing

## ✅ Error Handling

- [ ] Invalid URLs handled gracefully
- [ ] Timeout after 3 minutes enforced
- [ ] Retry logic works (up to 3 attempts)
- [ ] Browser crashes recovered
- [ ] Network errors handled
- [ ] LLM API errors handled with fallback
- [ ] Malformed responses handled

## ✅ Performance

- [ ] Health check responds < 100ms
- [ ] Quiz acceptance responds < 1 second
- [ ] Simple text question solves < 30 seconds
- [ ] Complex questions solve < 2 minutes
- [ ] Quiz chain (5 questions) completes < 3 minutes
- [ ] Memory usage stays reasonable (~1-2GB)

## ✅ Security

- [ ] `.env` file in `.gitignore`
- [ ] No API keys in source code
- [ ] No credentials in logs
- [ ] Secret validation working
- [ ] No sensitive data exposed in responses

## ✅ Docker Testing (Optional but Recommended)

```bash
docker build -t quiz-solver-test .
docker run -p 3000:3000 \
  -e GROQ_API_KEY="..." \
  -e STUDENT_EMAIL="..." \
  -e STUDENT_SECRET="..." \
  -e NODE_ENV="production" \
  -e HEADLESS="true" \
  quiz-solver-test
```

- [ ] Docker build succeeds
- [ ] Container starts without errors
- [ ] Browser launches in container
- [ ] All tests pass in Docker
- [ ] Can access endpoints at localhost:3000

## ✅ Code Quality

- [ ] No syntax errors
- [ ] No console.error in production code
- [ ] Proper error logging
- [ ] Clean startup logs
- [ ] No deprecated dependencies warnings

## ✅ Documentation

- [ ] README.md complete and accurate
- [ ] TESTING_GUIDE.md available
- [ ] RAILWAY_DEPLOY.md available
- [ ] .env.example up to date
- [ ] All environment variables documented

## ✅ Pre-Deployment Final Checks

- [ ] All automated tests pass (10/10)
- [ ] Demo quiz test successful
- [ ] Manual cURL tests work
- [ ] Server logs are clean
- [ ] No errors or warnings
- [ ] Docker build succeeds (if using Docker)
- [ ] Git repository clean (no uncommitted secrets)
- [ ] `.env` not in git
- [ ] Ready to deploy to Railway

## Testing Summary

Record your test results:

**Date:** _______________

**Endpoint Tests:** ___/10 passed

**Demo Quiz Test:** ⬜ Pass  ⬜ Fail

**Response Codes:**
- 200 (Success): ⬜ Pass  ⬜ Fail
- 400 (Bad Request): ⬜ Pass  ⬜ Fail
- 403 (Forbidden): ⬜ Pass  ⬜ Fail
- 404 (Not Found): ⬜ Pass  ⬜ Fail

**Quiz Processing:** ⬜ Pass  ⬜ Fail

**Performance:** ⬜ Pass  ⬜ Fail

**Overall:** ⬜ READY FOR DEPLOYMENT  ⬜ NEEDS FIXES

## Common Issues Checklist

If tests fail, check:

- [ ] Server is running (`npm start`)
- [ ] `.env` file exists and is complete
- [ ] GROQ_API_KEY is valid (test at console.groq.com)
- [ ] Playwright browsers installed
- [ ] Port 3000 is not in use by another process
- [ ] Internet connection is stable
- [ ] No firewall blocking localhost requests

## Next Steps

### If All Tests Pass ✅
1. Commit code to git (ensure .env excluded)
2. Push to GitHub
3. Deploy to Railway following RAILWAY_DEPLOY.md
4. Test deployed endpoint
5. Submit deployment URL

### If Tests Fail ❌
1. Review error messages in test output
2. Check server logs for detailed errors
3. Review TESTING_GUIDE.md
4. Fix issues
5. Re-run tests
6. Repeat until all tests pass

---

**Tester:** _______________
**Date:** _______________
**Status:** ⬜ APPROVED  ⬜ NEEDS WORK

**Notes:**
_____________________________________
_____________________________________
_____________________________________
