const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const orderRoutes = require('./routes/orderRoutes');  // ✅ Import routes

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ This defines that all routes start with /api/orders
app.use('/api/orders', orderRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

