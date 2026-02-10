const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

const testHealth = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/health`);
        console.log('GET /health:', res.status, res.data);
    } catch (err) {
        console.error('GET /health failed:', err.message);
    }
};

const testPost = async (payload, name) => {
    try {
        const res = await axios.post(`${BASE_URL}/bfhl`, payload);
        console.log(`POST /bfhl (${name}):`, res.status, JSON.stringify(res.data, null, 2));
    } catch (err) {
        console.error(`POST /bfhl (${name}) failed:`, err.response ? err.response.data : err.message);
    }
};

const runTests = async () => {
    console.log('Starting tests...');
    await testHealth();

    // Valid cases
    await testPost({ fibonacci: 5 }, 'Fibonacci');
    await testPost({ prime: [10, 2, 3, 5, 7, 11, 13, 4] }, 'Prime');
    await testPost({ lcm: [4, 6, 8] }, 'LCM');
    await testPost({ hcf: [24, 36, 60] }, 'HCF');

    // My API key is placeholder, so AI might fail or return error, but let's test the flow
    // I will mock the AI response in my head, but code will try to hit Google. 
    // If no key in .env, it should return error.
    await testPost({ AI: "What is the capital of India?" }, 'AI');

    // Invalid cases
    await testPost({}, 'Empty Body');
    await testPost({ fibonacci: 5, prime: [] }, 'Multiple Keys');
    await testPost({ fibonacci: "five" }, 'Invalid Type');
    await testPost({ invalid: 123 }, 'Invalid Key');
};

runTests();
