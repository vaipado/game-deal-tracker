import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function GameDetails() {
  const { id } = useParams();
  const [gameData, setGameData] = useState(null);
  const [storesMap, setStoresMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGameAndStores = async () => {
      setLoading(true);
      try {
        const [gameResponse, storesResponse] = await Promise.all([
          api.get(`/games/${id}`),
          api.get('/stores'),
        ]);

        const map = {};
        storesResponse.data.forEach((store) => {
          map[store.storeID] = store;
        });

        setGameData(gameResponse.data);
        setStoresMap(map);
      } catch (err) {
        console.error('Erro ao buscar detalhes:', err);
        setError('Não foi possível carregar os detalhes deste jogo.');
      } finally {
        setLoading(false);
      }
    };

    fetchGameAndStores();
  }, [id]);

  if (loading) return <div style={{ padding: '20px' }}>Carregando detalhes...</div>;
  if (error) return <div style={{ padding: '20px' }}>{error}</div>;
  if (!gameData) return null;

  const { info, cheapestPriceEver, deals } = gameData;
  const formattedLowestPriceDate = cheapestPriceEver?.date
    ? new Date(cheapestPriceEver.date * 1000).toLocaleDateString('pt-BR', {
      timeZone: 'UTC',
    })
    : null;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/" style={{ display: 'inline-block', marginBottom: '20px' }}>
        ← Voltar para ofertas
      </Link>

      {/* Cabeçalho do Jogo */}
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '30px' }}>
        <img src={info.thumb} alt={info.title} style={{ borderRadius: '8px', maxWidth: '250px' }} />
        <div>
          <h1 style={{ margin: '0 0 10px 0' }}>{info.title}</h1>
          <p style={{ margin: 0, fontSize: '1.1rem' }}>
            Menor preço histórico registrado:{' '}
            <strong style={{ color: '#2e7d32' }}>${cheapestPriceEver.price}</strong>
            {formattedLowestPriceDate && (
              <span style={{ color: '#666', fontSize: '0.95rem' }}>
                {' '}em {formattedLowestPriceDate}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Lista de Ofertas por Loja */}
      <h2>Comparação de Preços Atuais</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {deals.map((deal) => {
          const store = storesMap[deal.storeID];

          return (
            <div
              key={deal.dealID}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid #ccc',
                padding: '15px',
                borderRadius: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {store && (
                  <img
                    src={`https://www.cheapshark.com${store.images.icon}`}
                    alt={store.storeName}
                    style={{ width: '24px', height: '24px' }}
                  />
                )}
                <div>
                  <strong>{store ? store.storeName : `Loja ID: ${deal.storeID}`}</strong>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.9rem', color: '#666' }}>
                    Desconto: {Math.round(deal.savings)}%
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ textDecoration: 'line-through', color: '#888', marginRight: '8px' }}>
                    ${deal.retailPrice}
                  </span>
                  <strong style={{ color: 'green', fontSize: '1.2rem' }}>
                    ${deal.price}
                  </strong>
                </div>

                <a
                  href={`https://www.cheapshark.com/redirect?dealID=${deal.dealID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '8px 14px',
                    backgroundColor: '#1976d2',
                    color: '#fff',
                    textDecoration: 'none',
                    borderRadius: '4px',
                  }}
                >
                  Ir para Loja
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}