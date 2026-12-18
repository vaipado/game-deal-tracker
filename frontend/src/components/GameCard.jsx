import React from 'react';
import { Link } from 'react-router-dom';

function getScoreClass(score) {
  if (score >= 75) return 'high';
  if (score >= 50) return 'mid';
  return 'low';
}

export default function GameCard({ deal, store }) {
  const metacritic = Number(deal.metacriticScore);
  const hasMetacritic = metacritic > 0;

  const hasSteamRating = Boolean(deal.steamRatingText);
  const hasSteamPercent =
    deal.steamRatingPercent != null && deal.steamRatingPercent !== '';
  const steamPercent = Number(deal.steamRatingPercent);
  const steamVariant = hasSteamPercent ? getScoreClass(steamPercent) : 'neutral';

  const savings = Number(deal.savings);

  return (
    <Link to={`/game/${deal.gameID}`} className="game-card">
      <div className="game-card__media">
        <img src={deal.thumb} alt={deal.title} className="game-card__img" />
      </div>

      <div className="game-card__body">
        <h3 className="game-card__title" title={deal.title}>
          {deal.title}
        </h3>

        {store && (
          <div className="game-card__store">
            <img
              src={`https://www.cheapshark.com${store.images.icon}`}
              alt={store.storeName}
              className="game-card__store-icon"
            />
            <span>{store.storeName}</span>
          </div>
        )}

        {(hasMetacritic || hasSteamRating) && (
          <div className="game-card__badges">
            {hasMetacritic && (
              <span
                className={`score-badge score-badge--${getScoreClass(metacritic)}`}
                title="Nota no Metacritic"
              >
                MC: {metacritic}
              </span>
            )}

            {hasSteamRating && (
              <span
                className={`score-badge score-badge--steam score-badge--${steamVariant}`}
                title={
                  Number(deal.steamRatingCount) > 0
                    ? `${deal.steamRatingCount} avaliações na Steam`
                    : 'Avaliação na Steam'
                }
              >
                Steam: {deal.steamRatingText}
                {hasSteamPercent ? ` (${steamPercent}%)` : ''}
              </span>
            )}
          </div>
        )}

        <div className="game-card__footer">
          <div className="game-card__prices">
            {savings > 0 && (
              <span className="game-card__old-price">
                De: US$ {deal.normalPrice}
              </span>
            )}
            <div className="game-card__price-row">
              <span className="game-card__price">US$ {deal.salePrice}</span>
              {savings > 0 && (
                <span className="badge-discount">-{Math.round(savings)}%</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}