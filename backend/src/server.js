require('dotenv').config();
const express = require('express');
const cors = require('cors');

const dealsRoutes = require('./routes/dealsRoutes');
const gamesRoutes = require('./routes/gamesRoutes');
const storesRoutes = require('./routes/storesRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/deals', dealsRoutes);
app.use('/api/games', gamesRoutes);
app.use('/api/stores', storesRoutes);

app.listen(PORT, () => {
    console.log(`Servidor backend rodando em http://localhost:${PORT}`);
});