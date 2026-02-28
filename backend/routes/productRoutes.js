const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all shoes
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Product');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Database error fetching products' });
    }
});

// Get shoes by type (Sneaker vs Formal)
router.get('/type/:type', async (req, res) => {
    const { type } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM Product WHERE type = ?', [type]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Database error filtering products' });
    }
});

// Get a single shoe by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM Product WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Shoe not found' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Database error fetching shoe details' });
    }
});

module.exports = router;