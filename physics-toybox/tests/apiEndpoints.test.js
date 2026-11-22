// Automated Serverless Endpoint Test Suite for Danial Portfolio
// Simulates Vercel req/res and tests validation, security, and response structures

import chatHandler from '../api/chat.js';
import contactHandler from '../api/contact.js';

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`✅ PASS: ${testName}`);
    passed++;
  } else {
    console.error(`❌ FAIL: ${testName}`);
    failed++;
  }
}

// Mock Vercel response object
function createMockRes() {
  const res = {
    statusCode: 200,
    headers: {},
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader(key, val) {
      this.headers[key] = val;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
    end() {
      return this;
    },
  };
  return res;
}

async function runApiTests() {
  console.log('====================================================');
  console.log('RUNNING SERVERLESS ENDPOINT & SECURITY TESTS');
  console.log('====================================================\n');

  // --- CONTACT API TESTS ---
  console.log('--- 1. /api/contact Endpoint Tests ---');

  // Test 1.1: Method Not Allowed
  const resMethod = createMockRes();
  await contactHandler({ method: 'GET', headers: {} }, resMethod);
  assert(resMethod.statusCode === 405, 'Rejects GET requests with 405 Method Not Allowed');

  // Test 1.2: Invalid Email
  const resInvalidEmail = createMockRes();
  await contactHandler(
    {
      method: 'POST',
      headers: {},
      body: { name: 'Test User', email: 'not-an-email', projectType: 'AI App', message: 'Hello' },
    },
    resInvalidEmail
  );
  assert(resInvalidEmail.statusCode === 400, 'Rejects invalid email format with 400 Bad Request');

  // Test 1.3: Missing Name
  const resMissingName = createMockRes();
  await contactHandler(
    {
      method: 'POST',
      headers: {},
      body: { name: '', email: 'test@example.com', projectType: 'AI App', message: 'Hello' },
    },
    resMissingName
  );
  assert(resMissingName.statusCode === 400, 'Rejects missing name with 400 Bad Request');

  // Test 1.4: Honeypot Anti-Spam
  const resHoneypot = createMockRes();
  await contactHandler(
    {
      method: 'POST',
      headers: {},
      body: {
        name: 'Spam Bot',
        email: 'bot@spam.com',
        website: 'http://spam-link.ru',
        message: 'Buy cheap watches',
      },
    },
    resHoneypot
  );
  assert(resHoneypot.statusCode === 200 && resHoneypot.body.success, 'Silently intercepts bot submissions via honeypot');

  // Test 1.5: Valid Submission
  const resValid = createMockRes();
  await contactHandler(
    {
      method: 'POST',
      headers: {},
      body: {
        name: 'Alex Rivera',
        email: 'alex@innovate.co',
        company: 'Innovate AI',
        projectType: 'AI Engineering & Automation',
        budget: '$5,000 - $10,000',
        timeline: 'Within 1 Month',
        message: 'Looking to build an autonomous WhatsApp support bot with pgvector search.',
      },
    },
    resValid
  );
  assert(resValid.statusCode === 200, 'Accepts valid submission with 200 OK');
  assert(resValid.body.success === true, 'Returns success: true on valid inquiry');

  // --- CHAT API TESTS ---
  console.log('\n--- 2. /api/chat Endpoint Tests ---');

  // Test 2.1: Method Not Allowed
  const resChatGet = createMockRes();
  await chatHandler({ method: 'GET', headers: {} }, resChatGet);
  assert(resChatGet.statusCode === 405, 'Rejects GET on /api/chat with 405 Method Not Allowed');

  // Test 2.2: CORS Preflight
  const resCors = createMockRes();
  await chatHandler({ method: 'OPTIONS', headers: {} }, resCors);
  assert(resCors.statusCode === 200, 'Handles OPTIONS preflight with 200 OK');
  assert(resCors.headers['Access-Control-Allow-Origin'] === '*', 'Returns proper CORS header');

  // Test 2.3: Offline Agent Query (Fallback Engine)
  const resChatQuery = createMockRes();
  await chatHandler(
    {
      method: 'POST',
      headers: {},
      body: { query: 'Show me Danial best MERN project' },
    },
    resChatQuery
  );
  assert(resChatQuery.statusCode === 200, 'Returns 200 OK for valid chat inquiry');
  assert(resChatQuery.body.reply && typeof resChatQuery.body.reply === 'string', 'Returns formatted string reply');
  assert(
    resChatQuery.body.toolExecuted === 'project_recommendation' || resChatQuery.body.engine,
    'Executes agent tool and tags engine'
  );

  // Test 2.4: Brief Generation Inquiry
  const resChatBrief = createMockRes();
  await chatHandler(
    {
      method: 'POST',
      headers: {},
      body: { query: 'Generate a project brief for an AI SaaS platform' },
    },
    resChatBrief
  );
  assert(resChatBrief.statusCode === 200, 'Returns 200 OK for brief generation');
  assert(
    resChatBrief.body.toolExecuted === 'project_brief_generator',
    'Selects project_brief_generator tool'
  );
  assert(
    resChatBrief.body.toolResult && resChatBrief.body.toolResult.markdown,
    'Returns structured markdown brief in toolResult'
  );

  console.log('\n====================================================');
  console.log(`ENDPOINT TESTS: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runApiTests();
