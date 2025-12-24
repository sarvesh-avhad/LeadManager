const express = require('express');
const cors = require('cors');
const { syncDatabase } = require('./models');
const authRoutes = require('./routes/authRoutes');
const leadRoutes = require('./routes/leadRoutes');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    await syncDatabase();
});
