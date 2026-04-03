require('dotenv').config();
const mongoose = require('mongoose');

console.log('Testing with URI:', process.env.MONGODB_URI);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Successfully connected!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Connection error:');
    console.error(err);
    process.exit(1);
  });
