require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:3000';
const PORT = process.env.PORT || 5000;

// Middleware
const corsOptions = {
    origin: function (origin, callback) {
        // Allow requests with no origin and check matches with allowed frontends
        const whitelist = [
            allowedOrigin,
            'http://localhost:3000',
            'http://localhost:3001' // running multiple local instances
        ];

        if (!origin || whitelist.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS - Edgewalk Security'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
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