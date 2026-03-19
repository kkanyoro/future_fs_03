require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Clean up the env variable just in case it has a trailing slash
const envOrigin = (process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/$/, '');
const PORT = process.env.PORT || 5000;

// Middleware
const corsOptions = {
    origin: function (origin, callback) {
        const whitelist = [
            envOrigin,
            'http://localhost:3000',
            'http://localhost:3001'
        ];

        // Using .includes() is cleaner than indexOf() !== -1
        if (!origin || whitelist.includes(origin)) {
            callback(null, true);
        } else {
            console.error(`Blocked by CORS: Origin ${origin} not in whitelist.`);
            callback(new Error('Not allowed by CORS - Edgewalk Security'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // Explicitly allow OPTIONS for preflight requests
    credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// Import Routes
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Mount Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Health Check
app.get('/', (req, res) => res.send('Edgewalk SQL API is live'));

app.listen(PORT, () => {
    console.log(`Edgewalk API running at http://localhost:${PORT}`);
});