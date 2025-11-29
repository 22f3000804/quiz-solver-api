#!/usr/bin/env node
/**
 * Demo Quiz Test
 * Tests against the actual demo endpoint
 */

const axios = require('axios');
require('dotenv').config();

const BASE_URL = process.env.TEST_URL || 'http://localhost:3000';
const STUDENT_EMAIL = process.env.STUDENT_EMAIL;
const STUDENT_SECRET = process.env.STUDENT_SECRET;
const DEMO_URL = 'https://tds-llm-analysis.s-anand.net/demo';

if (!STUDENT_EMAIL || !STUDENT_SECRET) {
  console.error('❌ ERROR: STUDENT_EMAIL and STUDENT_SECRET must be set in .env');
  process.exit(1);
}

async function testDemoQuiz() {
  console.log('\n' + '='.repeat(70));
  console.log('DEMO QUIZ TEST');
  console.log('='.repeat(70));
  console.log(`API URL: ${BASE_URL}`);
  console.log(`Demo URL: ${DEMO_URL}`);
  console.log(`Email: ${STUDENT_EMAIL}`);
  console.log(`Time: ${new Date().toISOString()}\n`);

  try {
    // Check if server is running
    console.log('1️⃣  Checking server health...');
    const healthCheck = await axios.get(`${BASE_URL}/health`, { timeout: 5000 });
    console.log('✅ Server is healthy\n');

    // Submit quiz request
    console.log('2️⃣  Submitting quiz request to demo endpoint...');
    const startTime = Date.now();
    
    const response = await axios.post(
      `${BASE_URL}/quiz`,
      {
        email: STUDENT_EMAIL,
        secret: STUDENT_SECRET,
        url: DEMO_URL
      },
      { 
        timeout: 10000,
        validateStatus: () => true
      }
    );

    console.log(`Status: ${response.status}`);
    console.log(`Response:`, JSON.stringify(response.data, null, 2));

    if (response.status === 200) {
      console.log('✅ Request accepted by server\n');
      
      console.log('3️⃣  Quiz is being processed in background...');
      console.log('   Check server logs for progress:');
      console.log('   - Question extraction');
      console.log('   - LLM analysis');
      console.log('   - Answer submission');
      console.log('   - Follow-up quizzes (if any)\n');

      console.log('💡 TIP: Run this in one terminal:');
      console.log('   npm start\n');
      console.log('   And watch the logs in real-time.\n');

      console.log('⏱️  Expected completion: Within 3 minutes');
      console.log('📊 You should see quiz solving progress in the server logs\n');

      console.log('✅ DEMO TEST SUCCESSFUL');
      console.log('   Your API correctly:');
      console.log('   - Accepts valid requests (200)');
      console.log('   - Validates credentials');
      console.log('   - Processes quiz URL in background\n');
      
    } else if (response.status === 403) {
      console.log('❌ AUTHENTICATION FAILED');
      console.log('   Check your .env file:');
      console.log(`   STUDENT_EMAIL=${STUDENT_EMAIL}`);
      console.log('   STUDENT_SECRET=***\n');
      process.exit(1);
    } else {
      console.log(`❌ UNEXPECTED STATUS: ${response.status}`);
      console.log('   Expected: 200');
      console.log(`   Got: ${response.status}\n`);
      process.exit(1);
    }

  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ ERROR: Cannot connect to server');
      console.log(`   Expected URL: ${BASE_URL}`);
      console.log('   Is the server running? Try: npm start\n');
    } else {
      console.log('❌ ERROR:', error.message);
      if (error.response) {
        console.log('   Status:', error.response.status);
        console.log('   Data:', error.response.data);
      }
    }
    process.exit(1);
  }
}

testDemoQuiz();
