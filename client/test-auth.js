import axios from 'axios';

const run = async () => {
    try {
        const uniqueId = Date.now();
        console.log(`\nTesting Registration for user${uniqueId}...`);

        // 1. Register with new user
        const regRes = await axios.post('http://localhost:5000/api/auth/register', {
            username: `user${uniqueId}`,
            email: `user${uniqueId}@test.com`,
            password: 'password123'
        });

        if (regRes.data.token) {
            console.log('✅ Registration Successful! Token received.');
        } else {
            console.error('❌ Registration Failed: No token received');
            return;
        }

        const token = regRes.data.token;

        // 2. Test Login
        console.log('\nTesting Login...');
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: `user${uniqueId}@test.com`,
            password: 'password123'
        });

        if (loginRes.data.token) {
            console.log('✅ Login Successful! Token received.');
        } else {
            console.error('❌ Login Failed: No token received');
        }

        // 3. Fetch User Data (using login token to be sure)
        console.log('Testing User Fetching...');
        const userRes = await axios.get('http://localhost:5000/api/auth/user', {
            headers: { 'x-auth-token': loginRes.data.token }
        });

        if (userRes.data.username === `user${uniqueId}`) {
            console.log(`✅ User Fetch Successful! Welcome, ${userRes.data.username}`);
        } else {
            console.error('❌ User Fetch Failed: Data mismatch');
        }

        // 3. Test Duplicate Registration (Error Handling)
        console.log('\nTesting Duplicate Registration...');
        try {
            await axios.post('http://localhost:5000/api/auth/register', {
                username: `user${uniqueId}`,
                email: `user${uniqueId}@test.com`,
                password: 'password123'
            });
            console.error('❌ Duplicate Registration Failed: Should have thrown an error but didn\'t');
        } catch (err) {
            if (err.response && err.response.status === 400 && err.response.data.msg === 'User already exists') {
                console.log('✅ Duplicate Registration Correctly Rejected: "User already exists"');
            } else {
                console.error('❌ Unexpected Error during duplicate registration:', err.message);
            }
        }

    } catch (err) {
        console.error('❌ Error:', err.response ? err.response.data : err.message);
    }
};

run();
