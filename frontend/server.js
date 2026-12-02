const express = require('express');
const path = require('path');

const app = express();
const URL = process.env.BACKEND_URL || 'http://localhost:5000/api';

//express to read form-Data
app.use(express.urlencoded({ extended: true }))


//show html form when you open page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});


//send form data to flask backend
app.post('/submit-form', async (req, res) => {
    const response = await fetch('http://backend:5000/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req.body)
    });

    const result = await response.json();
    res.send(`<h3>${result.message}</h3><a href="/">Go Back</a>`);
})


//to start the server
app.listen(3000, '0.0.0.0', () => {
    console.log('Frontend running on port 3000');
});