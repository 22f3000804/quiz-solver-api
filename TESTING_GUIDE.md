# Testing Guide - Quiz Solver API

Complete guide to test your Quiz Solver API locally before deployment.

## Prerequisites

1. **Environment Setup**
   ```bash
   cp .env.example .env
   ```

2. **Required Environment Variables**
   Edit `.env` and set:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   STUDENT_EMAIL=your-email@ds.study.iitm.ac.in
   STUDENT_SECRET=your-secret-key
   PORT=3000
   NODE_ENV=development
   HEADLESS=true
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Install Playwright Browsers**
   ```bash
   npx playwright install chromium
   ```

## Test Suite Overview

### 1. Endpoint Tests (`test-local.js`)
Tests all API endpoints and response codes.

**Run:**
```bash
npm test
# or
npm run test:endpoints
```

**Tests:**
- ✅ GET `/health` - Health check (200)
- ✅ GET `/` - API info (200)
- ✅ GET `/quiz` - Quiz documentation (200)
- ✅ POST `/quiz` with invalid JSON (400)
- ✅ POST `/quiz` with missing fields (400)
- ✅ POST `/quiz` with invalid secret (403)
- ✅ POST `/quiz` with invalid email (403)
- ✅ POST `/quiz` with invalid URL format (400)
- ✅ GET `/nonexistent` - 404 error
- ✅ POST `/quiz` with valid demo URL (200)

### 2. Demo Quiz Test (`test-demo.js`)
Tests against the actual demo endpoint.

**Run:**
```bash
npm run test:demo
```

**What it tests:**
- Server connectivity
- Authentication
- Quiz processing in background
- Proper response format

### 3. Complete Test Suite
Run all tests sequentially.

**Run:**
```bash
npm run test:all
```

## Step-by-Step Testing Instructions

### Step 1: Start the Server

Open **Terminal 1**:
```bash
npm start
```

Expected output:
```
✅ Using enhanced quiz solver v2.0
INFO: Starting server
INFO: Pre-launching browser...
INFO: Browser ready
INFO: Server running on port 3000
INFO: Environment: development
INFO: Student: your-email@ds.study.iitm.ac.in
INFO: Headless mode: true
INFO: Ready to accept quiz requests!
```

### Step 2: Run Endpoint Tests

Open **Terminal 2**:
```bash
npm test
```

Expected output:
```
╔═══════════════════════════════════════════════════════════╗
║      QUIZ SOLVER API - LOCAL TEST SUITE                  ║
╚═══════════════════════════════════════════════════════════╝

Testing URL: http://localhost:3000
Student Email: your-email@ds.study.iitm.ac.in

============================================================
TEST: Health Endpoint (GET /health)
============================================================
✅ PASS: Status code 200
✅ PASS: Response contains status: healthy
...

============================================================
                   TEST SUMMARY
============================================================
Total Tests: 10
Passed: 10
Failed: 0
Success Rate: 100.0%

🎉 ALL TESTS PASSED! Your API is ready for deployment.
```

### Step 3: Test Demo Endpoint

In **Terminal 2**:
```bash
npm run test:demo
```

Expected output:
```
======================================================================
DEMO QUIZ TEST
======================================================================
API URL: http://localhost:3000
Demo URL: https://tds-llm-analysis.s-anand.net/demo

1️⃣  Checking server health...
✅ Server is healthy

2️⃣  Submitting quiz request to demo endpoint...
Status: 200
Response: {
  "status": "accepted",
  "message": "Quiz solving started",
  "url": "https://tds-llm-analysis.s-anand.net/demo",
  "timestamp": "2025-11-29T..."
}
✅ Request accepted by server

3️⃣  Quiz is being processed in background...
```

