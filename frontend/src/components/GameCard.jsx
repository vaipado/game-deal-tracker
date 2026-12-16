import React from 'react';
import { Link } from 'react-router-dom';

export default function GameCard({ deal }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '220px' }}>
      <img src={deal.thumb} alt={deal.title} style={{ width: '100%', borderRadius: '4px', marginBottom: '10px' }} />
      <h3 style={{ fontSize: '1.1rem', margin: '0 0 10px 0' }}>{deal.title}</h3>
      <p style={{ textDecoration: 'line-through', color: '#666', margin: '0' }}>De: ${deal.normalPrice}</p>
      <p style={{ color: 'green', fontWeight: 'bold', fontSize: '1.2rem', margin: '5px 0' }}>Por: ${deal.salePrice}</p>
      <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem' }}>Desconto: <strong>{Math.round(deal.savings)}%</strong></p>
      <Link to={`/game/${deal.gameID}`}>Ver Detalhes</Link>
    </div>
  );
}