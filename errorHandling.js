const axios = require('axios');

const config = {
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer your-token-here'
  },
  auth: {
    username: 'user',
    password: 'password'
  }
};

const request = {
  title: 'New Post',
  body: 'This is a new post created using Axios POST method.',
  userId: 1
};

axios.post('https://jsonplaceholder.typicode.com/posts', request, config)
  .then(response => {
    console.log('Response Data:', response.data);
    console.log('Status Code:', response.status);
  })
  .catch(error => {
    console.error('Error:', error);
  });