Watch **Terminal 1** for quiz processing logs:
```
INFO: POST /quiz
INFO: Quiz request accepted: { email: '...', url: '...' }
INFO: ============================================================
INFO: 🚀 QUIZ SOLVER v2.0 STARTED
INFO: ============================================================
INFO: 🌐 Loading quiz page...
INFO: 📋 Question: ...
INFO: 🤖 Analyzing with LLM...
INFO: 📤 Submitting answer...
INFO: ✅ Answer submitted successfully
```

## Manual Testing with cURL

### Test 1: Health Check
```bash
curl http://localhost:3000/health
```

**Expected:**
```json
{
  "status": "healthy",
  "timestamp": "2025-11-29T...",
  "uptime": 123.45,
  "environment": "development",
  "memory": { ... }
}
```

### Test 2: API Info
```bash
curl http://localhost:3000/
```

**Expected:**
```json
{
  "name": "LLM Quiz Solver API",
  "version": "2.0.0",
  "endpoints": { ... },
  "capabilities": [ ... ]
}
```

### Test 3: Valid Quiz Request
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@ds.study.iitm.ac.in",
    "secret": "your-secret-key",
    "url": "https://tds-llm-analysis.s-anand.net/demo"
  }'
```

**Expected (200):**
```json
{
  "status": "accepted",
  "message": "Quiz solving started",
  "url": "https://tds-llm-analysis.s-anand.net/demo",
  "timestamp": "2025-11-29T..."
}
```

### Test 4: Invalid JSON (400)
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d 'invalid json{'
```

**Expected (400):**
```json
{
  "error": "Invalid JSON",
  "message": "Request body must be valid JSON"
}
```

### Test 5: Missing Fields (400)
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@ds.study.iitm.ac.in"
  }'
```

**Expected (400):**
```json
{
  "error": "Missing required fields",
  "message": "email, secret, and url are required"
}
```

### Test 6: Invalid Secret (403)
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@ds.study.iitm.ac.in",
    "secret": "wrong-secret",
    "url": "https://example.com/quiz"
  }'
```

**Expected (403):**
```json
{
  "error": "Invalid secret",
  "message": "Email or secret is incorrect"
}
```

### Test 7: Invalid Email (403)
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "wrong@example.com",
    "secret": "your-secret-key",
    "url": "https://example.com/quiz"
  }'
```

**Expected (403):**
```json
{
  "error": "Invalid secret",
  "message": "Email or secret is incorrect"
}
```

### Test 8: Invalid URL Format (400)
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@ds.study.iitm.ac.in",
    "secret": "your-secret-key",
    "url": "not-a-url"
  }'
```

**Expected (400):**
```json
{
  "error": "Invalid URL",
  "message": "URL must start with http:// or https://"
}
```

## Quiz Processing Verification

### What to Check in Server Logs

1. **Request Received**
   ```
   INFO: POST /quiz
   INFO: Quiz request accepted
   ```

2. **Browser Launch**
   ```
   INFO: 🌐 Loading quiz page...
   ```

3. **Question Extraction**
   ```
   INFO: 📋 Question: [question text]
   ```

4. **Question Type Detection**
   ```
   INFO: 🔍 Question type: TEXT/IMAGE/AUDIO/CSV/PDF
   ```

5. **LLM Processing**
   ```
   INFO: 🤖 Analyzing with LLM...
   INFO: Using model: llama-3.3-70b-versatile
   ```

6. **Answer Extraction**
   ```
   INFO: 💡 Answer: [answer value]
   ```

7. **Submission**
   ```
   INFO: 📤 Submitting answer to: [url]
   INFO: ✅ Answer submitted successfully
   ```

8. **Next Quiz (if any)**
   ```
   INFO: ➡️ Moving to next quiz: [next url]
   ```

9. **Completion**
   ```
   INFO: ✅ COMPLETED X quizzes in Y.YYs
   ```

## Common Issues & Solutions

### Issue 1: Server won't start
**Symptoms:**
```
Error: GROQ_API_KEY not set in environment
```

