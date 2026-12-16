import React, { useState, useEffect } from 'react';
import api from '../services/api';
import GameCard from '../components/GameCard';
import SearchBar from '../components/SearchBar';

export default function Home() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDeals = async () => {
    setLoading(true);
    try {
      const response = await api.get('/deals');
      setDeals(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (title) => {
    setLoading(true);
    try {
      // Repassa o termo de busca para o backend via query params
      const response = await api.get('/games', { params: { title } });
      
      // A rota de busca retorna chaves diferentes da rota de ofertas,
      // então normalizamos os dados para o formato que o GameCard espera.
      const formattedResults = response.data.map(game => ({
        gameID: game.gameID,
        dealID: game.cheapestDealID,
        title: game.external,
        thumb: game.thumb,
        salePrice: game.cheapest,
        normalPrice: game.cheapest,
        savings: 0
      }));
      setDeals(formattedResults);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeals();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Game Deal Tracker</h1>
      <SearchBar onSearch={handleSearch} />
      
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          {deals.map((deal) => (
            <GameCard key={deal.dealID || deal.gameID} deal={deal} />
          ))}
        </div>
      )}
    </div>
  );
}