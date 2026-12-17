import React from 'react';
import { Link } from 'react-router-dom';

export default function GameCard({ deal, store }) {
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', fontSize: '0.85rem', color: '#444' }}>
          <img
            src={`https://www.cheapshark.com${store.images.icon}`}
            alt={store.storeName}
            style={{ width: '16px', height: '16px' }}
          />
          <span>{store.storeName}</span>
        </div>
      )}

      {deal.savings > 0 && (
        <p style={{ textDecoration: 'line-through', color: '#666', margin: '0' }}>
          De: ${deal.normalPrice}
        </p>
      )}
      <p style={{ color: 'green', fontWeight: 'bold', fontSize: '1.2rem', margin: '5px 0' }}>
        Por: ${deal.salePrice}
      </p>
      {deal.savings > 0 && (
        <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem' }}>
          Desconto: <strong>{Math.round(deal.savings)}%</strong>
        </p>
      )}

      <Link to={`/game/${deal.gameID}`}>Ver Detalhes</Link>
    </div>
  );
}