const axios = require('axios');

// Set global Axios defaults
axios.defaults.baseURL = 'https://jsonplaceholder.typicode.com';
axios.defaults.headers.common['Authorization'] = 'Bearer your-token-here';
axios.defaults.headers.post['Content-Type'] = 'application/json';

// Request body
const request = {
  title: 'Global Config Example',
  body: 'Using global axios configuration',
  userId: 1
};

// Make POST request using global configuration
axios.post('/posts', request)
  .then(response => {
    console.log('Response:', response.data);
  })
  .catch(error => {
    console.error('Error:', error);
  });
