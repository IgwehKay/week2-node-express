//server.js
require("dotenv").config();
const express = require('express'); //import framework
const app = express();              // create app instance
const PORT = process.env.PORT;                 // Config port (env var later)

app.use(express.json());

app.use((req, res, next) => {
    // logs every request
    console.log(`${req.method} ${req.url} - ${new Date()}`);
    next(); // Pass to next handler (required!)
});

app.use((req, res, next) => {
    console.log('hello, I am here');
next(); // Pass to next handler (required!)
});

app.post ('/echo',(req, res) => {
    res.json({ echoed: req.body }); // req.body now available!
    console.log (req.body);
});

app.get("/", (req, res) => {     // Route: GET / (home) - No more if/else!
    res.send("<h1>Hello from Express!</h1>"); //Response: HTML or text (headers auto!)
    //res.json({ message: "JSON response"}); // Alternative: JSON

});

// req.body is for data sent by the client (POST/PUT requests)

app.get("/hello", (req, res) => {
    const message = "Hello, from Express.js!";

    console.log(message); // 👈 This prints in terminal
    res.send(`<h1>${message}</h1>`); // 👈 This sends to browser
});

// to get a particular user ID
app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    console.log(id);
    res.send (id);
});

app.get('/search', (req, res) => {
    const id = req.query.id;
    console.log(id);
    res.send (id);
});

app.get("/about", (req, res) => {
    res.send ('hello');
});

app.post('/register', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({error: 'Missing fields' });
    // Simulate DB save
    res.status(201).json({ message: `Registered: ${name} (${email})` });
});



app.listen(PORT, () => {        //start server
    console.log('Server running on http://localhost:$(PORT)');
});