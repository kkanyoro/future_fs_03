const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.post('/', async (req, res) => {
    const { customerName, phoneNumber, location, items, totalAmount } = req.body;
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // Insert User
        const [userResult] = await connection.query(
            'INSERT INTO User (name, phone_number, location) VALUES (?, ?, ?)',
            [customerName, phoneNumber, location]
        );
        const userId = userResult.insertId;

        // Create Order
        const orderStatus = 'PENDING_CONFIRMATION';
        const [orderResult] = await connection.query(
            'INSERT INTO Orders (user_id, total_amount, status) VALUES (?, ?, ?)',
            [userId, totalAmount, orderStatus]
        );
        const orderId = orderResult.insertId;

        // Insert into OrderItem AND Update Stock
        for (const item of items) {
            // Record the item in the order
            await connection.query(
                'INSERT INTO OrderItem (order_id, product_id, quantity, size, color) VALUES (?, ?, ?, ?, ?)',
                [orderId, item.id, item.quantity, item.size || 'N/A', item.color || 'Original']
            );

            // Reduce Stock Count
            const [updateResult] = await connection.query(
                'UPDATE Product SET stock_count = stock_count - ? WHERE id = ? AND stock_count >= ?',
                [item.quantity, item.id, item.quantity]
            );

            // Check if stock available
            if (updateResult.affectedRows === 0) {
                throw new Error(`Insufficient stock for product ID: ${item.id}`);
            }
        }

        // make all changes above permanent
        await connection.commit();

        res.status(201).json({
            message: 'Order recorded successfully!',
            orderId
        });

    } catch (error) {
        await connection.rollback();
        console.error('Checkout Error:', error.message);

        const statusCode = error.message.includes('Insufficient stock') ? 400 : 500;
        res.status(statusCode).json({ error: error.message || 'Checkout failed' });

    } finally {
        // Release the connection back to the pool
        connection.release();
    }
});

module.exports = router;