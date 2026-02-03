require('dotenv').config();
const mongoose = require('mongoose');

console.log('Testing MongoDB connection...');
console.log('URI:', process.env.MONGODB_URI);

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ SUCCESS! MongoDB connected!');
  process.exit(0);
})
.catch((err) => {
  console.log('❌ ERROR:', err.message);
  process.exit(1);
});
