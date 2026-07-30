const api = require('../services/api');

exports.getDeals = async (req, res) => {
    try {
        const response = await api.get('/deals', { params: req.query });
        res.status(200).json(response.data);
    } catch (error) {
        console.error('Erro ao buscar ofertas:', error.message);
        res.status(500).json({ error: 'Erro interno ao consultar as ofertas.' });
    }
};