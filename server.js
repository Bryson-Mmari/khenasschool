require('dotenv').config();
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

// PostgreSQL Connection
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

// Test DB Connection
pool.connect((err, client, release) => {
    if (err) {
        return console.error('Error acquiring client', err.stack);
    }
    console.log('Successfully connected to PostgreSQL');
    release();
});

app.use(cors());
app.use(bodyParser.json());

// Serve static frontend files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '.')));

// Specific route for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Multer storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const type = req.query.type || 'others';
        const dir = path.join(__dirname, 'uploads', type);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'khenas_admin_2026';

// Auth middleware
const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader === ADMIN_PASSWORD) {
        next();
    } else {
        res.status(401).json({ error: 'Unauthorized' });
    }
};

// Login Route
app.post('/api/login', (req, res) => {
    if (req.body.password === ADMIN_PASSWORD) {
        res.json({ success: true, token: ADMIN_PASSWORD });
    } else {
        res.status(401).json({ success: false, message: 'Invalid password' });
    }
});

// Fetch all data
app.get('/api/data', async (req, res) => {
    try {
        const events = await pool.query('SELECT * FROM events ORDER BY date DESC');
        const gallery = await pool.query('SELECT * FROM gallery ORDER BY created_at DESC');
        res.json({
            events: events.rows,
            gallery: gallery.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// Add Event
app.post('/api/events', authenticate, upload.single('image'), async (req, res) => {
    const { title, description, date } = req.body;
    const image = req.file ? `/uploads/events/${req.file.filename}` : req.body.imageUrl;
    
    try {
        const result = await pool.query(
            'INSERT INTO events (title, description, date, image) VALUES ($1, $2, $3, $4) RETURNING *',
            [title, description, date, image]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to add event' });
    }
});

// Delete Event
app.delete('/api/events/:id', authenticate, async (req, res) => {
    try {
        await pool.query('DELETE FROM events WHERE id = $1', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete event' });
    }
});

// Add to Gallery
app.post('/api/gallery', authenticate, upload.single('image'), async (req, res) => {
    const url = req.file ? `/uploads/gallery/${req.file.filename}` : req.body.imageUrl;
    const alt = req.body.alt || 'Gallery Image';
    
    try {
        const result = await pool.query(
            'INSERT INTO gallery (url, alt) VALUES ($1, $2) RETURNING *',
            [url, alt]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to add to gallery' });
    }
});

// Delete from Gallery
app.delete('/api/gallery/:id', authenticate, async (req, res) => {
    try {
        await pool.query('DELETE FROM gallery WHERE id = $1', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete gallery item' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
