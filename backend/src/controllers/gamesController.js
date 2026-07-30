const api = require('../services/api');

exports.searchGames = async (req, res) => {
    try {
        const response = await api.get('/games', { params: req.query });
        res.status(200).json(response.data);
    } catch (error) {
        console.error('Erro ao buscar jogos:', error.message);
        res.status(500).json({ error: 'Erro interno ao consultar os jogos.' });
    }
};

exports.getGameById = async (req, res) => {
    try {
        const { id } = req.params;
        const response = await api.get('/games', { params: { id } });
        res.status(200).json(response.data);
    } catch (error) {
        console.error('Erro ao buscar detalhes do jogo:', error.message);
        res.status(500).json({ error: 'Erro interno ao consultar detalhes do jogo.' });
    }
};