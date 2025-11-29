#!/usr/bin/env node
/**
 * Local Test Suite for Quiz Solver API
 * Tests all endpoints and functionality before deployment
 */

const axios = require('axios');
require('dotenv').config();

const BASE_URL = process.env.TEST_URL || 'http://localhost:3000';
const STUDENT_EMAIL = process.env.STUDENT_EMAIL || 'test@example.com';
const STUDENT_SECRET = process.env.STUDENT_SECRET || 'test-secret';

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logTest(testName) {
  log(`\n${'='.repeat(60)}`, 'cyan');
  log(`TEST: ${testName}`, 'bright');
  log('='.repeat(60), 'cyan');
}

function logPass(message) {
  log(`✅ PASS: ${message}`, 'green');
}

function logFail(message) {
  log(`❌ FAIL: ${message}`, 'red');
}

function logInfo(message) {
  log(`ℹ️  INFO: ${message}`, 'blue');
}

let passCount = 0;
let failCount = 0;

/**
 * Test 1: Health Endpoint
 */
async function testHealthEndpoint() {
  logTest('Health Endpoint (GET /health)');
  
  try {
    const response = await axios.get(`${BASE_URL}/health`);
    
    if (response.status === 200) {
      logPass('Status code 200');
    } else {
      logFail(`Expected 200, got ${response.status}`);
      failCount++;
      return;
    }
    
    if (response.data.status === 'healthy') {
      logPass('Response contains status: healthy');
    } else {
      logFail('Response missing status field');
      failCount++;
      return;
    }
    
    if (response.data.timestamp) {
      logPass('Response contains timestamp');
    }
    
    if (response.data.uptime !== undefined) {
      logPass(`Server uptime: ${response.data.uptime.toFixed(2)}s`);
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
    passCount++;
  } catch (error) {
    logFail(`Health check failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Test 2: Root Endpoint
 */
async function testRootEndpoint() {
  logTest('Root Endpoint (GET /)');
  
  try {
    const response = await axios.get(`${BASE_URL}/`);
    
    if (response.status === 200) {
      logPass('Status code 200');
    } else {
      logFail(`Expected 200, got ${response.status}`);
      failCount++;
      return;
    }
    
    if (response.data.name) {
      logPass(`API Name: ${response.data.name}`);
    }
    
    if (response.data.version) {
      logPass(`Version: ${response.data.version}`);
    }
    
    if (response.data.endpoints) {
      logPass('Endpoints documented');
    }
    
    if (response.data.capabilities) {
      logPass(`Capabilities: ${response.data.capabilities.length} features`);
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
    passCount++;
  } catch (error) {
    logFail(`Root endpoint failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Test 3: Quiz Info Endpoint
 */
async function testQuizInfoEndpoint() {
  logTest('Quiz Info Endpoint (GET /quiz)');
  
  try {
    const response = await axios.get(`${BASE_URL}/quiz`);
    
    if (response.status === 200) {
      logPass('Status code 200');
    } else {
      logFail(`Expected 200, got ${response.status}`);
      failCount++;
      return;
    }
    
    if (response.data.required_fields) {
      logPass('Required fields documented');
    }
    
    if (response.data.example_request) {
      logPass('Example request provided');
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
    passCount++;
  } catch (error) {
    logFail(`Quiz info endpoint failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Test 4: Invalid JSON (400)
 */
async function testInvalidJSON() {
  logTest('Invalid JSON (POST /quiz) - Expect 400');
  
  try {
    const response = await axios.post(
      `${BASE_URL}/quiz`,
      'invalid json{',
      {
        headers: { 'Content-Type': 'application/json' },
        validateStatus: () => true
      }
    );
    
    if (response.status === 400) {
      logPass('Status code 400 for invalid JSON');
      passCount++;
    } else {
      logFail(`Expected 400, got ${response.status}`);
      failCount++;
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
  } catch (error) {
    logFail(`Invalid JSON test failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Test 5: Missing Fields (400)
 */
async function testMissingFields() {
  logTest('Missing Required Fields (POST /quiz) - Expect 400');
  
  try {
    const response = await axios.post(
      `${BASE_URL}/quiz`,
      { email: STUDENT_EMAIL }, // Missing secret and url
      { validateStatus: () => true }
    );
    
    if (response.status === 400) {
      logPass('Status code 400 for missing fields');
      passCount++;
    } else {
      logFail(`Expected 400, got ${response.status}`);
      failCount++;
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
  } catch (error) {
    logFail(`Missing fields test failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Test 6: Invalid Secret (403)
 */
async function testInvalidSecret() {
  logTest('Invalid Secret (POST /quiz) - Expect 403');
  
  try {
    const response = await axios.post(
      `${BASE_URL}/quiz`,
      {
        email: STUDENT_EMAIL,
        secret: 'wrong-secret',
        url: 'https://example.com/quiz'
      },
      { validateStatus: () => true }
    );
    
    if (response.status === 403) {
      logPass('Status code 403 for invalid secret');
      passCount++;
    } else {
      logFail(`Expected 403, got ${response.status}`);
      failCount++;
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
  } catch (error) {
    logFail(`Invalid secret test failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Test 7: Invalid Email (403)
 */
async function testInvalidEmail() {
  logTest('Invalid Email (POST /quiz) - Expect 403');
  
  try {
    const response = await axios.post(
      `${BASE_URL}/quiz`,
      {
        email: 'wrong@example.com',
        secret: STUDENT_SECRET,
        url: 'https://example.com/quiz'
      },
      { validateStatus: () => true }
    );
    
    if (response.status === 403) {
      logPass('Status code 403 for invalid email');
      passCount++;
    } else {
      logFail(`Expected 403, got ${response.status}`);
      failCount++;
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
  } catch (error) {
    logFail(`Invalid email test failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Test 8: Valid Request (200) - Demo Endpoint
 */
async function testValidRequestDemo() {
  logTest('Valid Request with Demo URL (POST /quiz) - Expect 200');
  
  try {
    const response = await axios.post(
      `${BASE_URL}/quiz`,
      {
        email: STUDENT_EMAIL,
        secret: STUDENT_SECRET,
        url: 'https://tds-llm-analysis.s-anand.net/demo'
      },
      { 
        validateStatus: () => true,
        timeout: 10000 // 10 second timeout for response
      }
    );
    
    if (response.status === 200) {
      logPass('Status code 200 for valid request');
    } else {
      logFail(`Expected 200, got ${response.status}`);
      failCount++;
      return;
    }
    
    if (response.data.status === 'accepted') {
      logPass('Request accepted');
      passCount++;
    } else {
      logFail('Request not accepted');
      failCount++;
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
    logInfo('Quiz solving started in background - check server logs');
  } catch (error) {
    logFail(`Valid request test failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Test 9: Invalid URL Format (400)
 */
async function testInvalidURLFormat() {
  logTest('Invalid URL Format (POST /quiz) - Expect 400');
  
  try {
    const response = await axios.post(
      `${BASE_URL}/quiz`,
      {
        email: STUDENT_EMAIL,
        secret: STUDENT_SECRET,
        url: 'not-a-valid-url'
      },
      { validateStatus: () => true }
    );
    
    if (response.status === 400) {
      logPass('Status code 400 for invalid URL format');
      passCount++;
    } else {
      logFail(`Expected 400, got ${response.status}`);
      failCount++;
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
  } catch (error) {
    logFail(`Invalid URL format test failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Test 10: 404 for non-existent endpoint
 */
async function testNotFoundEndpoint() {
  logTest('Non-existent Endpoint (GET /nonexistent) - Expect 404');
  
  try {
    const response = await axios.get(
      `${BASE_URL}/nonexistent`,
      { validateStatus: () => true }
    );
    
    if (response.status === 404) {
      logPass('Status code 404 for non-existent endpoint');
      passCount++;
    } else {
      logFail(`Expected 404, got ${response.status}`);
      failCount++;
    }
    
    logInfo(`Response: ${JSON.stringify(response.data, null, 2)}`);
  } catch (error) {
    logFail(`404 test failed: ${error.message}`);
    failCount++;
  }
}

/**
 * Run all tests
 */
async function runAllTests() {
  log('\n\n', 'reset');
  log('╔═══════════════════════════════════════════════════════════╗', 'bright');
  log('║      QUIZ SOLVER API - LOCAL TEST SUITE                  ║', 'bright');
  log('╚═══════════════════════════════════════════════════════════╝', 'bright');
  log(`\nTesting URL: ${BASE_URL}`, 'cyan');
  log(`Student Email: ${STUDENT_EMAIL}`, 'cyan');
  log(`Start Time: ${new Date().toISOString()}\n`, 'cyan');

  // Check if server is running
  try {
    await axios.get(`${BASE_URL}/health`, { timeout: 5000 });
  } catch (error) {
    log('\n❌ ERROR: Server is not running!', 'red');
    log(`Please start the server first: npm start`, 'yellow');
    log(`Expected URL: ${BASE_URL}\n`, 'yellow');
    process.exit(1);
  }

  // Run all tests sequentially
  await testHealthEndpoint();
  await testRootEndpoint();
  await testQuizInfoEndpoint();
  await testInvalidJSON();
  await testMissingFields();
  await testInvalidSecret();
  await testInvalidEmail();
  await testInvalidURLFormat();
  await testNotFoundEndpoint();
  await testValidRequestDemo();

  // Summary
  log('\n\n', 'reset');
  log('╔═══════════════════════════════════════════════════════════╗', 'bright');
  log('║                   TEST SUMMARY                            ║', 'bright');
  log('╚═══════════════════════════════════════════════════════════╝', 'bright');
  log(`\nTotal Tests: ${passCount + failCount}`, 'cyan');
  log(`Passed: ${passCount}`, 'green');
  log(`Failed: ${failCount}`, failCount > 0 ? 'red' : 'green');
  log(`Success Rate: ${((passCount / (passCount + failCount)) * 100).toFixed(1)}%\n`, 'cyan');

  if (failCount === 0) {
    log('🎉 ALL TESTS PASSED! Your API is ready for deployment.\n', 'green');
    process.exit(0);
  } else {
    log('⚠️  Some tests failed. Please fix the issues before deployment.\n', 'yellow');
    process.exit(1);
  }
}

// Run tests
runAllTests().catch(error => {
  log(`\n❌ Test suite crashed: ${error.message}`, 'red');
  console.error(error);
  process.exit(1);
});
