require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/1.0/deals', async (req, res) => {
    try {
        const response = await axios.get(`https://www.cheapshark.com/api/1.0/deals`, {
            headers: {
                'User-Agent': 'gameDealTracker/1.0 (carnot.br@gmail.com)'
            }
        });

        res.status(200).json(response.data);
    } catch (error) {
        console.error('Erro ao buscar ofertas:', error.message);
        res.status(500).json({ error: 'Erro interno ao consultar a API de jogos.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor backend rodando em http://localhost:${PORT}`);
});