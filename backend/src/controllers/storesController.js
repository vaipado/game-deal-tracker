const api = require('../services/api');

let cachedStores = null;

exports.getStores = async (req, res) => {
    try {
        if (cachedStores) return res.status(200).json(cachedStores);

        const response = await api.get('/stores');
        cachedStores = response.data;
        res.status(200).json(cachedStores);
    } catch (error) {
        console.error('Erro ao buscar lojas:', error.message);
        res.status(500).json({ error: 'Erro interno ao consultar as lojas.' });
    }
};