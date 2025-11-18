const axios = require('axios');
const { response } = require('express');

//GET Method
axios.get('https://jsonplaceholder.typicode.com/posts')
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    console.error('Error:', error);
  });

  //POST Method

  axios.post('https://jsonplaceholder.typicode.com/posts', {
    title: "New post",
    desc : "content of new post",
    id:1
  })
  .then(response => {
    console.log("post response", response.data);
  })
  .catch(error => {
    console.log("error", error);
    
  });

  //PATCH Method


axios.patch('https://jsonplaceholder.typicode.com/posts/1', {
  title: 'Updated Title'
})
.then(response => {
  console.log('PATCH Response:', response.data);
})
.catch(error => {
  console.error('Error:', error);
});

//DELETE MEthod


axios.delete('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    console.log('Resource deleted successfully!');
    console.log('DELETE Response Status:', response.status);
  })
  .catch(error => {
    console.error('Error:', error);
  });
