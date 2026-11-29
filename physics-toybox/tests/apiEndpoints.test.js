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

  // Test 1.5: Valid Submission & Privacy/PII Logging Verification
  const loggedMessages = [];
  const origLog = console.log;
  const origInfo = console.info;
  const origWarn = console.warn;
  const origError = console.error;

  const logCollector = (...args) => {
    loggedMessages.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
  };
  console.log = logCollector;
  console.info = logCollector;
  console.warn = logCollector;
  console.error = logCollector;

  const sensitiveData = {
    name: 'TopSecret ClientName',
    email: 'private.confidential@secretcorp.com',
    phone: '+92 399 9999999',
    company: 'Secret Stealth AI',
    projectType: 'AI Engineering & Automation',
    budget: '$15,000 - $25,000',
    timeline: 'Within 1 Month',
    message: 'Proprietary IP and confidential algorithm development requirement.',
  };

  const resValid = createMockRes();
  await contactHandler(
    {
      method: 'POST',
      headers: {},
      body: sensitiveData,
    },
    resValid
  );

  // Restore console
  console.log = origLog;
  console.info = origInfo;
  console.warn = origWarn;
  console.error = origError;

  assert(resValid.statusCode === 200, 'Accepts valid submission with 200 OK');
  assert(resValid.body.success === true, 'Returns success: true on valid inquiry');

  const combinedLogs = loggedMessages.join('\n');
  assert(!combinedLogs.includes('TopSecret ClientName'), 'Privacy: Visitor name is NOT logged');
  assert(!combinedLogs.includes('private.confidential@secretcorp.com'), 'Privacy: Visitor email is NOT logged');
  assert(!combinedLogs.includes('+92 399 9999999'), 'Privacy: Visitor phone number is NOT logged');
  assert(!combinedLogs.includes('Proprietary IP and confidential algorithm'), 'Privacy: Raw message content is NOT logged');
  assert(combinedLogs.includes('[Contact Telemetry]'), 'Telemetry: Emits structured [Contact Telemetry]');
  assert(combinedLogs.includes('lead_'), 'Telemetry: Emits sanitized requestId');

  // Test 1.6: Error Handling Privacy (no PII in error logs)
  loggedMessages.length = 0;
  console.log = logCollector;
  console.warn = logCollector;
  console.error = logCollector;

  const resBadEmail = createMockRes();
  await contactHandler(
    {
      method: 'POST',
      headers: {},
      body: {
        name: 'Private Person',
        email: 'invalid-email-with-private-info',
        projectType: 'Web Development',
        message: 'Confidential inquiry',
      },
    },
    resBadEmail
  );

  console.log = origLog;
  console.warn = origWarn;
  console.error = origError;

  const errorLogs = loggedMessages.join('\n');
  assert(resBadEmail.statusCode === 400, 'Rejects invalid email submission');
  assert(!errorLogs.includes('Private Person'), 'Error Privacy: Name is not exposed in error logs');
  assert(!errorLogs.includes('Confidential inquiry'), 'Error Privacy: Message is not exposed in error logs');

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

  // --- 3. GROQ TOOL SYNTHESIS FALLBACK END-TO-END TESTS ---
  console.log('\n--- 3. Groq Tool Execution & Synthesis Fallback Tests ---');
  const origFetch = global.fetch;
  const origApiKey = process.env.GROQ_API_KEY;
  process.env.GROQ_API_KEY = 'mock_groq_api_key_test';

  try {
    // 3.1: Tool succeeds AND second-turn synthesis succeeds
    let fetchCallCount = 0;
    global.fetch = async (url, options) => {
      fetchCallCount++;
      if (fetchCallCount === 1) {
        // First turn: Groq triggers tool call
        return {
          ok: true,
          json: async () => ({
            choices: [
              {
                message: {
                  role: 'assistant',
                  tool_calls: [
                    {
                      id: 'call_rec_123',
                      function: {
                        name: 'project_recommendation',
                        arguments: JSON.stringify({ intent: 'Three.js 3D website' }),
                      },
                    },
                  ],
                },
              },
            ],
          }),
        };
      } else {
        // Second turn: Groq synthesizes response successfully
        return {
          ok: true,
          json: async () => ({
            choices: [
              {
                message: {
                  role: 'assistant',
                  content:
                    'For an interactive 3D physics website, I recommend Danial\'s **3D Physics Toybox Portfolio** featuring Three.js, React Three Fiber, and Rapier Physics.',
                },
              },
            ],
          }),
        };
      }
    };

    const resSynthSuccess = createMockRes();
    await chatHandler(
      {
        method: 'POST',
        headers: {},
        body: { query: 'I want a Three.js 3D physics website' },
      },
      resSynthSuccess
    );
    assert(resSynthSuccess.statusCode === 200, 'Tool succeeds and synthesis succeeds with 200 OK');
    assert(resSynthSuccess.body.reply.includes('3D Physics Toybox'), 'Synthesized reply contains project name');
    assert(resSynthSuccess.body.toolExecuted === 'project_recommendation', 'Captures executed tool name');

    // 3.2: Tool succeeds AND second-turn synthesis fails (e.g. 500 error / rate limit)
    fetchCallCount = 0;
    global.fetch = async (url, options) => {
      fetchCallCount++;
      if (fetchCallCount === 1) {
        return {
          ok: true,
          json: async () => ({
            choices: [
              {
                message: {
                  role: 'assistant',
                  tool_calls: [
                    {
                      id: 'call_rec_456',
                      function: {
                        name: 'project_recommendation',
                        arguments: JSON.stringify({ intent: 'interactive 3D physics simulation' }),
                      },
                    },
                  ],
                },
              },
            ],
          }),
        };
      } else {
        // Second turn fails with 500 or timeout
        return {
          ok: false,
          status: 500,
          statusText: 'Internal Server Error',
        };
      }
    };

    const resSynthFail = createMockRes();
    await chatHandler(
      {
        method: 'POST',
        headers: {},
        body: { query: 'Show me your 3D physics projects' },
      },
      resSynthFail
    );
    assert(resSynthFail.statusCode === 200, 'Tool succeeds and synthesis fails returns 200 OK via structured fallback');
    assert(resSynthFail.body.reply.includes('3D Physics Toybox'), 'Fallback contains verified project title');
    assert(resSynthFail.body.reply.includes('Three.js') || resSynthFail.body.reply.includes('WebGL'), 'Fallback contains verified tech stack');
    assert(
      !resSynthFail.body.reply.toLowerCase().includes('i retrieved the relevant portfolio data for you'),
      'Fallback never returns useless generic one-liner'
    );
    assert(!resSynthFail.body.reply.includes('stack') && !resSynthFail.body.reply.includes('at '), 'Never exposes raw stack trace');

    // 3.3: Tool succeeds AND synthesis returns malformed / generic output
    fetchCallCount = 0;
    global.fetch = async (url, options) => {
      fetchCallCount++;
      if (fetchCallCount === 1) {
        return {
          ok: true,
          json: async () => ({
            choices: [
              {
                message: {
                  role: 'assistant',
                  tool_calls: [
                    {
                      id: 'call_brief_789',
                      function: {
                        name: 'project_brief_generator',
                        arguments: JSON.stringify({
                          projectType: 'Interactive 3D WebGL Showcase',
                          description: '3D product viewer with physics and shaders',
                        }),
                      },
                    },
                  ],
                },
              },
            ],
          }),
        };
      } else {
        // Model returns a generic empty or unhelpful placeholder
        return {
          ok: true,
          json: async () => ({
            choices: [
              {
                message: {
                  role: 'assistant',
                  content: 'I retrieved the relevant portfolio data for you.',
                },
              },
            ],
          }),
        };
      }
    };

    const resMalformedSynth = createMockRes();
    await chatHandler(
      {
        method: 'POST',
        headers: {},
        body: { query: 'Generate brief for 3D showcase' },
      },
      resMalformedSynth
    );
    assert(resMalformedSynth.statusCode === 200, 'Recovers from generic synthesis with 200 OK');
    assert(
      resMalformedSynth.body.reply.includes('Project Brief') || resMalformedSynth.body.reply.includes('PROJECT BRIEF'),
      'Replaces generic synthesis with structured project brief'
    );
    assert(
      !resMalformedSynth.body.reply.toLowerCase().includes('i retrieved the relevant portfolio data for you'),
      'Overwrites generic message with rich grounded markdown'
    );

    // 3.4: Rate-limit (429) or timeout during second synthesis turn
    fetchCallCount = 0;
    global.fetch = async (url, options) => {
      fetchCallCount++;
      if (fetchCallCount === 1) {
        return {
          ok: true,
          json: async () => ({
            choices: [
              {
                message: {
                  role: 'assistant',
                  tool_calls: [
                    {
                      id: 'call_search_999',
                      function: {
                        name: 'portfolio_search',
                        arguments: JSON.stringify({ query: 'Three.js' }),
                      },
                    },
                  ],
                },
              },
            ],
          }),
        };
      } else {
        // Second turn encounters 429 rate limit
        return {
          ok: false,
          status: 429,
          statusText: 'Too Many Requests',
        };
      }
    };

    const resRateLimit = createMockRes();
    await chatHandler(
      {
        method: 'POST',
        headers: {},
        body: { query: 'Search Three.js' },
      },
      resRateLimit
    );
    assert(resRateLimit.statusCode === 200, 'Recovers from rate limit with 200 OK');
    assert(resRateLimit.body.reply.includes('3D Physics Toybox'), 'Rate-limit fallback includes search results');

    // 3.5: Multiple tools return data in a single turn
    fetchCallCount = 0;
    global.fetch = async (url, options) => {
      fetchCallCount++;
      if (fetchCallCount === 1) {
        return {
          ok: true,
          json: async () => ({
            choices: [
              {
                message: {
                  role: 'assistant',
                  tool_calls: [
                    {
                      id: 'call_multi_1',
                      function: {
                        name: 'portfolio_search',
                        arguments: JSON.stringify({ query: 'Three.js' }),
                      },
                    },
                    {
                      id: 'call_multi_2',
                      function: {
                        name: 'project_recommendation',
                        arguments: JSON.stringify({ intent: '3D physics website' }),
                      },
                    },
                  ],
                },
              },
            ],
          }),
        };
      } else {
        // Second turn fails to test multi-tool fallback synthesis
        return {
          ok: false,
          status: 500,
        };
      }
    };

    const resMultiTools = createMockRes();
    await chatHandler(
      {
        method: 'POST',
        headers: {},
        body: { query: 'Tell me everything about your 3D work' },
      },
      resMultiTools
    );
    assert(resMultiTools.statusCode === 200, 'Multiple tools executed and returned with 200 OK');
    assert(Array.isArray(resMultiTools.body.toolResult), 'Handles multiple tool results array');
    assert(resMultiTools.body.reply.includes('---'), 'Combines multiple tool fallback sections cleanly');
  } finally {
    global.fetch = origFetch;
    if (origApiKey !== undefined) {
      process.env.GROQ_API_KEY = origApiKey;
    } else {
      delete process.env.GROQ_API_KEY;
    }
  }

  console.log('\n====================================================');
  console.log(`ENDPOINT TESTS: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runApiTests();
