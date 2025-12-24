const http = require('http');

function makeRequest(path, method, body, token) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify(body);
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: '/api' + path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        };

        const req = http.request(options, (res) => {
            let responseBody = '';
            res.on('data', (chunk) => {
                responseBody += chunk;
            });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    body: JSON.parse(responseBody || '{}')
                });
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        if (body) req.write(data);
        req.end();
    });
}

async function testPermissions() {
    console.log('--- Setting up: Register Admin & User ---');
    // Helper to register only if not exists (we rely on our new backend 400 check)
    async function registerAndLogin(user) {
        // Register (ignore error if exists)
        await makeRequest('/auth/register', 'POST', user, '').catch(() => { });
        // Login
        const loginRes = await makeRequest('/auth/login', 'POST', { email: user.email, password: user.password }, '');
        return loginRes.body.token;
    }

    const adminToken = await registerAndLogin({ username: 'admin', email: 'admin@test.com', password: '123', role: 'admin' });
    const userToken = await registerAndLogin({ username: 'user', email: 'user@test.com', password: '123', role: 'user' });

    console.log('Admin Token:', adminToken ? 'OK' : 'FAIL');
    console.log('User Token:', userToken ? 'OK' : 'FAIL');

    console.log('\n--- Test 1: Regular User trying to add Lead (Should FAIL 403) ---');
    const userAttempt = await makeRequest('/leads', 'POST', { name: 'Illegal Lead', contact_info: '123' }, userToken);
    console.log(`Status: ${userAttempt.statusCode} (Expected 403)`);

    console.log('\n--- Test 2: Admin trying to add Lead with MISSING fields (Should FAIL 400) ---');
    const invalidAttempt = await makeRequest('/leads', 'POST', { name: 'Incomplete Lead' }, adminToken);
    console.log(`Status: ${invalidAttempt.statusCode} (Expected 400) - Msg: ${invalidAttempt.body.message}`);

    console.log('\n--- Test 3: Admin adding valid Lead (Should PASS 201) ---');
    const validAttempt = await makeRequest('/leads', 'POST', { name: 'Valid Lead', contact_info: '555-0199', requirement: 'Test' }, adminToken);
    console.log(`Status: ${validAttempt.statusCode} (Expected 201)`);

}

testPermissions();
