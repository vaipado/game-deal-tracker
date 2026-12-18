import React from 'react';

export default function GameCardSkeleton() {
  return (
    <div className="game-card" aria-hidden="true">
      <div className="skeleton skeleton--thumb" />
      <div className="game-card__body">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--line" />
        <div className="skeleton skeleton--line-short" />
        <div className="game-card__footer">
          <div className="skeleton skeleton--price" />
        </div>
      </div>
    </div>
  );
}