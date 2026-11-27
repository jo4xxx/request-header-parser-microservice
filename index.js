// Initialize project
require('dotenv').config();
var express = require('express');
var app = express();

// Enable CORS
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files
app.use(express.static('public'));

// Trust reverse proxy
app.set('trust proxy', 1);

// Homepage
app.get('/', function (req, res) {
    res.sendFile(__dirname + '/views/index.html');
});

// Hello API
app.get('/api/hello', function (req, res) {
    res.json({ greeting: 'hello API' });
});

// Request Header Parser Microservice
app.get('/api/whoami', function (req, res) {
    res.json({
        ipaddress: req.ip,
        language: req.headers['accept-language'],
        software: req.headers['user-agent']
    });
});

// Start server
var listener = app.listen(process.env.PORT || 3000, function () {
    console.log('Your app is listening on port ' + listener.address().port);
});