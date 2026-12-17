import React from 'react';
import { Link } from 'react-router-dom';

function getScoreColor(score) {
  if (score >= 75) return '#2e7d32'; // Verde
  if (score >= 50) return '#ed6c02'; // Laranja
  return '#d32f2f'; // Vermelho
}

export default function GameCard({ deal, store }) {
  const metacritic = Number(deal.metacriticScore);
  const hasMetacritic = metacritic > 0;

  const hasSteamRating = Boolean(deal.steamRatingText);
  const steamPercent = Number(deal.steamRatingPercent);
  const steamColor =
    hasSteamRating && deal.steamRatingPercent != null
      ? getScoreColor(steamPercent)
      : '#555';

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '220px' }}>
      <img
        src={deal.thumb}
        alt={deal.title}
        style={{ width: '100%', borderRadius: '4px', marginBottom: '10px' }}
      />
      <h3 style={{ fontSize: '1.1rem', margin: '0 0 8px 0' }}>{deal.title}</h3>

      {/* Exibição da Loja (quando disponível) */}
      {store && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '8px',
            fontSize: '0.85rem',
            color: '#444',
          }}
        >
          <img
            src={`https://www.cheapshark.com${store.images.icon}`}
            alt={store.storeName}
            style={{ width: '16px', height: '16px' }}
          />
          <span>{store.storeName}</span>
        </div>
      )}

      {/* Badges de Avaliação (Metacritic e Steam) */}
      {(hasMetacritic || hasSteamRating) && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
          {hasMetacritic && (
            <span
              style={{
                backgroundColor: getScoreColor(metacritic),
                color: '#fff',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                padding: '2px 6px',
                borderRadius: '4px',
              }}
              title="Nota no Metacritic"
            >
              MC: {metacritic}
            </span>
          )}

          {hasSteamRating && (
            <span
              style={{
                border: `1px solid ${steamColor}`,
                color: steamColor,
                fontSize: '0.75rem',
                padding: '1px 6px',
                borderRadius: '4px',
              }}
              title={
                Number(deal.steamRatingCount) > 0
                  ? `${deal.steamRatingCount} avaliações na Steam`
                  : 'Avaliação na Steam'
              }
            >
              Steam: {deal.steamRatingText}
              {deal.steamRatingPercent != null ? ` (${steamPercent}%)` : ''}
            </span>
          )}
        </div>
      )}

      {Number(deal.savings) > 0 && (
        <p style={{ textDecoration: 'line-through', color: '#666', margin: '0' }}>
          De: ${deal.normalPrice}
        </p>
      )}
      <p style={{ color: 'green', fontWeight: 'bold', fontSize: '1.2rem', margin: '5px 0' }}>
        Por: ${deal.salePrice}
      </p>
      {Number(deal.savings) > 0 && (
        <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem' }}>
          Desconto: <strong>{Math.round(Number(deal.savings))}%</strong>
        </p>
      )}

      <Link to={`/game/${deal.gameID}`}>Ver Detalhes</Link>
    </div>
  );
}