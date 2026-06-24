const mongoose = require('mongoose');

// Replace with your local or Atlas MongoDB URI string
const MONGODB_URI = 'mongodb://localhost:27017/foodblog'; 

const connectDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('MongoDB connected successfully! 🍃');
    } catch (err) {
        console.error('MongoDB connection failed:', err.message);
        process.exit(1); // Stop the app if connection fails
    }
};

module.exports = connectDB;