const express = require('express');
const mysql = require('mysql2/promise');
const redis = require('redis');

const app = express();
app.use(express.json());

// 1. Setup MySQL & Redis
const db = mysql.createPool({ 
    host: 'database', 
    user: 'root', 
    password: 'rootpassword', 
    database: 'exam_db' 
});

const cache = redis.createClient({ url: 'redis://cache:6379' });

cache.on('error', err => console.log('Redis Error', err));
cache.connect().then(() => console.log("Connected to Redis!"));

// 2. ROUTES
// This handles http://localhost/api/status
app.get('/api/status', async (req, res) => {
    try {
        const hits = await cache.incr('hits');
        res.json({ message: "Backend Live via /api/status", redis_hits: hits });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// This handles the "Cannot GET /status" error by providing the route
app.get('/status', async (req, res) => {
    try {
        const hits = await cache.incr('hits');
        res.json({ message: "Backend Live via /status", redis_hits: hits });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. SUBMIT DATA
app.post('/api/save', async (req, res) => {
    try {
        await db.execute('CREATE TABLE IF NOT EXISTS info (name VARCHAR(255))');
        await db.execute('INSERT INTO info (name) VALUES (?)', [req.body.name || 'Exam User']);
        res.json({ message: "Saved to MySQL!" });
    } catch (err) {
        res.status(500).json({ error: "Database Error" });
    }
});

app.listen(8080, () => {
    console.log("Server running on port 8080");
});