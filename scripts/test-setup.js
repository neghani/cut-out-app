#!/usr/bin/env node

const http = require('http');

console.log('🧪 Testing Prompt Image Generator Setup...\n');

// Test backend health endpoint
function testBackend() {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/health',
      method: 'GET',
      timeout: 5000
    };

    const req = http.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.success) {
            console.log('✅ Backend health check passed');
            console.log(`   Server uptime: ${Math.round(response.uptime)}s`);
            console.log(`   Environment: ${response.environment}`);
            resolve(true);
          } else {
            console.log('❌ Backend health check failed');
            console.log(`   Error: ${response.message}`);
            resolve(false);
          }
        } catch (error) {
          console.log('❌ Backend health check failed - Invalid JSON response');
          resolve(false);
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ Backend health check failed - Connection error');
      console.log(`   Error: ${error.message}`);
      resolve(false);
    });

    req.on('timeout', () => {
      console.log('❌ Backend health check failed - Timeout');
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

// Test frontend (check both ports 3000 and 3001)
function testFrontend() {
  return new Promise((resolve, reject) => {
    const testPort = (port) => {
      const options = {
        hostname: 'localhost',
        port: port,
        path: '/',
        method: 'GET',
        timeout: 5000
      };

      const req = http.request(options, (res) => {
        if (res.statusCode === 200) {
          console.log(`✅ Frontend is accessible on port ${port}`);
          resolve(true);
        } else {
          console.log(`❌ Frontend check failed on port ${port} - Status: ${res.statusCode}`);
          resolve(false);
        }
      });

      req.on('error', (error) => {
        if (port === 3000) {
          console.log('Port 3000 not available, trying port 3001...');
          testPort(3001);
        } else {
          console.log('❌ Frontend check failed - Connection error');
          console.log(`   Error: ${error.message}`);
          resolve(false);
        }
      });

      req.on('timeout', () => {
        if (port === 3000) {
          console.log('Port 3000 timeout, trying port 3001...');
          testPort(3001);
        } else {
          console.log('❌ Frontend check failed - Timeout');
          req.destroy();
          resolve(false);
        }
      });

      req.end();
    };

    testPort(3000);
  });
}

// Run tests
async function runTests() {
  console.log('Testing backend on http://localhost:5000...');
  const backendOk = await testBackend();
  
  console.log('\nTesting frontend on http://localhost:3000...');
  const frontendOk = await testFrontend();
  
  console.log('\n📊 Test Results:');
  console.log(`Backend: ${backendOk ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`Frontend: ${frontendOk ? '✅ PASS' : '❌ FAIL'}`);
  
  if (backendOk && frontendOk) {
    console.log('\n🎉 All tests passed! Your setup is working correctly.');
    console.log('\nNext steps:');
    console.log('1. Open http://localhost:3000 in your browser');
    console.log('2. Try generating an image with a prompt');
    console.log('3. Check the console for any errors');
  } else {
    console.log('\n⚠️  Some tests failed. Please check the setup:');
    if (!backendOk) {
      console.log('- Make sure the backend is running: npm run dev:backend');
    }
    if (!frontendOk) {
      console.log('- Make sure the frontend is running: npm run dev:frontend');
    }
  }
}

runTests().catch(console.error);
