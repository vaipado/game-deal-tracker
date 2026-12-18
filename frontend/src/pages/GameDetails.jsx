import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useStores } from '../hooks/useStores';

export default function GameDetails() {
  const { id } = useParams();
  const { storesMap } = useStores();
  const [gameData, setGameData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGameDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/games/${id}`);
        setGameData(response.data);
      } catch (err) {
        console.error('Erro ao buscar detalhes:', err);
        setError('Não foi possível carregar os detalhes deste jogo.');
      } finally {
        setLoading(false);
      }
    };

    fetchGameDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="details-page" aria-hidden="true">
        <div className="skeleton skeleton--hero" />
        <div className="store-list">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="skeleton skeleton--row" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-page">
        <Link to="/" className="back-link">
          ← Voltar para ofertas
        </Link>
        <div className="error-box">{error}</div>
      </div>
    );
  }

  if (!gameData) return null;

  const { info, cheapestPriceEver, deals } = gameData;
  const formattedLowestPriceDate = cheapestPriceEver?.date
    ? new Date(cheapestPriceEver.date * 1000).toLocaleDateString('pt-BR', {
      timeZone: 'UTC',
    })
    : null;

  return (
    <div className="details-page">
      <Link to="/" className="back-link">
        ← Voltar para ofertas
      </Link>

      <div className="game-hero">
        <div className="game-hero__media">
          <img src={info.thumb} alt={info.title} className="game-hero__img" />
        </div>
        <div className="game-hero__info">
          <h1 className="game-hero__title">{info.title}</h1>
          {cheapestPriceEver?.price != null && (
            <p className="game-hero__lowest">
              Menor preço histórico registrado:{' '}
              <strong className="game-hero__price">
                US$ {cheapestPriceEver.price}
              </strong>
              {formattedLowestPriceDate && (
                <span className="game-hero__date">
                  {' '}em {formattedLowestPriceDate}
                </span>
              )}
            </p>
          )}
        </div>
      </div>

      <h2 className="section-title">Comparação de Preços Atuais</h2>
      <p className="section-note">
        Valores em dólares americanos (US$) de lojas internacionais — não refletem preços regionais do Brasil.
      </p>
      <div className="store-list">
        {deals.map((deal) => {
          const store = storesMap[deal.storeID];
          const savings = Number(deal.savings);

          return (
            <div key={deal.dealID} className="store-row">
              <div className="store-row__left">
                {store && (
                  <img
                    src={`https://www.cheapshark.com${store.images.icon}`}
                    alt={store.storeName}
                    className="store-row__icon"
                  />
                )}
                <div>
                  <strong className="store-row__name">
                    {store ? store.storeName : `Loja ID: ${deal.storeID}`}
                  </strong>
                  <p className="store-row__savings">
                    Desconto: {Math.round(savings)}%
                  </p>
                </div>
              </div>

              <div className="store-row__right">
                <div className="store-row__prices">
                  {savings > 0 && (
                    <span className="store-row__old-price">
                      US$ {deal.retailPrice}
                    </span>
                  )}
                  <strong className="store-row__price">US$ {deal.price}</strong>
                </div>

                <a
                  href={`https://www.cheapshark.com/redirect?dealID=${deal.dealID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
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