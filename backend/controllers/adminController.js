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
        const [orderData] = await db.query('SELECT COUNT(*) as count, SUM(total_amount) as revenue FROM Orders');
        const [userData] = await db.query('SELECT COUNT(*) as count FROM User');
        const [lowStock] = await db.query('SELECT name, stock_count FROM Product WHERE stock_count < 5');

        res.json({
            stats: {
                ...orderData[0],
                walkers: userData[0].count
            },
            inventoryAlerts: lowStock
        });
    } catch (error) {
        console.error("Dashboard Stats Error:", error.message);
        res.status(500).json({ message: "Failed to load dashboard metrics." });
    }
};

// Create Product
exports.createProduct = async (req, res) => {
    // Extract the new fields from req.body
    const { name, price, type, image_url, description, stock_count, sizes, colors } = req.body;

    try {
        await db.query(
            'INSERT INTO Product (name, price, type, image_url, description, stock_count, sizes, colors) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [name, price, type, image_url, description, stock_count, sizes, colors]
        );
        res.status(201).json({ message: "Product drop successful." });
    } catch (error) {
        console.error("Create Product Error:", error);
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
        // We select the order details PLUS the name and phone from the User table
        const query = `
            SELECT 
                Orders.id, 
                Orders.total_amount, 
                Orders.status, 
                Orders.createdAt,
                User.name AS customer_name, 
                User.phone_number AS phone
            FROM Orders
            JOIN User ON Orders.user_id = User.id
            ORDER BY Orders.createdAt DESC
        `;

        const [orders] = await db.query(query);

        // Return the combined data to the frontend
        res.json(orders);
    } catch (error) {
        console.error("SQL Join Error:", error);
        res.status(500).json({ message: "Failed to retrieve the order ledger." });
    }
};

exports.getOrderDetails = async (req, res) => {
    const { id } = req.params;
    try {
        const [order] = await db.query(`
            SELECT Orders.*, User.name, User.phone_number 
            FROM Orders 
            JOIN User ON Orders.user_id = User.id 
            WHERE Orders.id = ?`, [id]);

        if (order.length === 0) return res.status(404).json({ message: "Order not found" });

        const [items] = await db.query(`
            SELECT OrderItem.*, Product.name, Product.image_url, Product.price
            FROM OrderItem
            JOIN Product ON OrderItem.product_id = Product.id
            WHERE OrderItem.order_id = ?`, [id]);

        res.json({ ...order[0], items });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving order details." });
    }
};

exports.updateOrderStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    try {
        await db.query('UPDATE Orders SET status = ? WHERE id = ?', [status, id]);
        res.json({ message: "Order status updated successfully." });
    } catch (error) {
        console.error("Status Update Error:", error);
        res.status(500).json({ message: "Failed to update order status." });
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

// Update Product
exports.updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, type, image_url, description, stock_count, sizes, colors } = req.body;

    try {
        await db.query(
            'UPDATE Product SET name = ?, price = ?, type = ?, image_url = ?, description = ?, stock_count = ?, sizes = ?, colors = ? WHERE id = ?',
            [name, price, type, image_url, description, stock_count, sizes, colors, id]
        );
        res.json({ message: "Style updated successfully." });
    } catch (error) {
        console.error("Update Product Error:", error);
        res.status(500).json({ message: "Database update failed." });
    }
};