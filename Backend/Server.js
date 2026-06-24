const express = require('express');
const path = require('path');
const connectDB = require('./Database');
const User = require('./User'); // Imports the clean schema we just fixed

const app = express();
const PORT = 3000;

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../Frontend')));

app.get('/', (req, res) => res.redirect('/Login.html'));

// MongoDB Registration Handler
app.post('/api/signup', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ error: 'User already exists' });

        const newUser = new User({ username, email, password });
        await newUser.save();
        res.status(201).json({ message: 'Registration Successful' });
    } catch (err) {
        res.status(500).json({ error: 'Server database failure during setup.' });
    }
});

// MongoDB Login Handler
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email, password });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid Login' });
        }
        res.json({ success: true, message: 'Login Successful' });
    } catch (err) {
        res.status(500).json({ error: 'Authentication processing failure.' });
    }
});

app.listen(PORT, () => console.log(`Server running smoothly on http://localhost:${PORT}`));