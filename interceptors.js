const axios = require('axios');

// Request Interceptor
axios.interceptors.request.use(
  config => {
    console.log('Request Sent:', config.method.toUpperCase(), config.url);
    config.headers['Authorization'] = 'Bearer your-token-here';
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Response Interceptor
axios.interceptors.response.use(
  response => {
    console.log('Response Received:', response.status);
    return response;
  },
  error => {
    console.error('Response Error:', error.response?.status || error.message);
    return Promise.reject(error);
  }
);

// Example Request
axios.get('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    console.log('Data:', response.data);
  })
  .catch(error => {
    console.log('Error occurred:', error.message);
  });
