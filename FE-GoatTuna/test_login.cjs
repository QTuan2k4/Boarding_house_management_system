const axios = require('axios');

async function test() {
  try {
    const loginRes = await axios.post('http://localhost:8080/api/v1/auth/login', {
      username: 'admin',
      password: 'password' // guessing default
    });
    const token = loginRes.data.data.accessToken;
    
    const invoicesRes = await axios.get('http://localhost:8080/api/v1/invoices', {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(JSON.stringify(invoicesRes.data, null, 2));
  } catch (e) {
    console.error(e.response ? e.response.data : e.message);
  }
}
test();
