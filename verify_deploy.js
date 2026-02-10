const https = require('https');

const postData = (url, data) => {
    return new Promise((resolve, reject) => {
        const body = JSON.stringify(data);
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body)
            }
        };

        const req = https.request(url, options, (res) => {
            let resData = '';
            res.on('data', (chunk) => resData += chunk);
            res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(resData) }));
        });

        req.on('error', reject);
        req.write(body);
        req.end();
    });
};

async function testDeployed() {
    const baseUrl = 'https://bajaj-api-test-vinitrana.onrender.com';
    try {
        console.log("Testing Deployed POST /bfhl (fibonacci: 7)...");
        const fib = await postData(`${baseUrl}/bfhl`, { fibonacci: 7 });
        console.log("Response:", JSON.stringify(fib, null, 2));

        if (fib.statusCode === 200 && fib.body.is_success) {
            console.log("DEPLOYMENT VERIFICATION: PASS");
        } else {
            console.log("DEPLOYMENT VERIFICATION: FAIL");
        }
    } catch (error) {
        console.error("Verification error:", error.message);
    }
}

testDeployed();
