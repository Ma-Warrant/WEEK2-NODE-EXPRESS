require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT;



//  1. Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


// 2. Custom Logging Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} ${new Date()}`);
    next();
});

// 3. Post Method
app.post('/user', (req, res) => {
    const {name, email} = req.body;

    //Validation
    if (!name || !email) {
        return res.status(400).send('Name and email required');
    };
    res.json({ message : `Hello ${name}`}); 
    
}); 


// 4. Route Params
app.get('/user/:id', (req, res) =>{
    const userId = req.params.id;
    res.send(`User ${userId} profile.`)
}); 


// 5. Serving a static HTML page at url '/'
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});


// 6. Get Method: changed path ('/') to '/week2'
app.get('/week2', (req, res) => {
    res.send("My week 2 API!");
}); 


app.listen(PORT, () => {
    console.log(`Sever running on http://localhost:${PORT}`);
});



