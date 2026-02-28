const jwt = require('jsonwebtoken');
const db = require('../config/db');

// Admin Login
exports.login = async (req, res) => {
    const { password } = req.body;

    const secret = process.env.JWT_SECRET || 'nyus_secret';

    if (password === process.env.ADMIN_PASSWORD) {
        const token = jwt.sign({ id: 'admin_kevin' }, secret, { expiresIn: '1d' });
        return res.json({ token });
    }

    res.status(401).json({ message: "Incorrect password. Access denied." });
};

// Get Dashboard Stats
exports.getStats = async (req, res) => {
    try {
        const [totalOrders] = await db.query('SELECT COUNT(*) as count, SUM(total_amount) as revenue FROM Orders');
        const [lowStock] = await db.query('SELECT name, stock_count FROM Product WHERE stock_count < 5');
        res.json({ stats: totalOrders[0], inventoryAlerts: lowStock });
    } catch (error) {
        res.status(500).json({ message: "Error fetching stats" });
    }
};

// Create Product
exports.createProduct = async (req, res) => {
    const { name, price, type, image_url, description, stock_count } = req.body;
    try {
        await db.query(
            'INSERT INTO Product (name, price, type, image_url, description, stock_count) VALUES (?, ?, ?, ?, ?, ?)',
            [name, price, type, image_url, description, stock_count]
        );
        res.status(201).json({ message: "Product drop successful." });
    } catch (error) {
        res.status(500).json({ message: "Database insertion failed." });
    }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM Product WHERE id = ?', [id]);
        res.json({ message: "Product removed from inventory." });
    } catch (error) {
        res.status(500).json({ message: "Deletion failed." });
    }
};

// Get Orders
exports.getOrders = async (req, res) => {
    try {
        const [orders] = await db.query('SELECT * FROM Orders ORDER BY createdAt DESC');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve ledger." });
    }
};

// Get a single product for the edit form
exports.getProductById = async (req, res) => {
    const { id } = req.params;
    try {
        const [product] = await db.query('SELECT * FROM Product WHERE id = ?', [id]);
        if (product.length === 0) return res.status(404).json({ message: "Product not found" });
        res.json(product[0]);
    } catch (error) {
        res.status(500).json({ message: "Error fetching product" });
    }
};

// Update existing product
exports.updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, type, image_url, description, stock_count } = req.body;
    try {
        await db.query(
            'UPDATE products SET name=?, price=?, type=?, image_url=?, description=?, stock_count=? WHERE id=?',
            [name, price, type, image_url, description, stock_count, id]
        );
        res.json({ message: "Product updated successfully." });
    } catch (error) {
        res.status(500).json({ message: "Update failed." });
    }
};