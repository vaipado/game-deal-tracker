const axios = require('axios');

const api = axios.create({
    baseURL: 'https://www.cheapshark.com/api/1.0',
    headers: {
        'User-Agent': 'gameDealTracker/1.0 (carnot.br@gmail.com)'
    }
});

module.exports = api;