**Solution:**
```bash
# Check .env file exists
ls -la .env

# Verify contents
cat .env

# Ensure GROQ_API_KEY is set
echo $GROQ_API_KEY  # If empty, .env not loaded
```

### Issue 2: Tests fail with ECONNREFUSED
**Symptoms:**
```
❌ ERROR: Server is not running!
```

**Solution:**
```bash
# Start server in another terminal
npm start

# Wait for "Ready to accept quiz requests!"
# Then run tests
npm test
```

### Issue 3: Browser fails to launch
**Symptoms:**
```
Error: browserType.launch: Executable doesn't exist
```

**Solution:**
```bash
# Install Playwright browsers
npx playwright install chromium

# For Docker/Linux, may need dependencies
npx playwright install-deps chromium
```

### Issue 4: 403 errors in tests
**Symptoms:**
```
❌ FAIL: Expected 200, got 403
```

**Solution:**
```bash
# Verify .env matches test credentials
grep STUDENT_EMAIL .env
grep STUDENT_SECRET .env

# Ensure no trailing spaces or quotes
```

### Issue 5: Quiz timeout
**Symptoms:**
```
WARN: ⏰ Time limit approaching
```

**Solution:**
- Check internet connection
- Verify GROQ_API_KEY is valid
- Check Groq API rate limits
- Review question complexity

## Performance Benchmarks

Expected performance metrics:

- **Health endpoint**: < 10ms
- **API info endpoint**: < 10ms
- **Quiz request acceptance**: < 100ms
- **Simple text question**: 5-15 seconds
- **Image question**: 10-20 seconds
- **Audio question**: 15-30 seconds
- **CSV/PDF question**: 10-25 seconds
- **Complete quiz chain (5 questions)**: < 2 minutes

## Pre-Deployment Checklist

Before deploying to Railway:

- [ ] All endpoint tests pass (10/10)
- [ ] Demo quiz test succeeds
- [ ] Server starts without errors
- [ ] Browser launches successfully
- [ ] Quiz processing completes within 3 minutes
- [ ] Logs show clear progress
- [ ] No API key errors
- [ ] Environment variables validated
- [ ] Docker build succeeds locally
- [ ] .env file NOT committed to git

## Docker Testing

Test Docker build locally:

```bash
# Build image
docker build -t quiz-solver-test .

# Run container
docker run -p 3000:3000 \
  -e GROQ_API_KEY="your-key" \
  -e STUDENT_EMAIL="your-email" \
  -e STUDENT_SECRET="your-secret" \
  -e NODE_ENV="production" \
  -e HEADLESS="true" \
  quiz-solver-test

# In another terminal, run tests
npm test
```

## Continuous Testing During Development

Use this workflow:

**Terminal 1** - Server with auto-reload:
```bash
# Install nodemon for development
npm install -g nodemon

# Run with auto-reload
nodemon src/server.js
```

**Terminal 2** - Run tests on demand:
```bash
# Quick test
npm test

# Full test with demo
npm run test:all
```

## Test Results Interpretation

### Success Criteria

✅ **All tests pass (10/10)**
- API is functioning correctly
- All response codes working
- Authentication working
- Ready for deployment

⚠️ **Some tests fail (1-3 failures)**
- Review failed test output
- Check environment variables
- Verify server configuration
- Fix issues before deployment

❌ **Many tests fail (4+ failures)**
- Critical issue with setup
- Check all prerequisites
- Review installation steps
- Verify dependencies installed

## Next Steps After Testing

1. **All tests pass?** → Deploy to Railway
2. **Tests fail?** → Review this guide and fix issues
3. **Need help?** → Check server logs and error messages

## Support

If tests fail:
1. Check server logs in Terminal 1
2. Review this testing guide
3. Verify environment setup
4. Check Groq API key validity
5. Open an issue with:
   - Test output
   - Server logs
   - Environment (OS, Node version)
   - Steps to reproduce

---

**Happy Testing! 🧪**
