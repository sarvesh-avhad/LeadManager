const http = require('http');

function makeRequest(path, method, body) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify(body);
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: '/api/auth' + path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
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

        req.write(data);
        req.end();
    });
}

async function testAuth() {
    console.log('Testing Registration...');
    try {
        const regRes = await makeRequest('/register', 'POST', {
            username: 'testuser',
            email: 'test@example.com',
            password: 'password123'
        });
        console.log('Register Response:', regRes);

        console.log('\nTesting Login...');
        const loginRes = await makeRequest('/login', 'POST', {
            email: 'test@example.com',
            password: 'password123'
        });
        console.log('Login Response:', loginRes);

    } catch (error) {
        console.error('Request Error:', error);
    }
}

testAuth();
