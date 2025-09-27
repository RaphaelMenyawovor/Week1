const express = require('express');
const cors = require('cors'); 
require('dotenv').config(); 


const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');

const app = express(); 


app.use(cors()); 
app.use(express.json()); 

app.use('/auth', authRoutes);
app.use('/profile', profileRoutes);

app.get('/health', (req, res) => {
    res.json({ success: true, message: 'API is running' });
});

const PORT = process.env.PORT || 3000; 
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    
});
